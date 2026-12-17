/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { londonZoneHubs, LocationHub } from './locationsLondon';
import { townHubs } from './locationsTowns';

export type { LocationHub, PostcodeNeighborhood } from './locationsLondon';

export const allLocationHubs: LocationHub[] = [...londonZoneHubs, ...townHubs];

export function getHubPath(hub: LocationHub): string {
  return hub.routeType === 'zone' ? `/zone/${hub.slug}` : `/location/${hub.slug}`;
}

export function findLocationHub(routeType: 'zone' | 'location', slug: string): LocationHub | undefined {
  const clean = (slug || '').toLowerCase().trim();
  return allLocationHubs.find((h) => h.routeType === routeType && h.slug === clean);
}

/**
 * Resolve any UK outward code (e.g. SW11, BR3, CR0, KT17, GU21) to its Tier 1 hub path
 * so all postcode checkers, maps, and legacy redirects resolve to rich canonical pages.
 */
export function resolveOutcodeToHub(inputOutcode: string): LocationHub {
  const clean = inputOutcode.trim().toUpperCase().replace(/\s+/g, '');
  const prefixRules: Array<[RegExp, string]> = [
    [/^SW(19|20)$/, 'wimbledon'],
    [/^SW/, 'sw'],
    [/^SE/, 'se'],
    [/^EC/, 'ec'],
    [/^WC/, 'wc'],
    [/^NW/, 'nw'],
    [/^N/, 'n'],
    [/^E/, 'e'],
    [/^W/, 'w'],
    [/^BR/, 'bromley'],
    [/^CR/, 'croydon'],
    [/^KT(17|18|19|20|21|22)$/, 'epsom'],
    [/^KT/, 'kingston'],
    [/^TW(9|10)$/, 'richmond'],
    [/^TW/, 'twickenham'],
    [/^EN(4|5)$/, 'barnet'],
    [/^EN/, 'enfield'],
    [/^HA/, 'harrow'],
    [/^IG/, 'ilford'],
    [/^RM/, 'romford'],
    [/^SM/, 'sutton'],
    [/^DA/, 'dartford'],
    [/^UB/, 'uxbridge'],
    [/^WD/, 'watford'],
    [/^AL/, 'st-albans'],
    [/^GU/, 'guildford'],
    [/^SL/, 'slough'],
    [/^TN/, 'sevenoaks'],
  ];

  for (const [regex, targetSlug] of prefixRules) {
    if (regex.test(clean)) {
      const match = allLocationHubs.find((h) => h.slug === targetSlug);
      if (match) return match;
    }
  }

  // Fallback for broader South East prefixes in legacy countiesData
  if (/^(RH)/.test(clean)) return allLocationHubs.find((h) => h.slug === 'croydon')!;
  if (/^(ME|CT)/.test(clean)) return allLocationHubs.find((h) => h.slug === 'dartford')!;
  if (/^(CM|SS)/.test(clean)) return allLocationHubs.find((h) => h.slug === 'romford')!;
  if (/^(RG|HP|MK|OX)/.test(clean)) return allLocationHubs.find((h) => h.slug === 'slough')!;
  if (/^(BN|PO|SO)/.test(clean)) return allLocationHubs.find((h) => h.slug === 'guildford')!;

  return allLocationHubs[0];
}
