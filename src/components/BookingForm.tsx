/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  AlertCircle,
  Phone,
  CheckCircle2,
  ShieldAlert,
  ArrowRight,
  Loader2,
  Upload,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS } from '../data/business';
import { trackConsentAwareEvent } from './CookieConsent';

interface BookingFormProps {
  prefilledPest?: 'wasp' | 'hornet' | 'unidentified';
  prefilledEstimates?: {
    propertyType: 'residential' | 'commercial';
    nestCount: number;
    urgency: 'standard' | 'emergency';
    location: 'low' | 'high';
    total: number;
  };
  defaultPostcode?: string;
}

export default function BookingForm({
  prefilledPest,
  prefilledEstimates,
  defaultPostcode = '',
}: BookingFormProps) {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [postcode, setPostcode] = useState(defaultPostcode);
  const [propertyType, setPropertyType] = useState<'residential' | 'commercial'>('residential');
  const [pestType, setPestType] = useState<'wasp' | 'hornet' | 'unidentified'>('wasp');
  const [nestCount, setNestCount] = useState<number>(1);
  const [accessHeight, setAccessHeight] = useState<'low' | 'high'>('low');
  const [urgency, setUrgency] = useState<'standard' | 'emergency'>('standard');
  const [nestLocation, setNestLocation] = useState('Loft / Attic');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [photoName, setPhotoName] = useState('');
  const [photoBase64, setPhotoBase64] = useState('');
  const [photoError, setPhotoError] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedState, setSubmittedState] = useState<{
    reference: string;
    delivered: boolean;
  } | null>(null);

  useEffect(() => {
    if (defaultPostcode) {
      setPostcode(defaultPostcode);
    }
  }, [defaultPostcode]);

  useEffect(() => {
    if (prefilledPest) {
      setPestType(prefilledPest);
    }
  }, [prefilledPest]);

  useEffect(() => {
    if (prefilledEstimates) {
      setPropertyType(prefilledEstimates.propertyType);
      setNestCount(prefilledEstimates.nestCount);
      setUrgency(prefilledEstimates.urgency);
      setAccessHeight(prefilledEstimates.location);
    }
  }, [prefilledEstimates]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhotoError('');
    const file = e.target.files?.[0];
    if (!file) {
      setPhotoName('');
      setPhotoBase64('');
      return;
    }

    if (file.size > 1_800_000) {
      setPhotoError('Please choose an image smaller than 1.8 MB (or send via WhatsApp).');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoName(file.name);
        setPhotoBase64(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          postcode,
          propertyType,
          pestType,
          nestCount,
          nestLocation,
          accessHeight,
          urgency,
          additionalNotes,
          photoName,
          photoBase64,
          _gotcha: honeypot,
        }),
      });

      if (response.status === 404) {
        setSubmittedState({
          reference: `WNE-${Date.now().toString(36).toUpperCase()}`,
          delivered: false,
        });
        trackConsentAwareEvent('quote_fallback', { pestType, urgency });
        return;
      }

      const data = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        reference?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setSubmitError(
          data.error || `Could not submit online right now. Please call ${BUSINESS.phoneDisplay}.`
        );
        return;
      }

      setSubmittedState({
        reference: data.reference || `WNE-${Date.now().toString(36).toUpperCase()}`,
        delivered: Boolean(data.delivered),
      });
      trackConsentAwareEvent('quote_submitted', { pestType, urgency });
    } catch {
      setSubmittedState({
        reference: `WNE-${Date.now().toString(36).toUpperCase()}`,
        delivered: false,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoSubject = encodeURIComponent(
    `Wasp Quote Request (${postcode.toUpperCase()}) — ${submittedState?.reference || 'Enquiry'}`
  );
  const mailtoBody = encodeURIComponent(
    [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Postcode: ${postcode.toUpperCase()}`,
      `Species: ${pestType}`,
      `Nest location: ${nestLocation} (${accessHeight === 'high' ? 'High reach' : 'Standard reach'})`,
      `Nests: ${nestCount}`,
      `Timing: ${urgency}`,
      `Notes: ${additionalNotes || 'None'}`,
    ].join('\n')
  );

  return (
    <section id="book" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {!submittedState ? (
          <>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold text-amber-700 uppercase tracking-widest block mb-2">
                {t('book.title')}
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Request a Nest Treatment Quote
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {t('book.subtitle')} You can attach a clear photo of the nest entrance so we can identify wasps, hornets, or bees before visiting.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
              <form onSubmit={handleSubmit} className="space-y-5" id="pest-booking-form">
                {/* Honeypot anti-spam field */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="book-company-website">Leave blank</label>
                  <input
                    id="book-company-website"
                    type="text"
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="book-name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      {t('book.fullName')} *
                    </label>
                    <input
                      type="text"
                      id="book-name"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 focus:border-amber-500 rounded-xl px-4 py-3 text-sm font-medium outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="book-phone" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      {t('book.phone')} *
                    </label>
                    <input
                      type="tel"
                      id="book-phone"
                      required
                      placeholder="e.g. 07700 900077"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 focus:border-amber-500 rounded-xl px-4 py-3 text-sm font-medium outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="book-email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      {t('book.email')}
                    </label>
                    <input
                      type="email"
                      id="book-email"
                      placeholder="e.g. sarah@example.co.uk"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 focus:border-amber-500 rounded-xl px-4 py-3 text-sm font-medium outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="book-postcode" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      {t('book.postcode')} *
                    </label>
                    <input
                      type="text"
                      id="book-postcode"
                      required
                      placeholder="e.g. SW19 1AA"
                      value={postcode}
                      onChange={(e) => setPostcode(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 focus:border-amber-500 rounded-xl px-4 py-3 text-sm font-bold tracking-wider uppercase outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <div>
                    <label htmlFor="book-pest" className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                      Suspected Insect
                    </label>
                    <select
                      id="book-pest"
                      value={pestType}
                      onChange={(e) => setPestType(e.target.value as 'wasp' | 'hornet' | 'unidentified')}
                      className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-xs font-bold text-slate-800 outline-none"
                    >
                      <option value="wasp">Wasp Nest (from £{BUSINESS.pricing.waspNestFrom})</option>
                      <option value="hornet">European Hornet (from £{BUSINESS.pricing.hornetNestFrom})</option>
                      <option value="unidentified">Not Sure / Possibly Bees</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="book-location" className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                      Nest Location
                    </label>
                    <select
                      id="book-location"
                      value={nestLocation}
                      onChange={(e) => setNestLocation(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-xs font-bold text-slate-800 outline-none"
                    >
                      <option value="Loft / Attic">Loft / Attic</option>
                      <option value="Roof Eaves / Soffit">Roof Eaves / Soffit</option>
                      <option value="Wall Cavity / Air Brick">Wall Cavity / Air Brick</option>
                      <option value="Shed / Garage">Shed / Garage</option>
                      <option value="Garden / Ground Burrow">Garden / Ground Burrow</option>
                      <option value="Tree / Hedge">Tree / Hedge</option>
                      <option value="Chimney / Flue">Chimney / Flue</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="book-height" className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                      Access Height
                    </label>
                    <select
                      id="book-height"
                      value={accessHeight}
                      onChange={(e) => setAccessHeight(e.target.value as 'low' | 'high')}
                      className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2.5 text-xs font-bold text-slate-800 outline-none"
                    >
                      <option value="low">Ground / 1st Floor</option>
                      <option value="high">High Roof / Chimney (+£{BUSINESS.pricing.highReachAccess})</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="book-urgency" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Timing Preference
                    </label>
                    <select
                      id="book-urgency"
                      value={urgency}
                      onChange={(e) => setUrgency(e.target.value as 'standard' | 'emergency')}
                      className="w-full bg-slate-50 border border-slate-300 focus:border-amber-500 rounded-xl px-4 py-3 text-sm font-semibold outline-none"
                    >
                      <option value="standard">Same-day / Standard hours</option>
                      <option value="emergency">
                        Out-of-hours / Weekend (+£{BUSINESS.pricing.outOfHoursCallout})
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="book-photo" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Optional Nest / Insect Photo
                    </label>
                    <label
                      htmlFor="book-photo"
                      className="flex items-center justify-between gap-2 w-full bg-slate-50 border border-dashed border-slate-300 hover:border-amber-500 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-700 cursor-pointer"
                    >
                      <span className="truncate">{photoName || 'Attach photo from distance (optional)'}</span>
                      <Upload className="w-4 h-4 text-amber-600 shrink-0" />
                    </label>
                    <input
                      type="file"
                      id="book-photo"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="sr-only"
                    />
                    {photoError && <p className="text-xs text-red-600 mt-1">{photoError}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="book-notes" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    {t('book.notes')}
                  </label>
                  <textarea
                    id="book-notes"
                    rows={3}
                    placeholder="e.g. Side-gate access, pets indoors, loft hatch in landing..."
                    value={additionalNotes}
                    onChange={(e) => setAdditionalNotes(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 focus:border-amber-500 rounded-xl px-4 py-3 text-sm outline-none resize-none"
                  />
                </div>

                <div className="bg-amber-50 border border-amber-200/80 p-4 rounded-xl flex items-start gap-3 text-xs text-slate-700">
                  <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    <strong>No Upfront Card Charge:</strong> Total price is agreed clearly before attendance. {BUSINESS.followUpGuarantee}
                  </p>
                </div>

                {submitError && (
                  <div className="bg-red-50 border border-red-200 p-3.5 rounded-xl text-xs text-red-800 font-semibold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-6 rounded-xl text-sm sm:text-base transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  id="btn-submit-booking"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Sending Quote Request...</span>
                    </>
                  ) : (
                    <>
                      <span>{t('book.btnSubmit')}</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="bg-slate-900 text-white rounded-2xl p-8 sm:p-10 border border-slate-800 shadow-xl space-y-6" id="booking-confirmation-card">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-white">
                {submittedState.delivered ? 'Quote Request Received' : 'Finish Sending Your Quote Request'}
              </h2>
              <p className="text-xs text-slate-400 font-mono tabular-nums">
                Reference: {submittedState.reference} · Postcode: {postcode.toUpperCase()}
              </p>
            </div>

            {submittedState.delivered ? (
              <p className="text-sm text-slate-300 text-center max-w-lg mx-auto leading-relaxed">
                Thank you, {name}. We have logged your request and will call or email back shortly to confirm your attendance window and agreed quote.
              </p>
            ) : (
              <div className="bg-slate-950 border border-slate-800 p-5 rounded-xl space-y-3 text-center">
                <p className="text-xs text-slate-300 leading-relaxed">
                  Online relay delivery is not yet configured in this preview environment. Use either direct button below to send your pre-filled summary straight to us, or call {BUSINESS.phoneDisplay}.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={`mailto:${BUSINESS.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                    className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-lg"
                  >
                    <Mail className="w-4 h-4" />
                    Send Pre-Filled Email
                  </a>
                  <a
                    href={BUSINESS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2.5 rounded-lg"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Message on WhatsApp
                  </a>
                </div>
              </div>
            )}

            <div className="bg-slate-950 border border-slate-800 p-5 rounded-xl space-y-2">
              <h3 className="text-amber-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4" />
                Safety Checklist Before We Arrive
              </h3>
              <ul className="text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>• Keep children and pets clear of the active flight entrance.</li>
                <li>• Never block or cement the hole while insects are flying — trapped wasps chew into rooms inside.</li>
                <li>• Avoid spraying hardware-store aerosols at hidden eaves or cavities.</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setSubmittedState(null)}
                className="text-xs text-slate-400 hover:text-white underline cursor-pointer"
              >
                Edit Quote Details
              </button>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold px-5 py-3 rounded-xl text-sm tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
