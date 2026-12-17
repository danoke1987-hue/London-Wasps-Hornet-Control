/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CostEstimate } from '../types';
import { BUSINESS } from '../data/business';
import { ShieldCheck, Calculator, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface CalculatorProps {
  onEstimateChange: (
    estimate: CostEstimate & {
      propertyType: 'residential' | 'commercial';
      nestCount: number;
      urgency: 'standard' | 'emergency';
      location: 'low' | 'high';
      pestType?: 'wasp' | 'hornet';
    }
  ) => void;
  onNavigate: (sectionId: string) => void;
}

export default function CostCalculator({ onEstimateChange, onNavigate }: CalculatorProps) {
  const { t } = useLanguage();
  const [propertyType, setPropertyType] = useState<'residential' | 'commercial'>('residential');
  const [pestType, setPestType] = useState<'wasp' | 'hornet'>('wasp');
  const [nestCount, setNestCount] = useState<number>(1);
  const [locationHeight, setLocationHeight] = useState<'low' | 'high'>('low');
  const [urgency, setUrgency] = useState<'standard' | 'emergency'>('standard');

  const [estimate, setEstimate] = useState<CostEstimate>({
    basePrice: BUSINESS.pricing.waspNestFrom,
    additionalNestCharge: 0,
    urgencySurcharge: 0,
    commercialSurcharge: 0,
    total: BUSINESS.pricing.waspNestFrom,
    isGuaranteed: true,
  });

  useEffect(() => {
    const base =
      pestType === 'wasp'
        ? propertyType === 'residential'
          ? BUSINESS.pricing.waspNestFrom
          : BUSINESS.pricing.commercialFrom
        : propertyType === 'residential'
        ? BUSINESS.pricing.hornetNestFrom
        : BUSINESS.pricing.commercialHornetFrom;

    const additionalCharge = (nestCount - 1) * BUSINESS.pricing.additionalNest;
    const heightSurcharge = locationHeight === 'high' ? BUSINESS.pricing.highReachAccess : 0;
    const urgencyCharge = urgency === 'emergency' ? BUSINESS.pricing.outOfHoursCallout : 0;
    const total = base + additionalCharge + heightSurcharge + urgencyCharge;

    const newEstimate: CostEstimate = {
      basePrice: base,
      additionalNestCharge: additionalCharge,
      urgencySurcharge: urgencyCharge + heightSurcharge,
      commercialSurcharge: propertyType === 'commercial' ? 15 : 0,
      total,
      isGuaranteed: true,
    };

    setEstimate(newEstimate);
    onEstimateChange({
      ...newEstimate,
      propertyType,
      nestCount,
      urgency,
      location: locationHeight,
      pestType,
    });
  }, [propertyType, pestType, nestCount, locationHeight, urgency]);

  return (
    <section id="estimator" className="py-20 bg-slate-900 text-white relative overflow-hidden border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-2">
            {t('nav.calculator')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t('calc.title')}
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            {t('calc.subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
          <div className="lg:col-span-7 bg-slate-950 border border-slate-800 p-6 sm:p-8 rounded-2xl space-y-7">
            {/* Property Type */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                {t('calc.propertyType')}
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPropertyType('residential')}
                  className={`py-3 px-4 rounded-xl font-bold text-sm border transition-colors cursor-pointer ${
                    propertyType === 'residential'
                      ? 'bg-amber-500 border-amber-500 text-slate-950'
                      : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-700'
                  }`}
                  id="calc-prop-residential"
                >
                  {t('calc.residential')}
                </button>
                <button
                  type="button"
                  onClick={() => setPropertyType('commercial')}
                  className={`py-3 px-4 rounded-xl font-bold text-sm border transition-colors cursor-pointer ${
                    propertyType === 'commercial'
                      ? 'bg-amber-500 border-amber-500 text-slate-950'
                      : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-700'
                  }`}
                  id="calc-prop-commercial"
                >
                  {t('calc.commercial')}
                </button>
              </div>
            </div>

            {/* Target Pest */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Target Insect
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPestType('wasp')}
                  className={`py-3 px-4 rounded-xl font-bold text-sm border transition-colors cursor-pointer tabular-nums ${
                    pestType === 'wasp'
                      ? 'bg-amber-500 border-amber-500 text-slate-950'
                      : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-700'
                  }`}
                  id="calc-pest-wasp"
                >
                  Wasp Nest (From £{propertyType === 'residential' ? BUSINESS.pricing.waspNestFrom : BUSINESS.pricing.commercialFrom})
                </button>
                <button
                  type="button"
                  onClick={() => setPestType('hornet')}
                  className={`py-3 px-4 rounded-xl font-bold text-sm border transition-colors cursor-pointer tabular-nums ${
                    pestType === 'hornet'
                      ? 'bg-amber-500 border-amber-500 text-slate-950'
                      : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-700'
                  }`}
                  id="calc-pest-hornet"
                >
                  European Hornet (From £{propertyType === 'residential' ? BUSINESS.pricing.hornetNestFrom : BUSINESS.pricing.commercialHornetFrom})
                </button>
              </div>
            </div>

            {/* Number of Nests */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  {t('calc.nestCount')}
                </span>
                <span className="text-xs text-amber-400 font-semibold tabular-nums">
                  {t('calc.nestCountDesc')}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2.5">
                {[1, 2, 3, 4].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setNestCount(num)}
                    className={`py-3 rounded-xl font-bold text-xs sm:text-sm border transition-colors cursor-pointer tabular-nums ${
                      nestCount === num
                        ? 'bg-slate-100 border-slate-100 text-slate-950'
                        : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-700'
                    }`}
                    id={`calc-nest-${num}`}
                  >
                    {num === 4 ? '4+ Nests' : `${num} ${num === 1 ? 'Nest' : 'Nests'}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Height */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                {t('calc.location')}
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setLocationHeight('low')}
                  className={`p-4 rounded-xl text-left border transition-colors cursor-pointer ${
                    locationHeight === 'low'
                      ? 'bg-slate-100 border-slate-100 text-slate-900'
                      : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-700'
                  }`}
                  id="calc-height-low"
                >
                  <span className="block font-bold text-sm">{t('calc.lowGround')}</span>
                  <span className={`block text-xs mt-1 ${locationHeight === 'low' ? 'text-slate-600' : 'text-slate-400'}`}>
                    Shed, garden, wall brick, loft with hatch access, or first-floor eaves.
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setLocationHeight('high')}
                  className={`p-4 rounded-xl text-left border transition-colors cursor-pointer ${
                    locationHeight === 'high'
                      ? 'bg-slate-100 border-slate-100 text-slate-900'
                      : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-700'
                  }`}
                  id="calc-height-high"
                >
                  <span className="block font-bold text-sm">{t('calc.highRoof')}</span>
                  <span className={`block text-xs mt-1 ${locationHeight === 'high' ? 'text-slate-600' : 'text-slate-400'}`}>
                    High third-storey eaves, chimney stacks, or specialist high-reach lances (+£{BUSINESS.pricing.highReachAccess}).
                  </span>
                </button>
              </div>
            </div>

            {/* Timing */}
            <div className="space-y-2.5">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                {t('calc.urgency')}
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setUrgency('standard')}
                  className={`p-4 rounded-xl text-left border transition-colors cursor-pointer ${
                    urgency === 'standard'
                      ? 'bg-slate-100 border-slate-100 text-slate-900'
                      : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-700'
                  }`}
                  id="calc-urgency-standard"
                >
                  <span className="block font-bold text-sm">{t('calc.standard')}</span>
                  <span className={`block text-xs mt-1 ${urgency === 'standard' ? 'text-slate-600' : 'text-slate-400'}`}>
                    Same-day or next-day daytime slot, typically 2–4 hours where a technician is nearby.
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setUrgency('emergency')}
                  className={`p-4 rounded-xl text-left border transition-colors cursor-pointer ${
                    urgency === 'emergency'
                      ? 'bg-slate-100 border-slate-100 text-slate-900'
                      : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-700'
                  }`}
                  id="calc-urgency-emergency"
                >
                  <span className="block font-bold text-sm text-red-500">{t('calc.emergency')}</span>
                  <span className={`block text-xs mt-1 ${urgency === 'emergency' ? 'text-slate-600' : 'text-slate-400'}`}>
                    Priority evening, weekend, or bank-holiday call-out (+£{BUSINESS.pricing.outOfHoursCallout}).
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Summary Card */}
          <div className="lg:col-span-5 bg-slate-950 border border-slate-800 p-6 sm:p-8 rounded-2xl flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-2 pb-4 border-b border-slate-800">
                <Calculator className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-sm uppercase tracking-wider text-white">Guide Estimate</h3>
              </div>

              <div className="space-y-3.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">
                    Base {propertyType === 'residential' ? 'Residential' : 'Commercial'}{' '}
                    {pestType === 'wasp' ? 'Wasp' : 'Hornet'} Treatment
                  </span>
                  <span className="text-white font-mono tabular-nums font-bold">
                    £{estimate.basePrice}.00
                  </span>
                </div>

                {nestCount > 1 && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">
                      Additional Nests ({nestCount - 1} × £{BUSINESS.pricing.additionalNest})
                    </span>
                    <span className="text-white font-mono tabular-nums font-bold">
                      +£{(nestCount - 1) * BUSINESS.pricing.additionalNest}.00
                    </span>
                  </div>
                )}

                {locationHeight === 'high' && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">High-Reach Roof / Chimney Access</span>
                    <span className="text-white font-mono tabular-nums font-bold">
                      +£{BUSINESS.pricing.highReachAccess}.00
                    </span>
                  </div>
                )}

                {urgency === 'emergency' && (
                  <div className="flex items-center justify-between">
                    <span className="text-red-400">Out-of-Hours Call-Out</span>
                    <span className="text-red-400 font-mono tabular-nums font-bold">
                      +£{BUSINESS.pricing.outOfHoursCallout}.00
                    </span>
                  </div>
                )}

                <div className="border-t border-dashed border-slate-800 my-3" />

                <div className="flex items-end justify-between">
                  <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                      {t('calc.estTotal')}
                    </span>
                    <span className="text-slate-400 text-xs mt-1 block">
                      VAT status: {BUSINESS.vatStatusNote}
                    </span>
                  </div>
                  <span className="text-3xl font-extrabold text-amber-400 font-mono tabular-nums leading-none">
                    £{estimate.total}.00
                  </span>
                </div>
              </div>

              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-1.5 text-xs">
                <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{t('calc.warrantyIncluded')}</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  {BUSINESS.followUpGuarantee}
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() => onNavigate('book')}
                className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold py-3.5 rounded-xl text-sm transition-colors cursor-pointer"
                id="btn-calc-proceed"
              >
                {t('calc.bookWithEst')}
              </button>
              <p className="text-xs text-slate-400 flex items-center justify-center gap-1.5 text-center">
                <Info className="w-3.5 h-3.5 shrink-0" />
                <span>Final price is always confirmed with you before any work starts.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
