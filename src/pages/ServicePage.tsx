/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import CostCalculator from '../components/Calculator';
import BookingForm from '../components/BookingForm';
import InternalLinkingHub from '../components/InternalLinkingHub';
import TopicalClusters from '../components/TopicalClusters';
import SeoHead from '../components/SeoHead';
import NotFoundPage from './NotFoundPage';
import { buildSchemaGraph } from '../utils/schema';
import { BUSINESS } from '../data/business';
import { CostEstimate } from '../types';
import {
  ShieldCheck,
  Phone,
  CheckCircle2,
  ChevronRight,
  Home,
  Building2,
  Flame,
  AlertTriangle,
} from 'lucide-react';
import waspNestRemovalImg from '../assets/images/service_wasp_nest_removal_1784131144223.webp';
import hornetControlImg from '../assets/images/service_hornet_control_1784131156559.webp';
import emergencyRemovalImg from '../assets/images/wasp_exterminator_action_1784130645575.webp';
import residentialControlImg from '../assets/images/service_residential_control_1784131182296.webp';
import commercialControlImg from '../assets/images/service_commercial_control_1784131196150.webp';

const serviceImages: Record<string, string> = {
  'wasp-nest-removal': waspNestRemovalImg,
  'hornet-control': hornetControlImg,
  'emergency-removal': emergencyRemovalImg,
  'residential-control': residentialControlImg,
  'commercial-control': commercialControlImg,
};

interface ServiceData {
  slug: string;
  shortTitle: string;
  title: string;
  tagline: string;
  description: string;
  importance: string;
  pricingNote: string;
  priceFrom: number;
  propertyType: 'residential' | 'commercial';
  urgency: 'standard' | 'emergency';
  icon: typeof Home;
  steps: string[];
  features: string[];
  faqs: { question: string; answer: string }[];
}

const servicesDataRecord: Record<string, ServiceData> = {
  'wasp-nest-removal': {
    slug: 'wasp-nest-removal',
    shortTitle: 'Wasp Nest Removal',
    title: 'Wasp Nest Removal & Treatment',
    tagline: 'Targeted HSE/BPR insecticidal dust treatment from £95 with a 48-hour follow-up guarantee.',
    description:
      'Our core service treats active Common Wasp and German Wasp nests across lofts, roof soffits, cavity wall air bricks, sheds, and garden ground burrows. We inject professional-use insecticidal dust (typically permethrin- or cypermethrin-based) straight into the active entrance using precision extendable lances so returning workers carry dust into the hidden comb.',
    importance:
      'Retail aerosol foams only soak the outer edge of an entrance gap and frequently provoke stinging swarms or force trapped wasps to chew indoors through ceiling plasterboard. Never block or seal an active entrance.',
    pricingNote: `Standard residential wasp nest treatment starts from £${BUSINESS.pricing.waspNestFrom}. Extra nests treated on the same visit are +£${BUSINESS.pricing.additionalNest} each; specialist high roof/chimney access is +£${BUSINESS.pricing.highReachAccess}. VAT note: ${BUSINESS.vatStatusNote}`,
    priceFrom: BUSINESS.pricing.waspNestFrom,
    propertyType: 'residential',
    urgency: 'standard',
    icon: Home,
    steps: [
      'Confirm species from safe perimeter (distinguishing wasps from honeybees, bumblebees, or reportable Asian Hornets)',
      'Clear family members and pets from the flight line and keep adjacent windows closed',
      'Apply HSE/BPR-authorised insecticidal dust directly into the active nest entrance via extendable carbon-fibre lance',
      'Leave the flight hole unblocked so incoming workers carry dust deep inside to the queen',
      'Colony activity typically ends within 24–48 hours; empty paper nests are left in place and never reused',
    ],
    features: [
      'Same-day attendance, typically 2–4 hours where a technician is nearby',
      '10-metre extendable carbon-fibre lances reduce need for scaffolding',
      'Free 48-hour follow-up re-treatment if treated nest remains active',
      'Total price agreed upfront before attendance starts',
    ],
    faqs: [
      {
        question: 'How quickly does wasp nest treatment work?',
        answer:
          'Activity slows markedly within 2–3 hours as workers transfer dust through the comb and usually stops completely within 24–48 hours.',
      },
      {
        question: 'Do you take away the empty paper nest afterwards?',
        answer:
          'We normally leave treated nests undisturbed because old paper shells disintegrate over winter and wasps never reuse them. Accessible loft nests can be removed after 48+ hours by arrangement.',
      },
      {
        question: 'What if the insects turn out to be bees?',
        answer:
          'We never exterminate honeybees or bumblebees. While bees are not legally protected in the UK, they are essential pollinators—we advise leaving bumblebees alone and refer honeybee swarms to local BBKA collectors.',
      },
    ],
  },
  'hornet-control': {
    slug: 'hornet-control',
    shortTitle: 'European Hornet Control',
    title: 'European Hornet Control',
    tagline: 'Heavy-duty PPE hornet nest treatment from £160 with Asian Hornet ID screening.',
    description:
      'Native European Hornets (Vespa crabro) are up to 35mm long and defend colonies fiercely within 2–3 metres of hollow trees, chimney pots, barn eaves, or quiet lofts. Because they remain active around lit windows after dusk and can pierce standard clothing, treatments require thicker protective suits and careful perimeter control.',
    importance:
      'Before treating any large hornet-like insect in London, Surrey, or Kent, we also verify it is not an invasive Asian Hornet (Vespa velutina). Suspected Asian Hornets must be reported straight to the UK Non-Native Species Secretariat (NNSS) / Asian Hornet Watch app rather than disturbed.',
    pricingNote: `European Hornet nest treatment starts from £${BUSINESS.pricing.hornetNestFrom} (residential) and £${BUSINESS.pricing.commercialHornetFrom} (commercial). Where a quiet European Hornet nest sits high up far from homes and paths, leaving it undisturbed until autumn is sometimes advisable.`,
    priceFrom: BUSINESS.pricing.hornetNestFrom,
    propertyType: 'residential',
    urgency: 'standard',
    icon: ShieldCheck,
    steps: [
      'Visual verification from safe distance: European Hornet (red-brown thorax) vs reportable Asian Hornet (velvety black with yellow legs)',
      'Exclusion of pets and family indoors with exterior garden lights turned off',
      'Deployment of puncture-resistant hornet PPE suit and telescopic lance equipment',
      'Targeted insecticidal dust injection directly into the hollow, chimney, or soffit entrance',
      '48-hour follow-up guarantee check for residual flight traffic',
    ],
    features: [
      'Heavy-grade PPE suitable for defending European Hornets',
      'Strict Asian Hornet identification and NNSS reporting signposting',
      'Extendable lances up to 10 metres for high eaves and trees',
      '48-hour free re-treatment guarantee if nest stays active',
    ],
    faqs: [
      {
        question: 'Why does hornet treatment start at £160?',
        answer:
          'Hornet nests demand heavy-thickness puncture-resistant PPE, specialist perimeter control, and additional time around larger stinging insects active even in dim light.',
      },
      {
        question: 'What if the nest turns out to be an Asian Hornet?',
        answer:
          'Suspected Asian Hornets must not be disturbed privately—take a clear photograph from safety if possible and report immediately via the Asian Hornet Watch app or NNSS website.',
      },
      {
        question: 'Always remove European Hornets or can remote nests stay?',
        answer:
          'If a European Hornet colony sits high inside a distant woodland oak well away from gardens, pathways, and doorways, leaving it alone until late autumn is sensible. Treatment focuses on nests posing a sting risk near homes.',
      },
    ],
  },
  'emergency-removal': {
    slug: 'emergency-removal',
    shortTitle: 'Same-Day & Out-of-Hours',
    title: 'Same-Day & Out-of-Hours Wasp Call-Out',
    tagline: 'Priority response when wasps enter living spaces, bedrooms, nurseries, or busy venues.',
    description:
      'When an attic or wall-cavity nest breaks through ceiling plasterboard into a bedroom, or wasps threaten guests in an open venue, waiting days is stressful. We offer same-day daytime visits (typically within 2–4 hours) plus priority evening, weekend, and bank-holiday attendance.',
    importance:
      'If wasps are coming indoors around ceiling spotlights or chimney grates, switch off the room lights, shut the door, and wait for treatment at the outdoor entry point. Blocking indoor vents or hitting the ceiling only widens the breach.',
    pricingNote: `Standard daytime wasp treatment starts from £${BUSINESS.pricing.waspNestFrom} (hornets £${BUSINESS.pricing.hornetNestFrom}). Out-of-hours evening, weekend, and bank-holiday call-outs add a fixed +£${BUSINESS.pricing.outOfHoursCallout} supplement, always agreed upfront.`,
    priceFrom: BUSINESS.pricing.waspNestFrom + BUSINESS.pricing.outOfHoursCallout,
    propertyType: 'residential',
    urgency: 'emergency',
    icon: Flame,
    steps: [
      'Telephone triage on 020 8819 8627 to confirm safety steps while you wait indoors',
      'Agree total call-out fee upfront including any out-of-hours supplement (+£45)',
      'On-site species check and perimeter isolation around affected room or patio',
      'Direct insecticidal dust injection at the active external flight hole',
      '48-hour follow-up guarantee once treatment is applied',
    ],
    features: [
      'Same-day attendance, typically 2–4 hours where a technician is nearby',
      'Evening, weekend & bank-holiday call-out availability (+£45)',
      'Clear safety guidance for ruptured ceiling plasterboard nests',
      'Backed by our 48-hour free re-treatment guarantee',
    ],
    faqs: [
      {
        question: 'Can you guarantee arrival within 1 hour everywhere in London?',
        answer:
          'We do not promise fixed 60-minute SLAs across all M25 traffic. We give an honest attendance window—same-day, typically 2–4 hours (and faster when a technician is already nearby).',
      },
      {
        question: 'Should someone with a wasp sting allergy stay indoors during treatment?',
        answer:
          'Yes—keep allergic family members inside with windows shut, and know the 999 anaphylaxis warning signs on our Sting First Aid guide.',
      },
      {
        question: 'What does an out-of-hours evening or Sunday visit cost?',
        answer:
          'Standard base pricing (£95 wasps / £160 hornets) plus the £45 out-of-hours supplement, confirmed clearly before anyone attends.',
      },
    ],
  },
  'residential-control': {
    slug: 'residential-control',
    shortTitle: 'Residential Control',
    title: 'Residential Wasp Control for Homes & Landlords',
    tagline: 'Discreet family-aware nest treatment from £95 for homeowners, tenants, and landlords.',
    description:
      'Designed for terraced homes, suburban semis, loft conversions, sheds, and rented properties across London and the South East. We keep treatments calm, clear, and well-explained for households with young children or pets.',
    importance:
      'Peak colony sizes of 3,000–6,000 workers in July and August make loft hatches, garden lawns, and back doors unusable until treated cleanly from the outside.',
    pricingNote: `Residential wasp nest treatment starts from £${BUSINESS.pricing.waspNestFrom} (hornets £${BUSINESS.pricing.hornetNestFrom}), with additional nests at +£${BUSINESS.pricing.additionalNest} each. Backed by our 48-hour follow-up guarantee.`,
    priceFrom: BUSINESS.pricing.waspNestFrom,
    propertyType: 'residential',
    urgency: 'standard',
    icon: Home,
    steps: [
      'Inspect flight pattern from garden or pavement and verify species (wasp vs bee vs hornet)',
      'Brief residents on keeping children and pets away from the entrance for 2–3 hours',
      'Apply targeted professional-use insecticidal dust via telescopic or loft lance',
      'Advise on waiting 48 hours before entering lofts or sheds and winter proofing later',
      'Provide written treatment summary (and landlord coordination where required)',
    ],
    features: [
      'Plain-English briefing on pet & child precautions',
      'Landlord / managing agent key-collection and photo reports available',
      'Upfront agreed pricing before work starts',
      'Free 48-hour follow-up re-treatment if nest stays active',
    ],
    faqs: [
      {
        question: 'Do cats and dogs need to stay inside during treatment?',
        answer:
          'Yes—keep pets indoors while the technician treats the nest and for roughly 2–3 hours afterwards until confused wasps settle.',
      },
      {
        question: 'Can you attend a tenanted house if the landlord books?',
        answer:
          'Yes. Just provide the tenant or managing agent contact details and a photo of the nest area if available so we can agree pricing upfront.',
      },
      {
        question: 'Will wasps come back to the same loft nest next spring?',
        answer:
          'No—existing colonies die out in autumn and queens never reuse old paper combs, though sealing dormant fascia gaps in winter helps stop new queens nesting nearby.',
      },
    ],
  },
  'commercial-control': {
    slug: 'commercial-control',
    shortTitle: 'Commercial Control',
    title: 'Commercial Wasp & Hornet Control',
    tagline: 'Same-day commercial treatments from £110 for hospitality, schools, retail & warehouses.',
    description:
      'Active nests above restaurant terraces, school playgrounds, nursery roofs, warehouse loading bays, or pub gardens disrupt trading and put staff and visitors at risk of multiple stings. We attend promptly—including pre-opening or evening slots—with full written treatment documentation.',
    importance:
      'Scavenging late-summer wasps around sweet food displays and outdoor bins create liability and Environmental Health audit headaches unless underlying property nests and attractants are addressed safely.',
    pricingNote: `Commercial wasp nest treatments start from £${BUSINESS.pricing.commercialFrom} (commercial hornet nests from £${BUSINESS.pricing.commercialHornetFrom}). VAT status: ${BUSINESS.vatStatusNote}`,
    priceFrom: BUSINESS.pricing.commercialFrom,
    propertyType: 'commercial',
    urgency: 'standard',
    icon: Building2,
    steps: [
      'Site hazard & flight-line check around customer seating, loading doors, or playgrounds',
      'Cordon immediate landing zone while customers and staff stay indoors',
      'Precision injection of HSE/BPR-authorised insecticidal dust into nest entries',
      'Issue digital treatment report detailing product used, location, and safety notes',
      'Advise site team on bin hygiene, drink spills, and 48-hour clearance monitoring',
    ],
    features: [
      'Same-day attendance, typically 2–4 hours where a technician is nearby',
      'Written treatment records and product safety sheets for premises files',
      'Credentials on file: ' + BUSINESS.technicianQualifications,
      '48-hour follow-up guarantee included on treated nests',
    ],
    faqs: [
      {
        question: 'What trade credentials and insurance do you hold for commercial audits?',
        answer: `Technician qualifications: ${BUSINESS.technicianQualifications}. Trade body membership: ${BUSINESS.tradeBodyMembership}. Public liability cover: ${BUSINESS.publicLiabilityInsurance}.`,
      },
      {
        question: 'Can treatment be carried out before pub or school opening hours?',
        answer:
          'Yes, early-morning and evening visits are available (+£45 out-of-hours supplement where outside daytime hours), agreed in writing before attendance.',
      },
      {
        question: 'Do you cover multi-site property management portfolios?',
        answer:
          'Yes—across Greater London and neighbouring Surrey, Kent, Essex, Hertfordshire, and Berkshire borders.',
      },
    ],
  },
};

export default function ServicePage() {
  const { id } = useParams<{ id: string }>();
  const serviceId = (id || 'wasp-nest-removal').toLowerCase();
  const service = servicesDataRecord[serviceId];

  const [prefilledEstimates, setPrefilledEstimates] = useState<
    | {
        propertyType: 'residential' | 'commercial';
        nestCount: number;
        urgency: 'standard' | 'emergency';
        location: 'low' | 'high';
        total: number;
      }
    | undefined
  >(undefined);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [serviceId]);

  if (!service) {
    return <NotFoundPage />;
  }

  const canonicalPath = `/service/${service.slug}`;
  const pageTitle = `${service.title} London | From £${service.priceFrom}`;
  const pageDescription = `${service.tagline} ${service.description.slice(0, 110)}...`;

  const schemaGraph = buildSchemaGraph({
    path: canonicalPath,
    title: pageTitle,
    description: pageDescription,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/service/wasp-nest-removal' },
      { name: service.shortTitle, path: canonicalPath },
    ],
    serviceName: service.title,
    serviceDescription: service.description,
    lowPrice: service.priceFrom,
    highPrice: 250,
    faqs: service.faqs,
  });

  const IconComponent = service.icon;

  const handleEstimateChange = (
    est: CostEstimate & {
      propertyType: 'residential' | 'commercial';
      nestCount: number;
      urgency: 'standard' | 'emergency';
      location: 'low' | 'high';
    }
  ) => {
    setPrefilledEstimates({
      propertyType: est.propertyType,
      nestCount: est.nestCount,
      urgency: est.urgency,
      location: est.location,
      total: est.total,
    });
  };

  const handleNavigateLocal = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarOffset = 104;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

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
          <li className="text-slate-500">Services</li>
          <li aria-hidden="true">
            <ChevronRight className="w-3 h-3" />
          </li>
          <li className="text-slate-900 font-bold">{service.title}</li>
        </ol>
      </nav>

      {/* Hero Header */}
      <section className="bg-slate-950 text-white py-14 sm:py-16 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 text-amber-400 text-xs sm:text-sm font-bold uppercase tracking-wider">
                <IconComponent className="w-4 h-4" />
                <span>Specialist Treatment Service</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {service.tagline}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2 text-xs font-bold text-slate-200">
                <span className="bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-lg tabular-nums">
                  From £{service.priceFrom}
                </span>
                <span className="bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-lg">
                  {BUSINESS.responseTimeShort}
                </span>
                <span className="bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-lg">
                  48-Hour Follow-Up Guarantee
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-4">
              <h2 className="font-bold text-white text-base">Book or Request Advice</h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Speak with us on the phone or complete the short quote form below with an optional photo of the nest area.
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

      {/* Main Content */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-7 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                How This Treatment Works
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {service.description}
              </p>

              <div className="bg-amber-50 border border-amber-200 p-5 rounded-xl space-y-2">
                <h3 className="font-bold text-slate-950 text-sm flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                  <span>Important Safety Guidance</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {service.importance}
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-extrabold text-slate-900 text-lg">Step-by-Step Process</h3>
                <div className="space-y-3">
                  {service.steps.map((step, index) => (
                    <div key={index} className="flex gap-3.5 items-start">
                      <span className="bg-amber-500 text-slate-950 font-extrabold rounded-lg w-6 h-6 flex items-center justify-center text-xs shrink-0 mt-0.5 tabular-nums">
                        {index + 1}
                      </span>
                      <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col gap-6">
              <div className="bg-slate-100 rounded-2xl overflow-hidden border border-slate-200">
                <img
                  src={serviceImages[service.slug]}
                  alt={service.title}
                  width={1200}
                  height={800}
                  loading="lazy"
                  className="w-full h-56 sm:h-64 object-cover"
                />
              </div>

              <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl space-y-4">
                <h3 className="font-extrabold text-slate-950 text-base">Included With Every Visit</h3>

                <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-slate-200 pt-4 text-xs">
                  <span className="block font-bold text-slate-500 uppercase tracking-wider text-[11px]">
                    Pricing Summary
                  </span>
                  <p className="text-slate-700 mt-1 leading-relaxed">{service.pricingNote}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Service FAQs */}
          <div className="pt-8 border-t border-slate-100">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-6">
              Common Questions About {service.shortTitle}
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {service.faqs.map((faq) => (
                <div key={faq.question} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2">
                  <h3 className="font-bold text-slate-900 text-sm">{faq.question}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CostCalculator onEstimateChange={handleEstimateChange} onNavigate={handleNavigateLocal} />

      <div id="book" className="bg-white">
        <BookingForm
          prefilledPest={serviceId === 'hornet-control' ? 'hornet' : 'wasp'}
          prefilledEstimates={prefilledEstimates}
        />
      </div>

      {/* Other Services Links */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h3 className="text-lg font-extrabold text-slate-900">Other Wasp &amp; Hornet Services</h3>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 max-w-5xl mx-auto">
            {Object.values(servicesDataRecord).map((item) => {
              const ItemIcon = item.icon;
              return (
                <Link
                  key={item.slug}
                  to={`/service/${item.slug}`}
                  className={`p-4 rounded-xl border text-center transition-colors flex flex-col justify-center items-center ${
                    item.slug === serviceId
                      ? 'bg-amber-500 border-amber-500 text-slate-950 font-bold'
                      : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800 font-semibold text-xs'
                  }`}
                >
                  <ItemIcon className={`w-5 h-5 mb-2 ${item.slug === serviceId ? 'text-slate-950' : 'text-amber-600'}`} />
                  <span className="text-xs leading-tight font-bold block">{item.shortTitle}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <TopicalClusters />
      <InternalLinkingHub currentCategory="service" currentId={serviceId} />
    </div>
  );
}
