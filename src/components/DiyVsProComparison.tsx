/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { BUSINESS } from '../data/business';

interface ComparisonRow {
  factor: string;
  diy: string;
  professional: string;
}

const rows: ComparisonRow[] = [
  {
    factor: 'How the treatment works',
    diy: 'Consumer aerosol foams or puffs from hardware shops spray only the visible surface or shallow entrance; wasps deeper inside the comb often survive.',
    professional:
      'Targeted injection of HSE/BPR-authorised professional-use insecticidal dust (typically permethrin- or cypermethrin-based) directly into the nest entrance so returning workers carry it to the queen and brood.',
  },
  {
    factor: 'Hidden & cavity-wall nests',
    diy: 'Low success rate. Over-the-counter nozzles rarely push dust far enough behind brickwork, soffits, or loft insulation, and blocking the hole forces wasps indoors.',
    professional:
      'Dust is applied deep into the active flight path using precision puffer or compressor lances while leaving the entrance open so foragers dose the hidden colony within 24–48 hours.',
  },
  {
    factor: 'Height & roof access',
    diy: 'Requires climbing a ladder in street clothes — losing balance while wasps defend the nest causes falls as well as multiple stings.',
    professional:
      'Treated from ground level up to ~10 metres using extendable carbon-fibre lances and full protective bee/wasp suit with face veil.',
  },
  {
    factor: 'Sting & anaphylaxis risk',
    diy: 'High risk. Disturbed worker wasps release alarm pheromones and can sting repeatedly if defensive clothing has gaps.',
    professional:
      'Technician wears sealed multi-layer PPE and manages a safe exclusion perimeter for family members and pets during treatment.',
  },
  {
    factor: 'Upfront cost & repeat visits',
    diy: '£10–£30 per aerosol/powder tin, though multiple unsuccessful tins often push homeowners to book a technician afterwards.',
    professional: `Fixed pricing from £${BUSINESS.pricing.waspNestFrom} for a standard wasp nest (hornets from £${BUSINESS.pricing.hornetNestFrom}), backed by our 48-hour free follow-up guarantee.`,
  },
  {
    factor: 'When DIY can be reasonable',
    diy: 'An exposed, walnut-sized queen nest in April or May in a shed doorway at eye level, before worker numbers build up — treated carefully at dusk.',
    professional:
      'Any summer colony (June–October), loft, roof eave, air brick, chimney, ground nest near paths, or suspected hornet nest.',
  },
];

export default function DiyVsProComparison() {
  return (
    <section id="diy-vs-pro" className="py-20 bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-amber-700 uppercase tracking-widest block mb-2">
            Honest Decision Guide
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            DIY Wasp Spray vs Professional Treatment, Line by Line
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Shop-bought sprays work in a few narrow early-season situations, while established summer or cavity nests usually fail DIY treatment. Here is an objective comparison.
          </p>
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-2xl shadow-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-950 text-white text-xs uppercase tracking-wider">
                <th className="py-4 px-5 font-bold w-1/4">Comparison Factor</th>
                <th className="py-4 px-5 font-bold w-[37.5%] border-l border-slate-800">
                  <span className="inline-flex items-center gap-1.5 text-amber-300">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    DIY Shop Aerosol / Powder
                  </span>
                </th>
                <th className="py-4 px-5 font-bold w-[37.5%] border-l border-slate-800">
                  <span className="inline-flex items-center gap-1.5 text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    Professional Technician Visit
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {rows.map((row) => (
                <tr key={row.factor} className="bg-white even:bg-slate-50/70 align-top">
                  <th scope="row" className="py-4 px-5 font-bold text-slate-900">
                    {row.factor}
                  </th>
                  <td className="py-4 px-5 text-slate-600 leading-relaxed border-l border-slate-200">
                    {row.diy}
                  </td>
                  <td className="py-4 px-5 text-slate-800 font-medium leading-relaxed border-l border-slate-200">
                    {row.professional}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
