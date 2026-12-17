/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import { buildSchemaGraph } from '../utils/schema';
import { BUSINESS } from '../data/business';
import { ChevronRight } from 'lucide-react';

interface LegalPageProps {
  docType: 'privacy' | 'cookies' | 'terms';
}

export default function LegalPage({ docType }: LegalPageProps) {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [docType]);

  const config = {
    privacy: {
      path: '/privacy-policy',
      title: 'Privacy Policy | Wasp Nest Exterminators',
      heading: 'Privacy Policy (UK GDPR)',
      description:
        'How Wasp Nest Exterminators handles contact details, postcodes, and optional nest photos submitted through quote enquiries.',
    },
    cookies: {
      path: '/cookie-policy',
      title: 'Cookie Policy | Wasp Nest Exterminators',
      heading: 'Cookie & Analytics Policy (PECR)',
      description:
        'Information on strictly necessary preference storage and optional analytics gated behind visitor consent.',
    },
    terms: {
      path: '/terms',
      title: 'Terms & 48-Hour Guarantee | Wasp Nest Exterminators',
      heading: 'Service Terms & 48-Hour Follow-Up Guarantee',
      description:
        'Clear summary of pricing, cancellations, bee referral policy, and the 48-hour follow-up guarantee.',
    },
  }[docType];

  const schemaGraph = buildSchemaGraph({
    path: config.path,
    title: config.title,
    description: config.description,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: config.heading, path: config.path },
    ],
  });

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased text-slate-800 pt-24">
      <SeoHead
        title={config.title}
        description={config.description}
        canonicalPath={config.path}
        schemaGraph={schemaGraph}
      />

      <nav aria-label="Breadcrumb" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <ol className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <li>
            <Link to="/" className="hover:text-amber-700">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3 h-3" />
          </li>
          <li className="text-slate-900 font-bold">{config.heading}</li>
        </ol>
      </nav>

      <main className="py-10 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-6">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{config.heading}</h1>

          {docType === 'privacy' && (
            <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
              <p>
                <strong>Data Controller:</strong> {BUSINESS.name} ({BUSINESS.legalEntity}), operating across London and the South East. Address / base: {BUSINESS.registeredAddress}. Contact email: {BUSINESS.email}.
              </p>
              <h2 className="text-lg font-bold text-slate-900 pt-2">1. Information We Collect</h2>
              <p>
                When you submit our quote enquiry form or contact us by phone or WhatsApp, we collect your name, telephone number, email address (if supplied), postcode, nest location details, and any photograph you voluntarily attach to identify the insect or access point.
              </p>
              <h2 className="text-lg font-bold text-slate-900 pt-2">2. Purpose &amp; Lawful Basis</h2>
              <p>
                We process your enquiry under legitimate interests / steps prior to entering a contract solely to answer your pest identification question, provide an accurate quote, and attend your property if booked. We never sell or rent enquiry details to third-party marketing lists.
              </p>
              <h2 className="text-lg font-bold text-slate-900 pt-2">3. Your UK GDPR Rights</h2>
              <p>
                You can ask us to view, correct, or erase your contact details at any time by emailing{' '}
                <a href={`mailto:${BUSINESS.email}`} className="text-amber-700 underline">
                  {BUSINESS.email}
                </a>
                .
              </p>
            </div>
          )}

          {docType === 'cookies' && (
            <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
              <p>
                In accordance with the UK Privacy and Electronic Communications Regulations (PECR) and UK GDPR, optional analytics are disabled by default until you click <strong>Accept Analytics</strong> on the cookie banner.
              </p>
              <h2 className="text-lg font-bold text-slate-900 pt-2">Essential Storage</h2>
              <p>
                We store your consent preference locally under <code>wne_cookie_consent_v1</code> and your selected language code so your choice is remembered across pages.
              </p>
              <h2 className="text-lg font-bold text-slate-900 pt-2">Optional Analytics (Consent Required)</h2>
              <p>
                Only after explicit consent do we load Vercel Web Analytics to measure aggregate page traffic and conversion actions without invasive cross-site advertising profiles.
              </p>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event('wne:open-cookie-settings'))}
                className="bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer"
              >
                Update Cookie Preferences
              </button>
            </div>
          )}

          {docType === 'terms' && (
            <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
              <p>
                <strong>Business Details:</strong> {BUSINESS.name} ({BUSINESS.legalEntity}). Telephone: {BUSINESS.phoneDisplay} · Email: {BUSINESS.email}.
              </p>
              <h2 className="text-lg font-bold text-slate-900 pt-2">1. Pricing &amp; VAT Disclosure</h2>
              <p>
                Standard residential wasp nest treatment starts from £{BUSINESS.pricing.waspNestFrom}; European hornet nest treatment starts from £{BUSINESS.pricing.hornetNestFrom}; commercial treatments start from £{BUSINESS.pricing.commercialFrom}. Additional nests on the same visit are £{BUSINESS.pricing.additionalNest} each, specialist high-reach roof/chimney access is +£{BUSINESS.pricing.highReachAccess}, and out-of-hours evening/weekend call-outs are +£{BUSINESS.pricing.outOfHoursCallout}. VAT status: {BUSINESS.vatStatusNote}. Total price is always agreed before treatment begins.
              </p>
              <h2 className="text-lg font-bold text-slate-900 pt-2">2. 48-Hour Follow-Up Guarantee</h2>
              <p>{BUSINESS.followUpGuarantee}</p>
              <h2 className="text-lg font-bold text-slate-900 pt-2">3. Bees &amp; Non-Target Species</h2>
              <p>
                Honeybees and bumblebees are not legally protected in the UK, however we do not apply insecticide to bee colonies and refer accessible honeybee swarms to local BBKA collectors. Suspected Asian Hornets must be reported to NNSS / APHA.
              </p>
              <h2 className="text-lg font-bold text-slate-900 pt-2">4. Qualifications &amp; Insurance</h2>
              <p>
                Technician qualifications: {BUSINESS.technicianQualifications}. Trade membership: {BUSINESS.tradeBodyMembership}. Public liability cover: {BUSINESS.publicLiabilityInsurance}.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
