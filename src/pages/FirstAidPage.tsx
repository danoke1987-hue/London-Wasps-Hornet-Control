/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import InternalLinkingHub from '../components/InternalLinkingHub';
import { buildSchemaGraph } from '../utils/schema';
import { BUSINESS } from '../data/business';
import { AlertTriangle, CheckCircle2, Phone, ShieldAlert, ChevronRight } from 'lucide-react';

const firstAidFaqs = [
  {
    question: 'Why do wasp stings hurt immediately and should I scrape a stinger out?',
    answer:
      'Wasps and hornets have smooth, unbarbed stingers so they rarely leave a stinger in skin (unlike honeybees). If a honeybee barbed sac is visible, scrape it sideways promptly with a fingernail or bank card rather than pinching it with tweezers.',
  },
  {
    question: 'When should I dial 999 for a wasp or hornet sting?',
    answer:
      'Call 999 immediately if there is swelling of the lips, face, tongue, or throat; difficulty breathing or swallowing; wheezing; dizziness or fainting; or a sudden widespread itchy hive rash.',
  },
  {
    question: 'What home remedies should I avoid on a wasp sting?',
    answer:
      'NHS guidance advises against scratching the site or using unproven folk remedies like vinegar or bicarbonate pastes—cool water, soap, a wrapped ice pack, and pharmacist-recommended antihistamines or mild hydrocortisone are safer.',
  },
];

export default function FirstAidPage() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, []);

  const title = 'Wasp & Hornet Sting First Aid | Mild Reactions & 999 Signs';
  const description =
    'Practical UK first-aid steps for normal wasp or hornet sting swelling, when to seek urgent 999 care for anaphylaxis, and how to stay safe around nests.';

  const schemaGraph = buildSchemaGraph({
    path: '/sting-first-aid',
    title,
    description,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Sting First Aid', path: '/sting-first-aid' },
    ],
    faqs: firstAidFaqs,
  });

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased text-slate-800 pt-24">
      <SeoHead
        title={title}
        description={description}
        canonicalPath="/sting-first-aid"
        ogType="article"
        schemaGraph={schemaGraph}
      />

      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <ol className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <li>
            <Link to="/" className="hover:text-amber-700">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3 h-3" />
          </li>
          <li className="text-slate-900 font-bold">Wasp &amp; Hornet Sting First Aid</li>
        </ol>
      </nav>

      <section className="bg-slate-950 text-white py-14 border-b border-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-red-400 block">
            Safety &amp; Medical Information (Not a Substitute for Emergency Services)
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Wasp &amp; Hornet Sting First Aid
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            How to treat a routine local sting calmly, recognise severe allergic reaction (anaphylaxis) symptoms early, and avoid multiple stings near a disturbed nest.
          </p>
        </div>
      </section>

      <main className="py-14 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* 999 Emergency Red Flags */}
          <div className="bg-red-50 border-2 border-red-300 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5 text-red-900 font-extrabold text-lg">
              <ShieldAlert className="w-6 h-6 text-red-600 shrink-0" />
              <h2>When to Call 999 Immediately (Anaphylaxis Warning Signs)</h2>
            </div>
            <p className="text-sm text-red-950 leading-relaxed">
              Call <strong>999</strong> (or go straight to A&amp;E) immediately if the person stung shows any of these symptoms:
            </p>
            <ul className="grid sm:grid-cols-2 gap-2.5 text-sm text-red-950 font-medium">
              <li>• Swelling of the lips, face, mouth, tongue, or throat</li>
              <li>• Difficulty breathing, wheezing, or hoarse voice</li>
              <li>• Dizziness, light-headedness, or fainting</li>
              <li>• Pale, cold, clammy skin or rapid loss of alertness</li>
              <li>• Sudden widespread raised itchy rash (hives)</li>
              <li>• Swallowing problems, tight chest, or severe stomach cramps</li>
            </ul>
            <p className="text-xs sm:text-sm text-red-900 bg-white/80 p-4 rounded-xl border border-red-200 leading-relaxed">
              If the casualty carries a prescribed adrenaline auto-injector (such as EpiPen, Jext, or Emerade), help them use it immediately as instructed on the pen and lie them down with legs raised unless breathing is difficult (sit upright for breathing relief). Use a second pen after 5 minutes if symptoms do not improve while waiting for paramedics.
            </p>
          </div>

          {/* Mild Local Reaction Steps */}
          <div className="space-y-4">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Caring for a Standard Local Sting Reaction
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Most wasp and hornet stings cause an immediate sharp sting followed by a red, warm, swollen area around the puncture that peaks within 48 hours and clears over several days.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  title: '1. Move Away Calmly',
                  body: 'Walk indoors out of the nest flight path. Wasps release alarm pheromones when defending a colony and can sting multiple times.',
                },
                {
                  title: '2. Wash & Remove Jewellery',
                  body: 'Wash gently with soap and cool water. Remove tight rings or watches on a stung hand or wrist before local swelling develops.',
                },
                {
                  title: '3. Apply a Cold Compress',
                  body: 'Hold an ice pack or cold flannel wrapped in a clean cloth against the skin for 10–15 minutes to reduce swelling and pain.',
                },
                {
                  title: '4. Ask a Pharmacist About Relief',
                  body: 'Oral antihistamines, paracetamol/ibuprofen, or mild hydrocortisone cream help itchiness. Call NHS 111 if redness spreads widely after 48 hours.',
                },
              ].map((step) => (
                <div key={step.title} className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-1.5">
                  <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{step.title}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{step.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stung Inside Mouth / Eyes / Multiple Stings */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 space-y-2">
            <h3 className="font-bold text-amber-950 text-base flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0" />
              <span>Special Situations: Mouth Stings, Children &amp; Pets</span>
            </h3>
            <p className="text-sm text-amber-950 leading-relaxed">
              Seek urgent medical assessment (111 or 999 if airway swelling begins) for any sting inside the mouth, throat, or around the eye, or when a young child sustains several stings at once. If a dog or cat is stung around the muzzle and shows facial swelling or breathing difficulty, contact your emergency vet promptly.
            </p>
          </div>

          {/* FAQs */}
          <div className="pt-6 border-t border-slate-100 space-y-4">
            <h2 className="text-2xl font-extrabold text-slate-900">Frequently Asked First-Aid Questions</h2>
            <div className="space-y-3">
              {firstAidFaqs.map((faq) => (
                <div key={faq.question} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-1.5">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">{faq.question}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Next Step CTA */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-extrabold text-lg">Have an Active Nest Near Your Doorway or Garden?</h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Leave treatment to a technician wearing sealed protective PPE. Standard wasp nests from £{BUSINESS.pricing.waspNestFrom}.
              </p>
            </div>
            <a
              href={BUSINESS.phoneHref}
              className="bg-red-600 hover:bg-red-500 text-white font-bold px-6 py-3.5 rounded-xl text-sm flex items-center gap-2 shrink-0 tabular-nums"
            >
              <Phone className="w-4 h-4" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </main>

      <InternalLinkingHub currentCategory="emergency" currentId="sting-first-aid" />
    </div>
  );
}
