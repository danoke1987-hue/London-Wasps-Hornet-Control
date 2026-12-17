/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Bug, Phone, Mail, HelpCircle, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS } from '../data/business';

interface FooterProps {
  onNavigate?: (sectionId: string) => void;
}

export default function Footer(_props: FooterProps) {
  const { t } = useLanguage();

  const coverageAreas = [
    { label: 'South West London (SW)', path: '/zone/sw' },
    { label: 'South East London (SE)', path: '/zone/se' },
    { label: 'West London (W)', path: '/zone/w' },
    { label: 'East London (E)', path: '/zone/e' },
    { label: 'North London (N)', path: '/zone/n' },
    { label: 'North West London (NW)', path: '/zone/nw' },
    { label: 'Bromley & Kent Borders', path: '/location/bromley' },
    { label: 'Croydon & Surrey Borders', path: '/location/croydon' },
    { label: 'Kingston upon Thames', path: '/location/kingston' },
    { label: 'Richmond & Kew', path: '/location/richmond' },
  ];

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-900 pt-14 pb-24 lg:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10 pb-10 border-b border-slate-900">
          {/* Brand & Direct Contact */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-amber-500 p-1.5 rounded-lg">
                <Bug className="text-slate-950 w-5 h-5" />
              </div>
              <span className="text-base font-extrabold tracking-tight text-white">
                {BUSINESS.name}
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t('footer.desc')}
            </p>
            <div className="flex flex-col gap-2 text-xs font-semibold">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 hover:border-slate-700 px-3.5 py-2.5 rounded-xl text-red-400 hover:text-red-300 tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" />
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 hover:border-slate-700 px-3.5 py-2.5 rounded-xl text-amber-400 hover:text-amber-300"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                {BUSINESS.email}
              </a>
              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 hover:border-slate-700 px-3.5 py-2.5 rounded-xl text-emerald-400 hover:text-emerald-300"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                WhatsApp Nest Photo Quote
              </a>
            </div>
          </div>

          {/* Services & Species */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Services &amp; Species</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link to="/service/wasp-nest-removal" className="hover:text-amber-400 transition-colors">
                  Wasp Nest Removal (from £{BUSINESS.pricing.waspNestFrom})
                </Link>
              </li>
              <li>
                <Link to="/service/hornet-control" className="hover:text-amber-400 transition-colors">
                  European Hornet Control (from £{BUSINESS.pricing.hornetNestFrom})
                </Link>
              </li>
              <li>
                <Link to="/service/emergency-removal" className="hover:text-amber-400 transition-colors">
                  Same-Day &amp; Out-of-Hours Call-Out
                </Link>
              </li>
              <li>
                <Link to="/service/residential-control" className="hover:text-amber-400 transition-colors">
                  Residential Home &amp; Loft Service
                </Link>
              </li>
              <li>
                <Link to="/service/commercial-control" className="hover:text-amber-400 transition-colors">
                  Commercial Wasp Control (from £{BUSINESS.pricing.commercialFrom})
                </Link>
              </li>
              <li>
                <Link to="/pest/asian-hornet" className="hover:text-amber-400 transition-colors">
                  Asian Hornet ID &amp; NNSS Reporting
                </Link>
              </li>
              <li>
                <Link to="/pest/honeybee" className="hover:text-amber-400 transition-colors">
                  Honeybee Swarm Advice (BBKA)
                </Link>
              </li>
              <li>
                <Link to="/pest/tree-bumblebee" className="hover:text-amber-400 transition-colors">
                  Tree Bumblebee Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Coverage Areas */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Coverage Hubs</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              {coverageAreas.map((area) => (
                <li key={area.path}>
                  <Link to={area.path} className="hover:text-amber-400 transition-colors">
                    {area.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Guides, First Aid & Legal */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Guides &amp; Legal</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link to="/sting-first-aid" className="hover:text-amber-400 transition-colors">
                  Wasp Sting First Aid &amp; 999 Signs
                </Link>
              </li>
              <li>
                <Link to="/guides/spot-queen-wasp-spring" className="hover:text-amber-400 transition-colors">
                  Queen Wasp Identification Guide
                </Link>
              </li>
              <li>
                <Link to="/guides/wasp-nest-prevention-loft-sealing" className="hover:text-amber-400 transition-colors">
                  Winter Wasp Proofing Checklist
                </Link>
              </li>
              <li>
                <Link to="/guides/honeybee-vs-wasp-identification" className="hover:text-amber-400 transition-colors">
                  Wasp vs Hornet vs Bee Comparison
                </Link>
              </li>
              <li>
                <Link to="/nest-location/loft" className="hover:text-amber-400 transition-colors">
                  Loft &amp; Attic Wasp Treatment
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-amber-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/cookie-policy" className="hover:text-amber-400 transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-amber-400 transition-colors">
                  Terms &amp; Guarantee
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new Event('wne:open-cookie-settings'))}
                  className="text-left hover:text-amber-400 transition-colors underline cursor-pointer"
                >
                  Cookie Settings
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Bee Policy Disclosure */}
        <div className="grid md:grid-cols-12 gap-6 items-start pt-2">
          <div className="md:col-span-8 bg-slate-900/90 p-4 rounded-xl border border-slate-800/80 flex gap-3 text-xs text-slate-300 leading-relaxed">
            <HelpCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <p>
              <strong>UK Bee &amp; Invasive Species Policy:</strong> Honeybees and common bumblebees are not legally protected in the UK, but they are essential pollinators that we never treat with insecticide. Accessible honeybee swarms are referred to BBKA swarm collectors. Suspected Asian Hornets (<em>Vespa velutina</em>) must be reported to the UK NNSS / Asian Hornet Watch app rather than disturbed.
            </p>
          </div>

          <div className="md:col-span-4 text-xs text-slate-400 space-y-1.5 md:text-right">
            <p className="font-bold text-slate-200">© 2026 {BUSINESS.name}</p>
            <p>Entity: {BUSINESS.legalEntity}</p>
            <p>Base: {BUSINESS.registeredAddress}</p>
            <p>Pricing / VAT: {BUSINESS.vatStatusNote}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
