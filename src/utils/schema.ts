/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BUSINESS } from '../data/business';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

export interface SchemaBuildOptions {
  path: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  serviceName?: string;
  serviceDescription?: string;
  lowPrice?: number;
  highPrice?: number;
  areaServed?: string[];
  faqs?: FaqSchemaItem[];
}

export function buildSchemaGraph(options: SchemaBuildOptions): Record<string, unknown>[] {
  const cleanUrl =
    options.path === '/'
      ? `${BUSINESS.siteUrl}/`
      : `${BUSINESS.siteUrl}${options.path.replace(/\/+$/, '')}`;
  const businessId = `${BUSINESS.siteUrl}/#business`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'LocalBusiness',
      '@id': businessId,
      name: BUSINESS.name,
      url: `${BUSINESS.siteUrl}/`,
      telephone: '+442088198627',
      email: BUSINESS.email,
      image: BUSINESS.defaultOgImage,
      priceRange: '£95–£250',
      areaServed: (options.areaServed && options.areaServed.length > 0
        ? options.areaServed
        : ['London', 'Surrey', 'Kent', 'Essex', 'Hertfordshire', 'Berkshire']
      ).map((area) => ({
        '@type': 'AdministrativeArea',
        name: area,
      })),
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '00:00',
          closes: '23:59',
        },
      ],
    },
    {
      '@type': 'WebPage',
      '@id': `${cleanUrl}#webpage`,
      url: cleanUrl,
      name: options.title,
      description: options.description,
      isPartOf: { '@id': businessId },
      inLanguage: 'en-GB',
    },
  ];

  if (options.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: options.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item:
          crumb.path === '/'
            ? `${BUSINESS.siteUrl}/`
            : `${BUSINESS.siteUrl}${crumb.path.replace(/\/+$/, '')}`,
      })),
    });
  }

  if (options.serviceName) {
    graph.push({
      '@type': 'Service',
      name: options.serviceName,
      description: options.serviceDescription || options.description,
      provider: { '@id': businessId },
      areaServed: (options.areaServed || ['London', 'South East England']).map((area) => ({
        '@type': 'AdministrativeArea',
        name: area,
      })),
      offers: {
        '@type': 'Offer',
        priceCurrency: 'GBP',
        price: String(options.lowPrice ?? BUSINESS.pricing.waspNestFrom),
        priceSpecification: {
          '@type': 'PriceSpecification',
          priceCurrency: 'GBP',
          minPrice: options.lowPrice ?? BUSINESS.pricing.waspNestFrom,
          maxPrice: options.highPrice ?? 250,
        },
        availability: 'https://schema.org/InStock',
      },
    });
  }

  if (options.faqs && options.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: options.faqs.slice(0, 10).map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return graph;
}
