/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Clock, CheckCircle2, ChevronRight, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS } from '../data/business';

interface HeroProps {
  onCheckPostcode: (postcode: string) => void;
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onCheckPostcode, onNavigate }: HeroProps) {
  const { t } = useLanguage();
  const [postcode, setPostcode] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (postcode.trim()) {
      onCheckPostcode(postcode);
      onNavigate('coverage');
    }
  };

  const highlights = [
    t('hero.guarantee'),
    t('hero.certified'),
    t('hero.insurance'),
    t('stats.safetyVal'),
  ];

  return (
    <section id="hero" className="relative bg-slate-950 text-white pt-32 pb-16 sm:pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-amber-400">
              {t('hero.tag')}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
              {t('hero.title')}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {t('hero.subtitle')}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg mx-auto lg:mx-0 text-left">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start gap-2.5 text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href={BUSINESS.phoneHref}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-red-600 hover:bg-red-500 text-white font-bold px-7 py-4 rounded-xl text-base shadow-lg shadow-red-950/50 transition-colors tabular-nums"
                id="hero-call-now"
              >
                <Phone className="w-5 h-5" />
                {t('hero.btnCall')}
              </a>
              <button
                type="button"
                onClick={() => onNavigate('estimator')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold px-7 py-4 rounded-xl text-base transition-colors cursor-pointer"
                id="hero-get-quote"
              >
                {t('hero.btnBook')}
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="pt-4 border-t border-slate-900 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-slate-400 text-xs font-medium">
              <span>Wasp nests from £{BUSINESS.pricing.waspNestFrom}</span>
              <span aria-hidden="true">·</span>
              <span>Hornets from £{BUSINESS.pricing.hornetNestFrom}</span>
              <span aria-hidden="true">·</span>
              <Link to="/pest/asian-hornet" className="text-amber-400 hover:text-amber-300 underline">
                Asian Hornet ID &amp; Reporting
              </Link>
              <span aria-hidden="true">·</span>
              <Link to="/sting-first-aid" className="text-slate-300 hover:text-white underline">
                Sting First Aid
              </Link>
            </div>
          </div>

          {/* Hero Right Widget - Postcode Checker */}
          <div className="lg:col-span-5 w-full max-w-md mx-auto">
            <div className="bg-slate-900 border border-slate-800 p-6 sm:p-7 rounded-2xl shadow-2xl space-y-5">
              <div className="flex items-center gap-3">
                <div className="bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/20">
                  <Clock className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">{t('coverage.title')}</h2>
                  <p className="text-xs text-slate-400">London &amp; surrounding M25 towns</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4" id="hero-postcode-form">
                <div>
                  <label htmlFor="hero-postcode-input" className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    {t('coverage.placeholder')}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="hero-postcode-input"
                      placeholder="e.g. SW11 or BR1"
                      value={postcode}
                      onChange={(e) => setPostcode(e.target.value)}
                      className="w-full bg-slate-950 text-white border border-slate-700 focus:border-amber-500 rounded-xl pl-4 pr-24 py-3.5 text-sm font-bold tracking-wider placeholder:text-slate-500 uppercase outline-none"
                      required
                    />
                    <button
                      type="submit"
                      className="absolute right-2 top-2 bottom-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 rounded-lg text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      {t('coverage.btnCheck')}
                    </button>
                  </div>
                </div>

                <a
                  href={BUSINESS.phoneHref}
                  className="block text-center bg-slate-950 border border-red-600/80 hover:border-red-500 rounded-xl p-3.5 transition-colors group"
                >
                  <span className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-0.5">
                    Direct Telephone Desk
                  </span>
                  <span className="text-lg font-extrabold text-red-400 flex items-center justify-center gap-2 group-hover:text-red-300 tabular-nums">
                    <Phone className="w-4 h-4 shrink-0" />
                    {BUSINESS.phoneDisplay}
                  </span>
                </a>

                <div className="bg-slate-950/80 p-3.5 rounded-xl flex items-start gap-2.5 border border-slate-800/80">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-300 leading-relaxed">
                    <strong>Bee Policy:</strong> Although honeybees and bumblebees are not legally protected in the UK, we never exterminate bees and refer accessible honeybee swarms to local BBKA collectors.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
