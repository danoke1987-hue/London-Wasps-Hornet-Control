/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useSearchParams, useLocation, Link } from 'react-router-dom';
import Hero from '../components/Hero';
import PestIdentifier from '../components/PestIdentifier';
import CoverageChecker from '../components/CoverageChecker';
import CountyDirectory from '../components/CountyDirectory';
import CostCalculator from '../components/Calculator';
import FAQs from '../components/FAQs';
import BookingForm from '../components/BookingForm';
import Reviews from '../components/Reviews';
import TopicalClusters from '../components/TopicalClusters';
import InternalLinkingHub from '../components/InternalLinkingHub';
import DiyVsProComparison from '../components/DiyVsProComparison';
import SeoHead from '../components/SeoHead';
import { buildSchemaGraph } from '../utils/schema';
import { BUSINESS } from '../data/business';
import { faqs } from '../data/faqs';
import { CostEstimate } from '../types';
import { Home as HomeIcon, Building2, Clock, CheckCircle2, Phone } from 'lucide-react';
import exterminatorActionImg from '../assets/images/wasp_exterminator_action_1784130645575.webp';

interface HomeProps {
  onCheckPostcode: (postcode: string) => void;
  prefilledPostcode: string;
  prefilledEstimates: any;
  setPrefilledEstimates: React.Dispatch<React.SetStateAction<any>>;
}

export default function Home({
  onCheckPostcode,
  prefilledPostcode,
  prefilledEstimates,
  setPrefilledEstimates,
}: HomeProps) {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const [selectedPest, setSelectedPest] = useState<'wasp' | 'hornet' | 'unidentified'>('wasp');

  useEffect(() => {
    const section = searchParams.get('section') || location.hash.replace('#', '');
    if (section) {
      const timer = setTimeout(() => {
        const element = document.getElementById(section);
        if (element) {
          const navbarOffset = 104;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - navbarOffset;
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth',
          });
        }
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [searchParams, location.hash]);

  const handleNavigateLocal = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarOffset = 104;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleEstimateChange = (
    est: CostEstimate & {
      propertyType: 'residential' | 'commercial';
      nestCount: number;
      urgency: 'standard' | 'emergency';
      location: 'low' | 'high';
      pestType?: 'wasp' | 'hornet';
    }
  ) => {
    setPrefilledEstimates({
      propertyType: est.propertyType,
      nestCount: est.nestCount,
      urgency: est.urgency,
      location: est.location,
      total: est.total,
    });
    if (est.pestType) {
      setSelectedPest(est.pestType);
    }
  };

  const homeFaqs = faqs.slice(0, 6).map((f) => ({
    question: f.question,
    answer: f.answer,
  }));

  const homeTitle = 'Wasp Nest Removal London & South East | Same-Day From £95';
  const homeDescription =
    'Same-day wasp and European hornet nest treatment across London, Kent, Surrey, Essex & Hertfordshire. Targeted HSE/BPR dust from £95 with a 48-hour follow-up guarantee.';

  const schemaGraph = buildSchemaGraph({
    path: '/',
    title: homeTitle,
    description: homeDescription,
    breadcrumbs: [{ name: 'Home', path: '/' }],
    serviceName: 'Wasp & Hornet Nest Treatment',
    serviceDescription:
      'Targeted insecticidal dust treatment into active wasp and European hornet nest entrances across London and the South East.',
    lowPrice: BUSINESS.pricing.waspNestFrom,
    highPrice: 250,
    faqs: homeFaqs,
  });

  return (
    <>
      <SeoHead
        title={homeTitle}
        description={homeDescription}
        canonicalPath="/"
        schemaGraph={schemaGraph}
      />

      {/* Hero Section */}
      <Hero onCheckPostcode={onCheckPostcode} onNavigate={handleNavigateLocal} />

      {/* Residential & Commercial Services Section */}
      <section id="services" className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold text-amber-700 uppercase tracking-widest block mb-2">
              Residential &amp; Commercial Treatments
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Targeted Nest Treatment Backed by a 48-Hour Guarantee
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Whether dealing with a wasp colony in a family loft eaves or European hornets near a hospitality patio, we confirm total pricing before work starts.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Residential Card */}
            <div className="bg-slate-50 border border-slate-200 p-8 rounded-2xl flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/20 text-amber-700">
                    <HomeIcon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-950">Residential Wasp Control</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Straightforward home visits from £{BUSINESS.pricing.waspNestFrom} for wasps and £{BUSINESS.pricing.hornetNestFrom} for European hornets. Returning foragers distribute dust inside the comb so activity typically stops within 24–48 hours.
                </p>

                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>Lofts, roof soffits, cavity air bricks, sheds &amp; garden burrows</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>Extendable 10m carbon-fibre lances treat high eaves without scaffolding</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>Additional nests treated on the same visit for +£{BUSINESS.pricing.additionalNest} each</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>Free 48-hour re-treatment guarantee if treated nest stays active</span>
                  </li>
                </ul>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => handleNavigateLocal('estimator')}
                  className="flex-1 bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  Estimate Home Price
                </button>
                <Link
                  to="/service/residential-control"
                  className="border border-slate-300 hover:border-slate-400 text-slate-800 font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition-colors"
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* Commercial Card */}
            <div className="bg-slate-950 text-white border border-slate-800 p-8 rounded-2xl flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/20 text-amber-400">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-extrabold text-white">Commercial Wasp Control</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Same-day commercial visits from £{BUSINESS.pricing.commercialFrom} for pubs, schools, nurseries, food premises, warehouses, and letting agents across London and M25 borders.
                </p>

                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200 font-medium">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>Written treatment report &amp; product safety documentation supplied</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>Early morning, evening &amp; weekend appointments available</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>Credentials on file: {BUSINESS.technicianQualifications}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>48-hour follow-up guarantee included as standard</span>
                  </li>
                </ul>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setPrefilledEstimates({
                      propertyType: 'commercial',
                      nestCount: 1,
                      urgency: 'standard',
                      location: 'low',
                      total: BUSINESS.pricing.commercialFrom,
                    });
                    handleNavigateLocal('estimator');
                  }}
                  className="flex-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  Estimate Commercial Quote
                </button>
                <Link
                  to="/service/commercial-control"
                  className="border border-slate-700 hover:border-slate-500 text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition-colors"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>

          {/* Field Operations Card */}
          <div className="mt-12 max-w-5xl mx-auto bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden grid md:grid-cols-12">
            <div className="md:col-span-5 p-8 flex flex-col justify-center space-y-4">
              <span className="text-xs font-bold tracking-wider text-amber-700 uppercase">
                How Treatment Works
              </span>
              <h3 className="text-2xl font-extrabold text-slate-950">
                Dust Injection Into Active Nest Entrances
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Instead of spraying surface foam or blocking brickwork gaps, our technician wears full protective PPE and dusts the entry flight hole with HSE/BPR-authorised professional insecticidal dust. Returning workers carry dust deep into the comb, stopping colony activity within 24–48 hours. Empty paper nests are left safely in place and never reused.
              </p>
              <div className="text-xs font-semibold text-slate-700">
                Seasonal activity: April to October across the UK.
              </div>
            </div>
            <div className="md:col-span-7 relative min-h-[260px]">
              <img
                src={exterminatorActionImg}
                alt="Technician in protective suit inspecting exterior eaves for a wasp nest entrance"
                width={1200}
                height={800}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Callout Strip */}
          <div className="mt-10 bg-slate-900 text-white max-w-5xl mx-auto rounded-2xl p-6 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="bg-amber-500/10 p-3 rounded-xl border border-amber-500/20 text-amber-400 hidden sm:block">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm uppercase tracking-wider text-amber-400">
                  Same-Day &amp; Out-of-Hours Visits
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                  {BUSINESS.responseTimeHonest} Evening, weekend, and bank-holiday call-outs carry a clear +{`£${BUSINESS.pricing.outOfHoursCallout}`} supplement agreed upfront.
                </p>
              </div>
            </div>
            <a
              href={BUSINESS.phoneHref}
              className="bg-red-600 hover:bg-red-500 text-white font-bold px-6 py-3.5 rounded-xl text-sm shrink-0 flex items-center gap-2 transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Line-by-line DIY vs Professional Comparison */}
      <DiyVsProComparison />

      {/* Insect Diagnostic Tool */}
      <PestIdentifier onSelectPest={setSelectedPest} onNavigate={handleNavigateLocal} />

      {/* Nest Location Topical Clusters */}
      <TopicalClusters />

      {/* Postcode Coverage Lookup */}
      <CoverageChecker initialPostcode={prefilledPostcode} onNavigate={handleNavigateLocal} />

      {/* 28 Regional Hubs Directory */}
      <CountyDirectory />

      {/* Cost Calculator */}
      <CostCalculator onEstimateChange={handleEstimateChange} onNavigate={handleNavigateLocal} />

      {/* Quote & Enquiry Form */}
      <BookingForm prefilledPest={selectedPest} prefilledEstimates={prefilledEstimates} />

      {/* Verified Standards & Review Links */}
      <Reviews />

      {/* Searchable FAQs */}
      <FAQs />

      {/* Internal Linking Directory */}
      <InternalLinkingHub />
    </>
  );
}
