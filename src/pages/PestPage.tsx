/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { pestsData } from '../data/pests';
import { BUSINESS } from '../data/business';
import BookingForm from '../components/BookingForm';
import InternalLinkingHub from '../components/InternalLinkingHub';
import SeoHead from '../components/SeoHead';
import NotFoundPage from './NotFoundPage';
import { buildSchemaGraph } from '../utils/schema';
import {
  ShieldCheck,
  Phone,
  ChevronRight,
  Bug,
  AlertTriangle,
  ExternalLink,
  ShieldAlert,
  Info,
} from 'lucide-react';
import waspImg from '../assets/images/pest_wasp_guide_1784131088366.webp';
import germanWaspImg from '../assets/images/wasp_exterminator_action_1784130645575.webp';
import hornetImg from '../assets/images/pest_hornet_guide_1784131099140.webp';
import hornetChartImg from '../assets/images/hornet_vs_wasp_chart_1797536429075.webp';
import asianHornetImg from '../assets/images/asian_hornet_guide_1797536427020.webp';
import honeybeeImg from '../assets/images/pest_honeybee_guide_1784131111132.webp';
import bumblebeeImg from '../assets/images/pest_bumblebee_guide_1784131123858.webp';
import treeBumblebeeImg from '../assets/images/tree_bumblebee_guide_1797536429334.webp';

const pestImages: Record<string, string> = {
  wasp: waspImg,
  'german-wasp': germanWaspImg,
  hornet: hornetImg,
  'asian-hornet': asianHornetImg,
  honeybee: honeybeeImg,
  bumblebee: bumblebeeImg,
  'tree-bumblebee': treeBumblebeeImg,
};

export default function PestPage() {
  const { id } = useParams<{ id: string }>();
  const pestId = (id || 'wasp').toLowerCase();
  const pest = pestsData.find((p) => p.id === pestId);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [pestId]);

  if (!pest) {
    return <NotFoundPage />;
  }

  const isTargetPest = pest.id === 'wasp' || pest.id === 'german-wasp' || pest.id === 'hornet';
  const isAsianHornet = pest.id === 'asian-hornet';
  const isBee = pest.id === 'honeybee' || pest.id === 'bumblebee' || pest.id === 'tree-bumblebee';

  const canonicalPath = `/pest/${pest.id}`;
  const pageTitle = `${pest.name} (${pest.scientificName}) | UK Identification & Control`;
  const pageDescription = `${pest.description} Learn visual signs, safety steps, and whether treatment, BBKA referral, or NNSS reporting is right for ${pest.name}.`;

  const schemaGraph = buildSchemaGraph({
    path: canonicalPath,
    title: pageTitle,
    description: pageDescription,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Species Guides', path: '/pest/wasp' },
      { name: pest.name, path: canonicalPath },
    ],
    serviceName: isTargetPest ? `${pest.name} Nest Treatment` : undefined,
    serviceDescription: isTargetPest ? pest.treatmentType : undefined,
    lowPrice:
      pest.id === 'hornet'
        ? BUSINESS.pricing.hornetNestFrom
        : isTargetPest
        ? BUSINESS.pricing.waspNestFrom
        : undefined,
    faqs: pest.faqs,
  });

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased text-slate-800 pt-24">
      <SeoHead
        title={pageTitle}
        description={pageDescription}
        canonicalPath={canonicalPath}
        schemaGraph={schemaGraph}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
          <li>
            <Link to="/" className="hover:text-amber-700 transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3 h-3" />
          </li>
          <li className="text-slate-500">Species Identification</li>
          <li aria-hidden="true">
            <ChevronRight className="w-3 h-3" />
          </li>
          <li className="text-slate-900 font-bold">{pest.name}</li>
        </ol>
      </nav>

      {/* Hero Header */}
      <section className="bg-slate-950 text-white py-14 sm:py-16 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-amber-400">
                <Bug className="w-4 h-4" />
                <span>
                  UK Species Guide: <em className="text-slate-200">{pest.scientificName}</em>
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
                {pest.name} Identification &amp; Action Guide
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {pest.description}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2 text-xs font-bold">
                <span
                  className={`px-3.5 py-2 rounded-lg border flex items-center gap-1.5 ${
                    pest.dangerLevel === 'Critical' || pest.dangerLevel === 'High'
                      ? 'bg-red-500/10 border-red-500/30 text-red-400'
                      : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                  }`}
                >
                  <ShieldAlert className="w-4 h-4" />
                  Risk Rating: {pest.dangerLevel}
                </span>

                <span className="bg-slate-900 border border-slate-800 text-slate-200 px-3.5 py-2 rounded-lg">
                  {pest.seasonality}
                </span>

                {isTargetPest && (
                  <span className="bg-amber-500/10 border border-amber-500/30 text-amber-400 px-3.5 py-2 rounded-lg tabular-nums">
                    Treatment From £{pest.id === 'hornet' ? BUSINESS.pricing.hornetNestFrom : BUSINESS.pricing.waspNestFrom}
                  </span>
                )}
              </div>
            </div>

            <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-4">
              {isAsianHornet ? (
                <>
                  <h2 className="font-bold text-red-400 text-base">
                    Statutory UK Reporting Required
                  </h2>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Do not disturb or spray a suspected Asian Hornet nest. Photograph safely from a distance and report straight to DEFRA / NNSS.
                  </p>
                  <a
                    href={pest.reportingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl p-4 transition-colors text-sm flex items-center justify-center gap-2"
                  >
                    <span>{pest.reportingLabel}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </>
              ) : isBee ? (
                <>
                  <h2 className="font-bold text-emerald-400 text-base">
                    We Never Kill Honeybees or Bumblebees
                  </h2>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Although not legally protected in the UK, bees are vital pollinators. Refer accessible honeybee swarms to BBKA collectors or leave bumblebees undisturbed.
                  </p>
                  {pest.reportingUrl ? (
                    <a
                      href={pest.reportingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl p-4 transition-colors text-sm flex items-center justify-center gap-2"
                    >
                      <span>{pest.reportingLabel}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <a
                      href={BUSINESS.phoneHref}
                      className="block text-center bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl p-4 transition-colors text-sm tabular-nums"
                    >
                      Call For ID Help: {BUSINESS.phoneDisplay}
                    </a>
                  )}
                </>
              ) : (
                <>
                  <h2 className="font-bold text-white text-base">Need Nest Treatment?</h2>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {BUSINESS.responseTimeHonest}
                  </p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="block text-center bg-red-600 hover:bg-red-500 text-white rounded-xl p-4 transition-colors"
                  >
                    <span className="block text-[10px] font-bold text-red-100 uppercase tracking-wider mb-0.5">
                      Call Direct
                    </span>
                    <span className="text-xl font-extrabold flex items-center justify-center gap-2 tabular-nums">
                      <Phone className="w-5 h-5" />
                      {BUSINESS.phoneDisplay}
                    </span>
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-7 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Visual Features, Nest Structure &amp; Behaviour
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl space-y-2">
                  <h3 className="font-bold text-amber-700 text-xs uppercase tracking-wider">
                    Appearance
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{pest.appearance}</p>
                </div>

                <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl space-y-2">
                  <h3 className="font-bold text-amber-700 text-xs uppercase tracking-wider">
                    Behaviour
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{pest.behavior}</p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl space-y-2">
                <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
                  Typical Nest Description
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{pest.nestDescription}</p>
              </div>

              {/* Key Differences Table */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                <div className="bg-slate-900 text-white px-5 py-3 text-xs font-bold uppercase tracking-wider">
                  Quick Identification Checklist — {pest.name}
                </div>
                <div className="divide-y divide-slate-200 text-sm">
                  {pest.keyDifferences.map((row) => (
                    <div key={row.feature} className="grid grid-cols-3 p-4 bg-white">
                      <span className="font-bold text-slate-900">{row.feature}</span>
                      <span className="col-span-2 text-slate-700">{row.detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 p-5 rounded-xl flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-amber-950 text-xs uppercase tracking-wider mb-1">
                    Why DIY Attempts Go Wrong
                  </h3>
                  <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">{pest.diyWarning}</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col gap-6">
              <div className="bg-slate-100 rounded-2xl overflow-hidden border border-slate-200">
                <img
                  src={pestImages[pest.id]}
                  alt={`${pest.name} (${pest.scientificName}) identification photograph`}
                  width={1200}
                  height={800}
                  loading="lazy"
                  className="w-full h-60 sm:h-64 object-cover"
                />
              </div>

              {(pest.id === 'hornet' || pest.id === 'asian-hornet') && (
                <div className="bg-slate-100 rounded-2xl overflow-hidden border border-slate-200">
                  <img
                    src={hornetChartImg}
                    alt="Side-by-side comparison chart showing wasp, European hornet, and Asian hornet markings"
                    width={1200}
                    height={800}
                    loading="lazy"
                    className="w-full h-auto object-cover"
                  />
                </div>
              )}

              <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-4">
                <h3 className="font-extrabold text-slate-900 text-base">Recommended Approach</h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {pest.treatmentType}
                </p>

                {pest.legalNote && (
                  <div className="bg-white border border-slate-200 p-4 rounded-xl flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                    <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <p>{pest.legalNote}</p>
                  </div>
                )}

                {isBee && (
                  <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl text-xs text-emerald-950 leading-relaxed">
                    <strong>UK Pollinator Note:</strong> Honeybees and common bumblebees are not legally protected under UK wildlife law, yet responsible pest controllers avoid destroying colonies because of their pollination value and risk of fermenting honey indoors.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Species FAQs */}
          <div className="pt-8 border-t border-slate-100">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-6">
              {pest.name} Frequently Asked Questions
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {pest.faqs.map((faq) => (
                <div key={faq.question} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2">
                  <h3 className="font-bold text-slate-900 text-sm">{faq.question}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quote form shown only for treatable target pests */}
      {isTargetPest && (
        <div id="book" className="bg-white">
          <BookingForm prefilledPest={pest.id === 'hornet' ? 'hornet' : 'wasp'} />
        </div>
      )}

      {/* All 7 Species Directory */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-lg font-extrabold text-slate-900">Compare All 7 UK Species Guides</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {pestsData.map((item) => (
              <Link
                key={item.id}
                to={`/pest/${item.id}`}
                className={`p-3.5 rounded-xl border text-center transition-colors flex flex-col justify-center items-center ${
                  item.id === pestId
                    ? 'bg-amber-500 border-amber-500 text-slate-950 font-bold'
                    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800 font-semibold'
                }`}
              >
                <span className="text-xs font-bold block leading-tight">{item.name}</span>
                <span className="text-[10px] italic opacity-80 mt-1 leading-none">
                  {item.scientificName}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <InternalLinkingHub currentId={pestId} />
    </div>
  );
}
