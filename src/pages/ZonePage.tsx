/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { findLocationHub, allLocationHubs, getHubPath } from '../data/locations';
import { waspLocationsCluster } from '../data/clusters';
import { BUSINESS } from '../data/business';
import BookingForm from '../components/BookingForm';
import SeoHead from '../components/SeoHead';
import NotFoundPage from './NotFoundPage';
import { buildSchemaGraph } from '../utils/schema';
import {
  ShieldCheck,
  MapPin,
  Clock,
  Phone,
  CheckCircle2,
  ChevronRight,
  Info,
  ArrowRight,
  Calculator,
} from 'lucide-react';
import londonAreaImg from '../assets/images/og_banner_london_1797536428551.webp';

interface ZonePageProps {
  routeType: 'zone' | 'location';
}

export default function ZonePage({ routeType }: ZonePageProps) {
  const { id, slug } = useParams<{ id?: string; slug?: string }>();
  const lookupSlug = (routeType === 'zone' ? id : slug) || '';
  const hub = findLocationHub(routeType, lookupSlug);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [routeType, lookupSlug]);

  if (!hub) {
    return <NotFoundPage />;
  }

  const canonicalPath = getHubPath(hub);
  const pageTitle = `Wasp Nest Removal ${hub.name} | ${hub.metaTitleAngle}`;
  const pageDescription = `${hub.metaDetail}. Same-day wasp nest treatment in ${hub.name} (${hub.code}) from £${BUSINESS.pricing.waspNestFrom} and hornets from £${BUSINESS.pricing.hornetNestFrom} with our 48-hour follow-up guarantee.`;

  const nearbyHubs = hub.nearbySlugs
    .map((s) => allLocationHubs.find((h) => h.slug === s))
    .filter((h): h is NonNullable<typeof h> => Boolean(h));

  const schemaGraph = buildSchemaGraph({
    path: canonicalPath,
    title: pageTitle,
    description: pageDescription,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: hub.parentRegion, path: canonicalPath },
      { name: hub.name, path: canonicalPath },
    ],
    serviceName: `Wasp & Hornet Nest Treatment in ${hub.name}`,
    serviceDescription: pageDescription,
    lowPrice: BUSINESS.pricing.waspNestFrom,
    highPrice: 250,
    areaServed: hub.areaServedSchema,
    faqs: hub.localFaqs,
  });

  const defaultPc = hub.postcodesCovered[0]?.outcode.split(/[–&\s]/)[0] || hub.code;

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
          <li className="text-slate-500">{hub.parentRegion}</li>
          <li aria-hidden="true">
            <ChevronRight className="w-3 h-3" />
          </li>
          <li className="text-slate-900 font-bold">
            {hub.name} ({hub.code})
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <section className="bg-slate-950 text-white py-14 sm:py-16 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5 text-center lg:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block">
                {hub.parentRegion} · {hub.code}
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
                Wasp &amp; Hornet Nest Removal in <span className="text-amber-400">{hub.name}</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {hub.hubSummary}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-2 text-left">
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                  <MapPin className="w-4 h-4 text-amber-400 mb-1" />
                  <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-400">
                    Districts
                  </span>
                  <span className="block text-xs font-bold text-white mt-0.5 tabular-nums">
                    {hub.code}
                  </span>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                  <Clock className="w-4 h-4 text-amber-400 mb-1" />
                  <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-400">
                    Attendance
                  </span>
                  <span className="block text-xs font-bold text-white mt-0.5">
                    {BUSINESS.responseTimeShort}
                  </span>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                  <ShieldCheck className="w-4 h-4 text-amber-400 mb-1" />
                  <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-400">
                    Standard Pricing
                  </span>
                  <span className="block text-xs font-bold text-amber-400 mt-0.5 tabular-nums">
                    From £{BUSINESS.pricing.waspNestFrom}
                  </span>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mb-1" />
                  <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-400">
                    Follow-Up
                  </span>
                  <span className="block text-xs font-bold text-white mt-0.5">
                    48-Hour Guarantee
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-4">
              <h2 className="font-bold text-white text-base">Book {hub.name} Visit</h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Speak directly regarding {hub.name} ({hub.code}) or request a callback using the quote form below.
              </p>
              <a
                href={BUSINESS.phoneHref}
                className="block text-center bg-red-600 hover:bg-red-500 text-white rounded-xl p-4 transition-colors"
              >
                <span className="block text-[10px] font-bold text-red-100 uppercase tracking-wider mb-0.5">
                  Direct Booking Line
                </span>
                <span className="text-xl font-extrabold flex items-center justify-center gap-2 tabular-nums">
                  <Phone className="w-5 h-5" />
                  {BUSINESS.phoneDisplay}
                </span>
              </a>
              <p className="text-[11px] text-slate-400 tabular-nums">
                Extra nests: +£{BUSINESS.pricing.additionalNest} · Out-of-hours: +£{BUSINESS.pricing.outOfHoursCallout}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Rich Unique Local Knowledge Section (1,200+ words total per page) */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {hub.housingProfileTitle}
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {hub.housingProfileBody}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-extrabold text-slate-900">
                  {hub.nestHotspotsTitle}
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {hub.nestHotspotsBody}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-extrabold text-slate-900">
                  {hub.localDistrictBreakdownTitle}
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {hub.localDistrictBreakdownBody}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-extrabold text-slate-900">
                  Seasonal Timing &amp; Surrounding Green Corridors in {hub.name}
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {hub.greenSpacesAndSeasonalBody}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-extrabold text-slate-900">
                  Access, High Eaves &amp; Commercial Premises ({hub.code})
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {hub.accessAndCommercialBody}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-extrabold text-slate-900">
                  Practical Attendance &amp; Parking Notes for {hub.name}
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {hub.emergencyAndBookingNotes}
                </p>
              </div>

              {hub.localSeasonAndSafetyGuide && (
                <div className="space-y-3">
                  <h3 className="text-xl font-extrabold text-slate-900">
                    Spring Queen Emergence, Autumn Behaviour &amp; Species Checks in {hub.name}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {hub.localSeasonAndSafetyGuide}
                  </p>
                </div>
              )}

              <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl flex items-start gap-3">
                <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 mb-1">
                    Field Observation — {hub.name}
                  </h4>
                  <p className="text-sm text-amber-950 leading-relaxed">
                    {hub.localInsightCallout}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <img
                  src={londonAreaImg}
                  alt={`Residential rooflines and gardens served across ${hub.name} (${hub.code})`}
                  width={1200}
                  height={630}
                  loading="lazy"
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-3">
                <h3 className="font-extrabold text-slate-900 text-base">
                  Treatment Protocol ({hub.name})
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      HSE/BPR professional insecticidal dust injected directly into the active entrance; colony activity normally ends inside 24–48 hours.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      Exits remain open during treatment so workers never chew indoors through plasterboard.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      Honeybees &amp; bumblebees are not legally protected in the UK yet we never destroy bees (swarms referred to BBKA); Asian Hornets must be reported to NNSS.
                    </span>
                  </li>
                </ul>
                <div className="pt-2 border-t border-slate-200">
                  <Link
                    to="/#estimator"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 hover:underline"
                  >
                    <Calculator className="w-3.5 h-3.5" />
                    Estimate multi-nest or commercial price
                  </Link>
                </div>
              </div>

              {/* Postcodes Covered Table */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
                <h3 className="font-extrabold text-slate-900 text-base">
                  Districts Covered ({hub.code})
                </h3>
                <div className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {hub.postcodesCovered.map((item) => (
                    <div key={item.outcode} className="py-2.5 flex items-start justify-between gap-4">
                      <span className="font-mono font-bold text-amber-700 shrink-0">{item.outcode}</span>
                      <span className="text-slate-600 text-right">{item.areas}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Local FAQs */}
          <div className="pt-8 border-t border-slate-100">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-6">
              {hub.name} Nest Removal FAQs
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {hub.localFaqs.map((faq) => (
                <div key={faq.question} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">{faq.question}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Related Guides & Nearby Hubs */}
          <div className="pt-6 border-t border-slate-100 grid md:grid-cols-2 gap-6">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                Adjacent Coverage Areas
              </h3>
              <div className="flex flex-wrap gap-2">
                {nearbyHubs.map((nh) => (
                  <Link
                    key={nh.slug}
                    to={getHubPath(nh)}
                    className="bg-white hover:bg-amber-50 border border-slate-200 hover:border-amber-400 text-slate-800 text-xs font-bold px-3.5 py-2 rounded-lg inline-flex items-center gap-1 transition-colors"
                  >
                    <span>{nh.name}</span>
                    <ArrowRight className="w-3 h-3 text-amber-600" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">
                Related Treatment &amp; ID Pages
              </h3>
              <div className="flex flex-wrap gap-2">
                {waspLocationsCluster.clusters.slice(0, 5).map((cl) => (
                  <Link
                    key={cl.slug}
                    to={`/nest-location/${cl.slug}`}
                    className="bg-white hover:bg-amber-50 border border-slate-200 text-slate-800 text-xs font-bold px-3 py-2 rounded-lg"
                  >
                    {cl.name}
                  </Link>
                ))}
                <Link
                  to="/pest/asian-hornet"
                  className="bg-red-50 hover:bg-red-100 border border-red-200 text-red-900 text-xs font-bold px-3 py-2 rounded-lg"
                >
                  Asian Hornet ID
                </Link>
                <Link
                  to="/sting-first-aid"
                  className="bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold px-3 py-2 rounded-lg"
                >
                  Sting First Aid
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div id="book" className="bg-slate-50 border-t border-slate-200">
        <BookingForm
          prefilledPest="wasp"
          defaultPostcode={`${defaultPc} `}
        />
      </div>
    </div>
  );
}
