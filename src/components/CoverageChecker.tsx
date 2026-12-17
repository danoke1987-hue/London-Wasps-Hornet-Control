/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { checkPostcodeCoverage } from '../data/postcodes';
import { resolveOutcodeToHub, getHubPath } from '../data/locations';
import { BUSINESS } from '../data/business';
import { PostcodeResult } from '../types';
import { MapPin, ShieldCheck, Clock, Navigation, AlertCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import LondonMap from './LondonMap';

interface CoverageCheckerProps {
  initialPostcode?: string;
  onNavigate: (sectionId: string) => void;
}

export const coreBoroughs: Array<{ name: string; outcode: string }> = [
  { name: 'City of London', outcode: 'EC2A' },
  { name: 'Westminster', outcode: 'SW1A' },
  { name: 'Kensington & Chelsea', outcode: 'SW3' },
  { name: 'Hammersmith & Fulham', outcode: 'W6' },
  { name: 'Wandsworth', outcode: 'SW11' },
  { name: 'Lambeth', outcode: 'SE11' },
  { name: 'Southwark', outcode: 'SE1' },
  { name: 'Tower Hamlets', outcode: 'E1' },
  { name: 'Hackney', outcode: 'E8' },
  { name: 'Islington', outcode: 'N1' },
  { name: 'Camden', outcode: 'NW1' },
  { name: 'Brent', outcode: 'NW10' },
  { name: 'Ealing', outcode: 'W5' },
  { name: 'Hounslow', outcode: 'TW3' },
  { name: 'Richmond', outcode: 'TW9' },
  { name: 'Kingston', outcode: 'KT1' },
  { name: 'Merton', outcode: 'SW19' },
  { name: 'Sutton', outcode: 'SM1' },
  { name: 'Croydon', outcode: 'CR0' },
  { name: 'Bromley', outcode: 'BR1' },
  { name: 'Lewisham', outcode: 'SE13' },
  { name: 'Greenwich', outcode: 'SE10' },
  { name: 'Bexley', outcode: 'DA6' },
  { name: 'Havering', outcode: 'RM1' },
  { name: 'Barking & Dagenham', outcode: 'IG11' },
  { name: 'Redbridge', outcode: 'IG1' },
  { name: 'Newham', outcode: 'E15' },
  { name: 'Waltham Forest', outcode: 'E17' },
  { name: 'Haringey', outcode: 'N8' },
  { name: 'Enfield', outcode: 'EN1' },
  { name: 'Barnet', outcode: 'EN5' },
  { name: 'Harrow', outcode: 'HA1' },
  { name: 'Hillingdon', outcode: 'UB8' },
];

export const homeCountyHubs = [
  { label: 'Bromley & Orpington (BR)', path: '/location/bromley' },
  { label: 'Croydon & Purley (CR)', path: '/location/croydon' },
  { label: 'Kingston & Surbiton (KT)', path: '/location/kingston' },
  { label: 'Richmond & Kew (TW9–TW10)', path: '/location/richmond' },
  { label: 'Epsom & Ewell (KT17–KT19)', path: '/location/epsom' },
  { label: 'Watford & Bushey (WD)', path: '/location/watford' },
  { label: 'St Albans Borders (AL)', path: '/location/st-albans' },
  { label: 'Guildford & Woking (GU)', path: '/location/guildford' },
  { label: 'Dartford & Bexley (DA)', path: '/location/dartford' },
  { label: 'Sevenoaks & Kent (TN)', path: '/location/sevenoaks' },
  { label: 'Ilford & Redbridge (IG)', path: '/location/ilford' },
  { label: 'Slough & Windsor (SL)', path: '/location/slough' },
];

export default function CoverageChecker({ initialPostcode, onNavigate }: CoverageCheckerProps) {
  const { t } = useLanguage();
  const [postcode, setPostcode] = useState(initialPostcode || '');
  const [result, setResult] = useState<PostcodeResult | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const runPostcodeLookup = (value: string) => {
    const clean = value.trim();
    if (!clean) return;
    setPostcode(clean);
    setResult(checkPostcodeCoverage(clean));
    setHasSearched(true);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    runPostcodeLookup(postcode);
  };

  const matchedHub = result?.isCovered ? resolveOutcodeToHub(result.postcode) : null;

  return (
    <section id="coverage" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold text-amber-700 uppercase tracking-widest block mb-2">
            Service Area Lookup
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t('coverage.title')}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {t('coverage.subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Postcode Checker */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 p-6 sm:p-8 rounded-2xl space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Navigation className="w-5 h-5 text-amber-600" />
                Enter Your Outcode or Postcode
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Checks London districts (SW, SE, N, NW, E, W, EC, WC) and Home Counties towns.
              </p>
            </div>

            <form onSubmit={handleSearch} className="space-y-4" id="coverage-checker-form">
              <div>
                <label htmlFor="coverage-postcode-input" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  {t('coverage.placeholder')}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    id="coverage-postcode-input"
                    placeholder="e.g. SE10, BR1, KT2"
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    className="flex-1 bg-white text-slate-900 border border-slate-300 focus:border-amber-500 rounded-xl px-4 py-3 text-sm font-bold tracking-wider placeholder:text-slate-400 uppercase outline-none"
                    required
                  />
                  <button
                    type="submit"
                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-3 rounded-xl text-sm transition-colors cursor-pointer shrink-0"
                  >
                    {t('coverage.btnCheck')}
                  </button>
                </div>
              </div>
            </form>

            {hasSearched && result && (
              <div
                className={`p-5 rounded-xl border ${
                  result.isCovered
                    ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                    : 'bg-red-50/70 border-red-200 text-red-950'
                }`}
                id="coverage-search-result"
              >
                {result.isCovered && matchedHub ? (
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-extrabold text-sm text-emerald-900">
                          Area Covered: {result.postcode.toUpperCase()}
                        </h4>
                        <p className="text-xs text-slate-700 mt-1">
                          Covered within our <strong>{matchedHub.name}</strong> ({matchedHub.parentRegion}) service area.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-emerald-200/80 text-xs">
                      <div className="bg-white p-3 rounded-lg border border-emerald-100">
                        <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                          Attendance Window
                        </span>
                        <span className="font-bold text-slate-900 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          {BUSINESS.responseTimeShort}
                        </span>
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-emerald-100">
                        <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                          Wasp Treatment
                        </span>
                        <span className="font-bold text-slate-900 tabular-nums">
                          From £{BUSINESS.pricing.waspNestFrom}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Link
                        to={getHubPath(matchedHub)}
                        className="w-full bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold py-2.5 px-4 rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <span>View {matchedHub.name} Local Guide</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => onNavigate('book')}
                        className="w-full bg-emerald-700 hover:bg-emerald-600 text-white font-bold py-2.5 px-4 rounded-lg text-xs transition-colors cursor-pointer"
                      >
                        Request Quote for {result.postcode.toUpperCase()}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-extrabold text-sm text-red-900">
                          Outside Standard Postcode List
                        </h4>
                        <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                          We could not match <strong>{result.postcode}</strong> automatically to our primary London &amp; Home Counties map. Call us to check whether a nearby technician is covering your border road.
                        </p>
                      </div>
                    </div>
                    <a
                      href={BUSINESS.phoneHref}
                      className="block text-center bg-red-600 hover:bg-red-500 text-white font-bold py-2.5 px-4 rounded-lg text-xs tabular-nums"
                    >
                      Call {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                )}
              </div>
            )}

            <div className="bg-amber-50 border border-amber-200/80 p-4 rounded-xl space-y-1.5">
              <span className="text-xs font-bold text-amber-900 block">Bee Identification Policy</span>
              <p className="text-xs text-slate-700 leading-relaxed">
                Honeybees and bumblebees are not legally protected in the UK, though they are essential pollinators that we never exterminate. If your insects turn out to be honeybees, we refer accessible swarms to a local BBKA swarm collector.
              </p>
            </div>
          </div>

          {/* Right Column: Coverage Map & Links */}
          <div className="lg:col-span-7 space-y-8">
            <LondonMap onSelectPostcode={runPostcodeLookup} />

            <div className="border-t border-slate-100 pt-6">
              <h3 className="text-lg font-bold text-slate-900 mb-2">London Boroughs Covered</h3>
              <p className="text-xs text-slate-500 mb-4">
                Select a borough to test its outcode or visit the regional London page below:
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-52 overflow-y-auto pr-1 border border-slate-200 p-3 rounded-xl bg-slate-50">
                {coreBoroughs.map((b) => (
                  <button
                    key={b.name}
                    type="button"
                    onClick={() => runPostcodeLookup(b.outcode)}
                    className="text-left text-xs bg-white hover:bg-amber-50 text-slate-700 hover:text-amber-900 px-3 py-2 rounded-lg border border-slate-200 transition-colors font-semibold truncate cursor-pointer flex items-center gap-1.5"
                    id={`btn-borough-${b.name.replace(/\s+/g, '-').toLowerCase()}`}
                  >
                    <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                    <span className="truncate">{b.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Outer London &amp; Home Counties Hubs</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {homeCountyHubs.map((hub) => (
                  <Link
                    key={hub.path}
                    to={hub.path}
                    className="text-xs font-semibold text-slate-700 hover:text-amber-700 bg-slate-50 hover:bg-amber-50/50 border border-slate-200 rounded-lg px-3 py-2.5 flex items-center justify-between transition-colors"
                  >
                    <span className="truncate">{hub.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
