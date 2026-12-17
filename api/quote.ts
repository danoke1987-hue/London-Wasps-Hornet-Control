/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { IncomingMessage, ServerResponse } from 'node:http';

interface QuotePayload {
  name?: string;
  phone?: string;
  email?: string;
  postcode?: string;
  propertyType?: 'residential' | 'commercial';
  pestType?: string;
  nestCount?: number;
  nestLocation?: string;
  accessHeight?: 'low' | 'high';
  urgency?: 'standard' | 'emergency';
  additionalNotes?: string;
  photoName?: string;
  photoBase64?: string;
  _gotcha?: string;
}

function sanitize(value: unknown, maxLen = 400): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

async function readJsonBody(req: IncomingMessage): Promise<QuotePayload> {
  const chunks: Buffer[] = [];
  let totalBytes = 0;
  const maxBytes = 3_000_000; // ~3MB cap for optional compressed image upload

  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buf.length;
    if (totalBytes > maxBytes) {
      throw new Error('Payload too large');
    }
    chunks.push(buf);
  }

  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? (JSON.parse(raw) as QuotePayload) : {};
}

function sendJson(res: ServerResponse, statusCode: number, data: Record<string, unknown>) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    return;
  }

  try {
    const body = await readJsonBody(req);

    // Honeypot bot trap
    if (sanitize(body._gotcha, 50).length > 0) {
      sendJson(res, 200, { ok: true, delivered: true, reference: 'WNE-IGNORED' });
      return;
    }

    const name = sanitize(body.name, 120);
    const phone = sanitize(body.phone, 40);
    const email = sanitize(body.email, 160);
    const postcode = sanitize(body.postcode, 20).toUpperCase();

    if (!name || !phone || !postcode) {
      sendJson(res, 400, {
        ok: false,
        error: 'Please enter your name, telephone number, and postcode.',
      });
      return;
    }

    const reference = `WNE-${Date.now().toString(36).toUpperCase()}`;
    const recipient = process.env.QUOTE_RECIPIENT_EMAIL || 'info@waspnestexterminators.co.uk';
    const resendApiKey = process.env.RESEND_API_KEY;
    const webhookUrl = process.env.QUOTE_WEBHOOK_URL;

    const summaryLines = [
      `Reference: ${reference}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email || 'Not provided'}`,
      `Postcode: ${postcode}`,
      `Property: ${sanitize(body.propertyType, 30) || 'residential'}`,
      `Insect Type: ${sanitize(body.pestType, 40) || 'wasp'}`,
      `Nest Quantity: ${Number(body.nestCount) || 1}`,
      `Nest Location: ${sanitize(body.nestLocation, 120) || 'Not specified'}`,
      `Height / Access: ${sanitize(body.accessHeight, 30) || 'low'}`,
      `Timing: ${sanitize(body.urgency, 30) || 'standard'}`,
      `Notes: ${sanitize(body.additionalNotes, 1000) || 'None'}`,
    ];

    if (resendApiKey) {
      const attachments: Array<{ filename: string; content: string }> = [];
      const photoBase64 = sanitize(body.photoBase64, 2_500_000);
      const photoName = sanitize(body.photoName, 120) || 'nest-photo.jpg';
      if (photoBase64) {
        const cleanBase64 = photoBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '');
        attachments.push({ filename: photoName, content: cleanBase64 });
      }

      const mailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.QUOTE_FROM_EMAIL || 'Quotes <onboarding@resend.dev>',
          to: [recipient],
          reply_to: email || undefined,
          subject: `Wasp Quote Request ${reference} — ${postcode}`,
          text: summaryLines.join('\n'),
          attachments: attachments.length > 0 ? attachments : undefined,
        }),
      });

      if (!mailRes.ok) {
        throw new Error(`Mail relay failed with status ${mailRes.status}`);
      }

      sendJson(res, 200, { ok: true, delivered: true, reference });
      return;
    }

    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reference, ...body }),
      });

      if (!hookRes.ok) {
        throw new Error(`Webhook failed with status ${hookRes.status}`);
      }

      sendJson(res, 200, { ok: true, delivered: true, reference });
      return;
    }

    // No mail relay configured in environment yet: return honest fallback status
    sendJson(res, 202, {
      ok: true,
      delivered: false,
      reference,
      fallbackEmail: recipient,
    });
  } catch (err) {
    const message = err instanceof Error && err.message === 'Payload too large'
      ? 'Uploaded photo is too large. Please attach an image under 2 MB.'
      : 'Unable to submit quote automatically. Please call 020 8819 8627 or email info@waspnestexterminators.co.uk.';

    sendJson(res, 400, { ok: false, error: message });
  }
}
