/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Clock, MapPin, Navigation, ArrowRight } from 'lucide-react';
import { resolveOutcodeToHub, getHubPath } from '../data/locations';
import { BUSINESS } from '../data/business';

interface ZoneData {
  id: string;
  name: string;
  postcode: string;
  region: string;
  responseNote: string;
  coverageNote: string;
  description: string;
  path: string;
  cx: number;
  cy: number;
}

interface LondonMapProps {
  onSelectPostcode: (postcode: string) => void;
  activePostcode?: string;
}

export default function LondonMap({ onSelectPostcode }: LondonMapProps) {
  const [hoveredZone, setHoveredZone] = useState<ZoneData | null>(null);
  const [selectedZoneId, setSelectedZoneId] = useState<string | null>(null);

  const zones: ZoneData[] = [
    {
      id: 'central',
      name: 'Central London (EC & WC)',
      postcode: 'EC2A',
      region: 'City, Holborn, Bloomsbury & Strand',
      responseNote: 'Same-day, typically 2–4 hours',
      coverageNote: 'Masonry parapets & commercial roofs',
      description: 'City of London, Fleet Street, Holborn, Bloomsbury, and Soho commercial and residential properties.',
      path: 'M 270,180 L 330,180 L 350,210 L 330,240 L 270,240 L 250,210 Z',
      cx: 300,
      cy: 210,
    },
    {
      id: 'north',
      name: 'North & North West London (N & NW)',
      postcode: 'N1',
      region: 'Islington, Hampstead, Camden, Finchley & Enfield',
      responseNote: 'Same-day, typically 2–4 hours',
      coverageNote: 'Victorian roof eaves & garden lofts',
      description: 'Islington, Highgate, Crouch End, Finchley, Hampstead, Camden, and North London suburbs.',
      path: 'M 250,210 L 270,180 L 250,110 L 350,110 L 330,180 Z',
      cx: 300,
      cy: 145,
    },
    {
      id: 'east',
      name: 'East London & Essex Borders (E, IG & RM)',
      postcode: 'E1',
      region: 'Stratford, Hackney, Chingford, Ilford & Romford',
      responseNote: 'Same-day, typically 2–4 hours',
      coverageNote: 'Terraces, docks & timber sheds',
      description: 'Hackney, Walthamstow, Stratford, Chingford, Ilford, Wanstead, and Romford sectors.',
      path: 'M 330,180 L 410,140 L 440,210 L 400,260 L 330,240 L 350,210 Z',
      cx: 375,
      cy: 200,
    },
    {
      id: 'south',
      name: 'South London (SE & SW)',
      postcode: 'SW11',
      region: 'Battersea, Clapham, Greenwich, Dulwich & Croydon',
      responseNote: 'Same-day, typically 2–4 hours',
      coverageNote: 'Hanging tiles, air bricks & commons',
      description: 'Battersea, Clapham, Putney, Greenwich, Dulwich, Lewisham, Croydon, and Sutton.',
      path: 'M 270,240 L 330,240 L 400,260 L 350,310 L 250,310 L 200,260 Z',
      cx: 300,
      cy: 275,
    },
    {
      id: 'west',
      name: 'West London (W & TW)',
      postcode: 'W5',
      region: 'Ealing, Chiswick, Kensington, Richmond & Twickenham',
      responseNote: 'Same-day, typically 2–4 hours',
      coverageNote: 'Riverside properties & stucco bays',
      description: 'Notting Hill, Chiswick, Ealing, Hammersmith, Richmond, and Twickenham districts.',
      path: 'M 250,210 L 270,180 L 190,140 L 160,210 L 200,260 Z',
      cx: 215,
      cy: 200,
    },
    {
      id: 'herts',
      name: 'Hertfordshire Borders (WD, AL & EN)',
      postcode: 'WD17',
      region: 'Watford, Barnet, Enfield & St Albans',
      responseNote: 'Same-day or next-day slots',
      coverageNote: 'Detached lofts & rural outbuildings',
      description: 'Barnet, Enfield, Watford, Bushey, Radlett, and St Albans residential areas.',
      path: 'M 190,140 L 250,110 L 350,110 L 410,140 L 380,50 L 220,50 Z',
      cx: 300,
      cy: 80,
    },
    {
      id: 'essex',
      name: 'East M25 & Essex Border (IG & RM)',
      postcode: 'RM1',
      region: 'Ilford, Hornchurch, Upminster & Chigwell',
      responseNote: 'Same-day or next-day slots',
      coverageNote: 'Semi-detached eaves & garden trees',
      description: 'Gants Hill, Woodford, Barkingside, Romford, Hornchurch, and Upminster borders.',
      path: 'M 410,140 L 530,120 L 550,240 L 400,260 L 440,210 Z',
      cx: 470,
      cy: 180,
    },
    {
      id: 'kent',
      name: 'Kent Borders (BR, DA & TN)',
      postcode: 'BR1',
      region: 'Bromley, Beckenham, Dartford & Sevenoaks',
      responseNote: 'Same-day or next-day slots',
      coverageNote: 'Woodland-edge wasps & hornets',
      description: 'Bromley, Orpington, Beckenham, Bexleyheath, Dartford, and Sevenoaks.',
      path: 'M 400,260 L 550,240 L 500,340 L 350,310 Z',
      cx: 440,
      cy: 290,
    },
    {
      id: 'surrey',
      name: 'Surrey & South West M25 (KT, SM & GU)',
      postcode: 'KT1',
      region: 'Kingston, Wimbledon, Epsom, Sutton & Guildford',
      responseNote: 'Same-day or next-day slots',
      coverageNote: 'Commons, orchards & garden burrows',
      description: 'Wimbledon, Kingston, Surbiton, Epsom, Esher, Sutton, and Guildford.',
      path: 'M 200,260 L 250,310 L 350,310 L 300,370 L 140,350 Z',
      cx: 240,
      cy: 335,
    },
    {
      id: 'bucks',
      name: 'West M25 & Berkshire Borders (UB & SL)',
      postcode: 'SL1',
      region: 'Uxbridge, Hillingdon, Slough & Windsor',
      responseNote: 'Same-day or next-day slots',
      coverageNote: 'Suburban lofts & orchard edges',
      description: 'Uxbridge, Ruislip, Hayes, Slough, Windsor, and Maidenhead borders.',
      path: 'M 190,140 L 160,210 L 200,260 L 140,350 L 60,260 L 90,120 Z',
      cx: 120,
      cy: 230,
    },
  ];

  const handleZoneClick = (zone: ZoneData) => {
    setSelectedZoneId(zone.id);
    onSelectPostcode(zone.postcode);
  };

  const activeZone = hoveredZone || zones.find((z) => z.id === selectedZoneId) || zones[0];
  const matchedHub = resolveOutcodeToHub(activeZone.postcode);

  return (
    <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 p-5 sm:p-6 shadow-xl relative overflow-hidden" id="interactive-coverage-map">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-0.5">
            Coverage Map
          </span>
          <h4 className="text-lg font-bold text-white">London &amp; South East Service Rings</h4>
        </div>
        <div className="bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700 text-xs flex items-center gap-1.5">
          <Navigation className="w-3.5 h-3.5 text-amber-400" />
          <span className="font-medium text-slate-300">Select a sector to view local coverage</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 flex justify-center">
          <div className="relative w-full max-w-[460px]">
            <svg
              viewBox="0 0 600 400"
              className="w-full h-auto select-none overflow-visible"
              id="london-svg-layer"
              role="img"
              aria-label="Interactive coverage map of Greater London and surrounding Home Counties"
            >
              <defs>
                <pattern id="map-dots" width="16" height="16" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1" className="fill-slate-800" />
                </pattern>
              </defs>

              <rect width="600" height="400" fill="url(#map-dots)" rx="16" />

              <path
                d="M 40,240 C 130,240 160,200 240,200 C 310,200 340,250 440,210 C 500,190 550,200 580,200"
                fill="none"
                stroke="rgba(14, 165, 233, 0.28)"
                strokeWidth="9"
                strokeLinecap="round"
                className="pointer-events-none"
              />

              <rect
                x="45"
                y="35"
                width="510"
                height="330"
                rx="160"
                ry="120"
                fill="none"
                stroke="rgba(100, 116, 139, 0.2)"
                strokeWidth="1.5"
                strokeDasharray="4 6"
                className="pointer-events-none"
              />
              <text
                x="210"
                y="28"
                className="text-[9px] font-bold fill-slate-500 tracking-widest uppercase pointer-events-none"
              >
                M25 Orbital &amp; Border Corridor
              </text>

              {zones.map((zone) => {
                const isSelected = selectedZoneId === zone.id;
                const isHovered = hoveredZone?.id === zone.id;

                return (
                  <g key={zone.id}>
                    <path
                      d={zone.path}
                      onClick={() => handleZoneClick(zone)}
                      onMouseEnter={() => setHoveredZone(zone)}
                      onMouseLeave={() => setHoveredZone(null)}
                      className={`transition-colors duration-200 cursor-pointer stroke-slate-950 stroke-2 ${
                        isSelected
                          ? 'fill-amber-500 opacity-95'
                          : isHovered
                          ? 'fill-amber-500/60 opacity-90'
                          : 'fill-slate-800/75 hover:fill-slate-700/80 opacity-85'
                      }`}
                    />
                    <circle
                      cx={zone.cx}
                      cy={zone.cy}
                      r={isSelected || isHovered ? 4.5 : 3.5}
                      className={`pointer-events-none ${isSelected ? 'fill-slate-950' : 'fill-amber-400'}`}
                    />
                    <text
                      x={zone.cx}
                      y={zone.cy - 10}
                      textAnchor="middle"
                      className={`text-[9px] font-bold uppercase tracking-wider pointer-events-none ${
                        isSelected ? 'fill-white' : isHovered ? 'fill-amber-300' : 'fill-slate-300'
                      }`}
                    >
                      {zone.id === 'bucks' ? 'BERKS' : zone.id.toUpperCase()}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-950 border border-slate-800 p-5 rounded-xl space-y-4">
            <div className="border-b border-slate-800 pb-3">
              <span className="text-[11px] uppercase font-bold tracking-wider text-slate-400">
                Selected Sector
              </span>
              <h5 className="text-base font-extrabold text-white mt-1 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                {activeZone.name}
              </h5>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {activeZone.description}
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg">
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Typical Arrival
                </span>
                <span className="font-bold text-white flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  {activeZone.responseNote}
                </span>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg">
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Standard Rate
                </span>
                <span className="font-bold text-amber-400 tabular-nums">
                  From £{BUSINESS.pricing.waspNestFrom}
                </span>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={() => handleZoneClick(activeZone)}
                className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-2.5 px-4 rounded-lg text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Shield className="w-4 h-4" />
                Test Example Outcode: {activeZone.postcode}
              </button>
              <Link
                to={getHubPath(matchedHub)}
                className="w-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold py-2.5 px-4 rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Open {matchedHub.name} Guide</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
