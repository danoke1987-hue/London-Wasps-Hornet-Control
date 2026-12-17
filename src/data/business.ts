/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Central source of truth for verified business facts and unconfirmed owner placeholders.
 * Never invent company registration numbers, insurance amounts, accreditations, or reviews.
 * Fill every [[PLACEHOLDER]] before final production launch.
 */
export const BUSINESS = {
  name: 'Wasp Nest Exterminators',
  siteUrl: 'https://www.waspnestexterminators.co.uk',
  phoneDisplay: '020 8819 8627',
  phoneHref: 'tel:02088198627',
  whatsappHref: 'https://wa.me/442088198627?text=Hello%20Wasp%20Nest%20Exterminators%2C%20I%20would%20like%20a%20quote%20for%20a%20nest.',
  email: 'info@waspnestexterminators.co.uk',
  defaultOgImage: 'https://www.waspnestexterminators.co.uk/assets/og-image.jpg',

  // Owner placeholders (must be replaced with verifiable details before advertising)
  legalEntity: '[[COMPANY NAME + COMPANIES HOUSE NUMBER, or "sole trader"]]',
  registeredAddress: '[[ADDRESS or "service-area business, no public address"]]',
  vatStatusNote: '[[CONFIRM VAT INCLUSION]]',
  tradeBodyMembership: '[[BPCA member number / "none"]]',
  technicianQualifications: '[[TECHNICIAN QUALIFICATIONS, e.g. RSPH Level 2 Award in Pest Management]]',
  publicLiabilityInsurance: '[[£X public liability, insurer name]]',
  verifiedReviewsProfileUrl: '', // e.g. Google Business Profile or Trustpilot URL once live
  verifiedReviewsSourceName: '', // e.g. 'Google Reviews' or 'Trustpilot'

  // Operational facts
  responseTimeHonest: 'Same-day service across London & South East borders, usually within 2–4 hours (often faster when a technician is already nearby).',
  responseTimeShort: 'Same-day, typically 2–4 hours',
  followUpGuarantee: '48-hour follow-up guarantee: if a treated nest remains active 48 hours after treatment, we return and re-treat that nest free of charge.',
  seasonalityNote: 'Wasp colonies are typically active from April to October in the UK. Old winter nests are empty and are not reused.',

  // Consistent pricing table (GBP)
  pricing: {
    waspNestFrom: 95,
    hornetNestFrom: 160,
    commercialFrom: 110,
    commercialHornetFrom: 190,
    additionalNest: 30,
    highReachAccess: 40,
    outOfHoursCallout: 45,
  },
} as const;

export function formatPriceGBP(amount: number): string {
  return `£${amount}`;
}
