/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { allLocationHubs, getHubPath, resolveOutcodeToHub } from '../data/locations';
import { BUSINESS } from '../data/business';
import { MapPin, Search, ChevronRight, ArrowRight } from 'lucide-react';

export default function CountyDirectory() {
  const [selectedHubSlug, setSelectedHubSlug] = useState<string>(allLocationHubs[0].slug);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const selectedHub = useMemo(() => {
    return allLocationHubs.find((h) => h.slug === selectedHubSlug) || allLocationHubs[0];
  }, [selectedHubSlug]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const q = searchQuery.trim().toLowerCase();
    const matches: Array<{ outcode: string; areas: string; hubName: string; hubPath: string }> = [];

    for (const hub of allLocationHubs) {
      const hubPath = getHubPath(hub);
      for (const pc of hub.postcodesCovered) {
        if (
          pc.outcode.toLowerCase().includes(q) ||
          pc.areas.toLowerCase().includes(q) ||
          hub.name.toLowerCase().includes(q)
        ) {
          matches.push({
            outcode: pc.outcode,
            areas: pc.areas,
            hubName: hub.name,
            hubPath,
          });
        }
      }
    }

    if (matches.length === 0 && /^[a-z]{1,2}\d/i.test(q)) {
      const resolved = resolveOutcodeToHub(q);
      matches.push({
        outcode: q.toUpperCase(),
        areas: resolved.name,
        hubName: resolved.name,
        hubPath: getHubPath(resolved),
      });
    }

    return matches.slice(0, 24);
  }, [searchQuery]);

  return (
    <section id="coverage-directory" className="py-20 bg-slate-900 text-white border-b border-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 block mb-2">
            28 Regional Coverage Guides
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            London Districts &amp; Home Counties Directory
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            Browse our 28 regional coverage guides across Inner London, Outer London boroughs, and neighbouring Home Counties borders.
          </p>
        </div>

        {/* Search Input */}
        <div className="max-w-xl mx-auto mb-10">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="w-5 h-5 text-amber-400" />
            </div>
            <input
              type="text"
              aria-label="Search London town or postcode outcode"
              placeholder="Search town or outcode (e.g., SW11, Bromley, KT1, Croydon)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-12 pr-4 py-3.5 bg-slate-950 border border-slate-800 rounded-2xl text-white placeholder-slate-500 text-sm font-semibold focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        {searchResults !== null ? (
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 max-w-4xl mx-auto space-y-4">
            <h3 className="text-sm font-bold text-amber-400 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Matching coverage sectors ({searchResults.length})
            </h3>
            {searchResults.length > 0 ? (
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                {searchResults.map((item) => (
                  <Link
                    key={`${item.hubPath}-${item.outcode}`}
                    to={item.hubPath}
                    className="p-3.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/60 rounded-xl flex items-center justify-between gap-2 transition-colors group"
                  >
                    <div className="min-w-0">
                      <span className="block text-xs font-extrabold text-white">{item.outcode}</span>
                      <span className="block text-[11px] text-slate-400 truncate">{item.areas}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 shrink-0" />
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400">
                No direct postcode match found. Call{' '}
                <a href={BUSINESS.phoneHref} className="text-amber-400 underline">
                  {BUSINESS.phoneDisplay}
                </a>{' '}
                to check availability in your town.
              </p>
            )}
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Hub List */}
            <div className="lg:col-span-5 space-y-1.5 max-h-[480px] overflow-y-auto pr-2">
              {allLocationHubs.map((hub) => (
                <button
                  key={hub.slug}
                  type="button"
                  onClick={() => setSelectedHubSlug(hub.slug)}
                  className={`w-full text-left px-4 py-3 rounded-xl border transition-colors flex items-center justify-between cursor-pointer ${
                    selectedHubSlug === hub.slug
                      ? 'bg-amber-500 border-amber-500 text-slate-950 font-bold'
                      : 'bg-slate-950/90 border-slate-800 hover:border-slate-700 text-slate-200 font-semibold'
                  }`}
                >
                  <span className="text-xs sm:text-sm truncate">
                    {hub.name} <span className="opacity-75 font-mono text-xs">({hub.code})</span>
                  </span>
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </button>
              ))}
            </div>

            {/* Selected Hub Preview */}
            <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="border-b border-slate-800 pb-5 space-y-2">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  {selectedHub.parentRegion}
                </span>
                <h3 className="text-2xl font-extrabold text-white">
                  {selectedHub.name} ({selectedHub.code})
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {selectedHub.hubSummary}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl">
                  <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                    Attendance Target
                  </span>
                  <span className="block text-white font-bold mt-1">{BUSINESS.responseTimeShort}</span>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl">
                  <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                    Standard Pricing
                  </span>
                  <span className="block text-amber-400 font-bold mt-1 tabular-nums">
                    Wasps from £{BUSINESS.pricing.waspNestFrom} · Hornets from £{BUSINESS.pricing.hornetNestFrom}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Postcodes Covered in {selectedHub.name}
                </h4>
                <div className="grid sm:grid-cols-2 gap-2.5 max-h-60 overflow-y-auto pr-1">
                  {selectedHub.postcodesCovered.map((pc) => (
                    <Link
                      key={pc.outcode}
                      to={getHubPath(selectedHub)}
                      className="p-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs transition-colors"
                    >
                      <span className="font-bold text-amber-400 block">{pc.outcode}</span>
                      <span className="text-slate-300 text-[11px] block mt-0.5">{pc.areas}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to={getHubPath(selectedHub)}
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm px-5 py-3 rounded-xl transition-colors"
              >
                <span>Open Full {selectedHub.name} Coverage Guide</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
