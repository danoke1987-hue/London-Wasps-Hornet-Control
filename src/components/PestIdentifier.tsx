/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { pestsData, ExtendedPestInfo } from '../data/pests';
import { BUSINESS } from '../data/business';
import { Bug, AlertTriangle, ShieldCheck, ExternalLink, Phone, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface PestIdentifierProps {
  onSelectPest: (pestId: 'wasp' | 'hornet' | 'unidentified') => void;
  onNavigate: (sectionId: string) => void;
}

export default function PestIdentifier({ onSelectPest, onNavigate }: PestIdentifierProps) {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState('wasp');

  const activePest = pestsData.find((p) => p.id === selectedId) || pestsData[0];

  const isTargetPest = activePest.id === 'wasp' || activePest.id === 'german-wasp' || activePest.id === 'hornet';
  const isAsianHornet = activePest.id === 'asian-hornet';

  const handleRequestQuote = (pest: ExtendedPestInfo) => {
    if (pest.id === 'hornet') {
      onSelectPest('hornet');
    } else if (pest.id === 'wasp' || pest.id === 'german-wasp') {
      onSelectPest('wasp');
    } else {
      onSelectPest('unidentified');
    }
    onNavigate('book');
  };

  const getDangerStyle = (danger: string) => {
    switch (danger) {
      case 'Critical':
        return 'bg-red-500/10 text-red-400 border-red-500/30';
      case 'High':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      default:
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
    }
  };

  return (
    <section id="pest-id" className="py-20 bg-slate-50 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-amber-700 uppercase tracking-widest block mb-2">
            {t('pest.title')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Wasp, Hornet, or Bee? Compare All 7 UK Species
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {t('pest.subtitle')}
          </p>
        </div>

        {/* 7 Species Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 max-w-4xl mx-auto">
          {pestsData.map((pest) => (
            <button
              key={pest.id}
              type="button"
              onClick={() => setSelectedId(pest.id)}
              className={`py-2.5 px-4 text-xs sm:text-sm font-bold rounded-xl border transition-colors cursor-pointer ${
                selectedId === pest.id
                  ? 'bg-slate-900 border-slate-900 text-amber-400 shadow-sm'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
              }`}
              id={`tab-pest-${pest.id}`}
            >
              {pest.name}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          {/* Summary Card */}
          <div className="lg:col-span-5 bg-slate-900 text-white p-7 sm:p-8 rounded-2xl flex flex-col justify-between border border-slate-800">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className={`px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-lg border ${getDangerStyle(activePest.dangerLevel)}`}>
                  Risk: {activePest.dangerLevel}
                </span>
                <Bug className="w-7 h-7 text-amber-400 shrink-0" />
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-white">{activePest.name}</h3>
                <p className="text-xs text-amber-400 font-mono italic mt-1">{activePest.scientificName}</p>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {activePest.description}
              </p>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1.5">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Key Visual Identification
                </span>
                <p className="text-xs text-slate-200 leading-relaxed">{activePest.appearance}</p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-800 flex items-center gap-3">
              {isTargetPest || isAsianHornet ? (
                <div className="bg-red-500/10 p-2 rounded-lg text-red-400 shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
              ) : (
                <div className="bg-emerald-500/10 p-2 rounded-lg text-emerald-400 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
              )}
              <div>
                <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Recommended Action</p>
                <p className="text-sm font-bold text-white mt-0.5">
                  {isAsianHornet
                    ? 'Do Not Disturb — Report to NNSS / APHA'
                    : isTargetPest
                    ? 'Targeted Dust Treatment Available'
                    : 'Do Not Exterminate — Leave or Refer to BBKA'}
                </p>
              </div>
            </div>
          </div>

          {/* Detail Card */}
          <div className="lg:col-span-7 bg-white border border-slate-200 p-7 sm:p-8 rounded-2xl flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  Behaviour &amp; Seasonality
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">{activePest.behavior}</p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  What You Should Do
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">{activePest.actionRequired}</p>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                  Treatment / Protocol
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">{activePest.treatmentType}</p>
              </div>

              {activePest.legalNote && (
                <p className="text-xs text-slate-600 bg-amber-50 border border-amber-200/70 rounded-xl p-3.5 leading-relaxed">
                  {activePest.legalNote}
                </p>
              )}
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {isAsianHornet && activePest.reportingUrl ? (
                <a
                  href={activePest.reportingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-5 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <span>{activePest.reportingLabel}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : isTargetPest ? (
                <>
                  <button
                    type="button"
                    onClick={() => handleRequestQuote(activePest)}
                    className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-5 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    id={`btn-diagnose-${activePest.id}`}
                  >
                    <span>Request Treatment Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={BUSINESS.phoneHref}
                    className="flex items-center justify-center gap-2 border border-red-600 hover:bg-red-50 text-red-700 font-bold py-3 px-5 rounded-xl text-sm transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{BUSINESS.phoneDisplay}</span>
                  </a>
                </>
              ) : activePest.reportingUrl ? (
                <a
                  href={activePest.reportingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-emerald-700 hover:bg-emerald-600 text-white font-bold py-3 px-5 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <span>{activePest.reportingLabel}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : null}

              <Link
                to={`/pest/${activePest.id}`}
                className="text-center border border-slate-300 hover:border-slate-400 text-slate-800 font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Full Species Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
