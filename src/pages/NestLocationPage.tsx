/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { waspLocationsCluster } from '../data/clusters';
import { BUSINESS } from '../data/business';
import BookingForm from '../components/BookingForm';
import InternalLinkingHub from '../components/InternalLinkingHub';
import SeoHead from '../components/SeoHead';
import NotFoundPage from './NotFoundPage';
import { buildSchemaGraph } from '../utils/schema';
import {
  ChevronRight,
  Phone,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import loftNestImg from '../assets/images/loft_wasp_nest_1797536428813.webp';
import actionImg from '../assets/images/wasp_exterminator_action_1784130645575.webp';

export default function NestLocationPage() {
  const { slug } = useParams<{ slug: string }>();
  const cleanSlug = (slug || '').toLowerCase();
  const cluster = waspLocationsCluster.clusters.find((c) => c.slug === cleanSlug);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [cleanSlug]);

  if (!cluster) {
    return <NotFoundPage />;
  }

  const canonicalPath = `/nest-location/${cluster.slug}`;
  const pageTitle = `${cluster.name} Treatment & Safety Guide | From £${cluster.priceFrom}`;
  const pageDescription = `${cluster.tagline}. ${cluster.description.slice(0, 115)}... Same-day treatment across London & South East from £${cluster.priceFrom}.`;

  const schemaGraph = buildSchemaGraph({
    path: canonicalPath,
    title: pageTitle,
    description: pageDescription,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Nest Locations', path: '/nest-location/loft' },
      { name: cluster.name, path: canonicalPath },
    ],
    serviceName: `${cluster.name} Treatment`,
    serviceDescription: cluster.treatmentMethod,
    lowPrice: cluster.priceFrom,
    highPrice: 200,
    faqs: cluster.faqs,
  });

  const displayImg = cluster.slug === 'loft' ? loftNestImg : actionImg;

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased text-slate-800 pt-24">
      <SeoHead
        title={pageTitle}
        description={pageDescription}
        canonicalPath={canonicalPath}
        schemaGraph={schemaGraph}
      />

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
          <li className="text-slate-500">Nest Locations</li>
          <li aria-hidden="true">
            <ChevronRight className="w-3 h-3" />
          </li>
          <li className="text-slate-900 font-bold">{cluster.name}</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="bg-slate-950 text-white py-14 sm:py-16 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5 text-center lg:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block">
                Nest Location Protocol · {cluster.riskLevel} Priority
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
                {cluster.name} Removal &amp; Treatment
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {cluster.description}
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2 text-xs font-bold">
                <span className="bg-slate-900 border border-slate-800 text-amber-400 px-3.5 py-2 rounded-lg tabular-nums">
                  Standard Treatment From £{cluster.priceFrom}
                </span>
                <span className="bg-slate-900 border border-slate-800 text-slate-200 px-3.5 py-2 rounded-lg">
                  {BUSINESS.responseTimeShort}
                </span>
                <span className="bg-slate-900 border border-slate-800 text-slate-200 px-3.5 py-2 rounded-lg">
                  48-Hour Follow-Up Guarantee
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-4">
              <h2 className="font-bold text-white text-base">Book {cluster.name} Treatment</h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Speak directly with our team or submit a photo of the entry point below.
              </p>
              <a
                href={BUSINESS.phoneHref}
                className="block text-center bg-red-600 hover:bg-red-500 text-white rounded-xl p-4 transition-colors"
              >
                <span className="block text-[10px] font-bold text-red-100 uppercase tracking-wider mb-0.5">
                  Direct Telephone Desk
                </span>
                <span className="text-xl font-extrabold flex items-center justify-center gap-2 tabular-nums">
                  <Phone className="w-5 h-5" />
                  {BUSINESS.phoneDisplay}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Details */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-7 space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 mb-3">
                  How We Treat {cluster.name}
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {cluster.treatmentMethod}
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
                <h3 className="font-bold text-slate-900 text-base">Common Warning Signs</h3>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {cluster.commonSigns.map((sign) => (
                    <li key={sign} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 space-y-3">
                <h3 className="font-bold text-amber-950 text-base flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0" />
                  <span>What NOT To Do Before Our Visit</span>
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-amber-950">
                  {cluster.safetyWarnings.map((warn) => (
                    <li key={warn}>• {warn}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="md:col-span-5 space-y-6">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <img
                  src={displayImg}
                  alt={`${cluster.name} nest inspection and treatment`}
                  width={1200}
                  height={800}
                  loading="lazy"
                  className="w-full h-60 object-cover"
                />
              </div>

              <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                  <ShieldCheck className="w-5 h-5 shrink-0" />
                  <span>Related Services &amp; Guides</span>
                </div>
                <div className="space-y-2">
                  <Link
                    to={`/service/${cluster.recommendedService}`}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500 text-xs font-bold"
                  >
                    <span>Recommended Service Page</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                  </Link>
                  <Link
                    to="/guides/can-wasps-chew-through-drywall"
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500 text-xs font-bold"
                  >
                    <span>Wasps &amp; Ceiling Plasterboard Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                  </Link>
                  <Link
                    to="/guides/wasp-nest-prevention-loft-sealing"
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500 text-xs font-bold"
                  >
                    <span>Winter Proofing Checklist</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Cluster FAQs */}
          <div className="pt-8 border-t border-slate-100">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-6">
              {cluster.name} Frequently Asked Questions
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {cluster.faqs.map((faq) => (
                <div key={faq.question} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2">
                  <h3 className="font-bold text-slate-900 text-sm">{faq.question}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sibling Nest Locations */}
          <div className="pt-6 border-t border-slate-100">
            <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-3">
              Other Nest Locations
            </h3>
            <div className="flex flex-wrap gap-2">
              {waspLocationsCluster.clusters.map((item) => (
                <Link
                  key={item.slug}
                  to={`/nest-location/${item.slug}`}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                    item.slug === cluster.slug
                      ? 'bg-amber-500 border-amber-500 text-slate-950'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-amber-400'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BookingForm prefilledPest="wasp" />
      <InternalLinkingHub currentCategory="service" currentId={cluster.slug} />
    </div>
  );
}
