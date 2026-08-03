/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { articlesData, Article } from '../data/articles';
import ArticleModal from './ArticleModal';
import { 
  MapPin, ShieldCheck, BookOpen, ShieldAlert, PhoneCall, 
  ChevronRight, ArrowUpRight, Flame, Sparkles, HelpCircle, Bug 
} from 'lucide-react';

interface InternalLinkingHubProps {
  currentCategory?: 'location' | 'service' | 'article' | 'prevention' | 'emergency';
  currentId?: string;
  className?: string;
}

export default function InternalLinkingHub({ currentCategory, currentId, className = '' }: InternalLinkingHubProps) {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  // Featured locations for quick interlinking
  const featuredLocations = [
    { name: 'Battersea (SW11)', slug: 'battersea', pc: 'sw11' },
    { name: 'Croydon (CR0)', slug: 'croydon', pc: 'cr0' },
    { name: 'Bromley (BR1)', slug: 'bromley', pc: 'br1' },
    { name: 'Richmond (TW9)', slug: 'richmond', pc: 'tw9' },
    { name: 'Kingston (KT1)', slug: 'kingston-upon-thames', pc: 'kt1' },
    { name: 'Barnet (EN5)', slug: 'barnet', pc: 'en5' },
    { name: 'Wimbledon (SW19)', slug: 'wimbledon', pc: 'sw19' },
    { name: 'Dartford (DA1)', slug: 'dartford', pc: 'da1' },
    { name: 'Watford (WD17)', slug: 'watford', pc: 'wd17' },
    { name: 'Epsom (KT17)', slug: 'epsom', pc: 'kt17' },
    { name: 'Ealing (W5)', slug: 'ealing', pc: 'w5' },
    { name: 'Greenwich (SE10)', slug: 'greenwich', pc: 'se10' },
  ];

  const regionalZones = [
    { label: 'SW London', code: 'sw' },
    { label: 'SE London', code: 'se' },
    { label: 'West London', code: 'w' },
    { label: 'East London', code: 'e' },
    { label: 'North London', code: 'n' },
    { label: 'Croydon & Surrey', code: 'cr' },
    { label: 'Kingston & Surrey', code: 'kt' },
    { label: 'Bromley & Kent', code: 'br' },
  ];

  const servicesList = [
    { title: 'Wasp Nest Removal & Eradication', id: 'wasp-nest-removal', price: '£95' },
    { title: 'European Hornet Control', id: 'hornet-control', price: '£160' },
    { title: '24/7 Out-of-Hours Emergency Removal', id: 'emergency-removal', price: '1-Hour SLA' },
    { title: 'Residential Home & Attic Control', id: 'residential-control', price: '£95' },
    { title: 'Commercial SLA Business Contracts', id: 'commercial-control', price: '£110' },
  ];

  const blogArticles = articlesData.filter(a => a.category === 'blog');
  const preventionGuides = articlesData.filter(a => a.category === 'prevention');
  const emergencyArticles = articlesData.filter(a => a.category === 'emergency');

  return (
    <>
      <section className={`py-16 bg-slate-950 text-white border-t border-slate-900 ${className}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Title */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 bg-slate-900 border border-amber-500/30 text-amber-500 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-4 h-4 text-amber-500" />
              Complete Site Authority & Directory Hub
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Pest Control Resources, Regional Hubs & Guides
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-400 font-semibold leading-relaxed">
              Explore our connected network of London local dispatch locations, specialist treatment channels, entomology blog articles, and emergency first-aid guides.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* COLUMN 1: Related Locations (4 cols) */}
            <div className="lg:col-span-4 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2 text-amber-400 font-black text-sm uppercase tracking-wider">
                  <MapPin className="w-4 h-4 text-amber-500" />
                  Related Locations & Hubs
                </div>
                <span className="text-[10px] font-bold text-slate-500 bg-slate-800 px-2 py-0.5 rounded">670+ Postcodes</span>
              </div>

              {/* Regional Outcodes */}
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block mb-2">
                  Regional London Sectors:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {regionalZones.map((z) => (
                    <Link
                      key={z.code}
                      to={`/zone/${z.code}`}
                      className="p-2 bg-slate-950 border border-slate-800 hover:border-amber-500/50 hover:text-amber-400 text-xs font-bold text-slate-300 rounded-lg transition-all text-center"
                    >
                      {z.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Popular Neighborhoods */}
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block mb-2">
                  Featured Neighborhood Dispatch Posts:
                </span>
                <div className="space-y-1.5">
                  {featuredLocations.map((loc) => (
                    <Link
                      key={loc.pc}
                      to={`/${loc.slug}/${loc.pc}`}
                      className="flex items-center justify-between p-2 rounded-lg bg-slate-950/50 border border-slate-800/80 hover:bg-slate-800 text-xs font-bold text-slate-300 hover:text-white transition-all group"
                    >
                      <span className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 group-hover:bg-amber-400"></span>
                        {loc.name}
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* COLUMN 2: Related Services & Species Guides (4 cols) */}
            <div className="lg:col-span-4 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2 text-amber-400 font-black text-sm uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4 text-amber-500" />
                  Related Services & Species
                </div>
                <span className="text-[10px] font-bold text-slate-500 bg-slate-800 px-2 py-0.5 rounded">BPCA Certified</span>
              </div>

              {/* Core Eradication Services */}
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block mb-2">
                  Specialist Treatment Channels:
                </span>
                <div className="space-y-2">
                  {servicesList.map((srv) => (
                    <Link
                      key={srv.id}
                      to={`/service/${srv.id}`}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500/50 hover:bg-slate-800 transition-all group"
                    >
                      <div>
                        <span className="text-xs font-black text-white group-hover:text-amber-400 block transition-colors">
                          {srv.title}
                        </span>
                        <span className="text-[10px] text-slate-400 font-bold">100% Eradication Guarantee</span>
                      </div>
                      <span className="text-[10px] font-extrabold bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-1 rounded shrink-0">
                        {srv.price}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Insect Species Guides */}
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block mb-2">
                  Insect Identification Guides:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <Link to="/pest/wasp" className="p-2.5 bg-slate-950 border border-slate-800 hover:border-slate-700 text-xs font-bold text-slate-300 rounded-lg flex items-center justify-between">
                    <span>Common Wasp</span>
                    <Bug className="w-3.5 h-3.5 text-amber-500" />
                  </Link>
                  <Link to="/pest/hornet" className="p-2.5 bg-slate-950 border border-slate-800 hover:border-slate-700 text-xs font-bold text-slate-300 rounded-lg flex items-center justify-between">
                    <span>European Hornet</span>
                    <Bug className="w-3.5 h-3.5 text-red-500" />
                  </Link>
                  <Link to="/pest/honeybee" className="p-2.5 bg-slate-950 border border-slate-800 hover:border-slate-700 text-xs font-bold text-slate-300 rounded-lg flex items-center justify-between">
                    <span>Honeybee</span>
                    <Bug className="w-3.5 h-3.5 text-emerald-500" />
                  </Link>
                  <Link to="/pest/bumblebee" className="p-2.5 bg-slate-950 border border-slate-800 hover:border-slate-700 text-xs font-bold text-slate-300 rounded-lg flex items-center justify-between">
                    <span>Bumblebee</span>
                    <Bug className="w-3.5 h-3.5 text-emerald-500" />
                  </Link>
                </div>
              </div>

              {/* Wasp Nest Location Sub-Clusters */}
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block mb-2">
                  Nest Location Clusters:
                </span>
                <div className="grid grid-cols-2 gap-1.5 text-[11px] font-bold text-slate-300">
                  <a href="#topical-clusters" className="p-2 bg-slate-950 border border-slate-800/80 hover:border-amber-500/40 rounded-lg flex items-center justify-between hover:text-amber-400 transition-all">
                    <span>Loft Wasps</span>
                    <ChevronRight className="w-3 h-3 text-slate-600" />
                  </a>
                  <a href="#topical-clusters" className="p-2 bg-slate-950 border border-slate-800/80 hover:border-amber-500/40 rounded-lg flex items-center justify-between hover:text-amber-400 transition-all">
                    <span>Shed Wasps</span>
                    <ChevronRight className="w-3 h-3 text-slate-600" />
                  </a>
                  <a href="#topical-clusters" className="p-2 bg-slate-950 border border-slate-800/80 hover:border-amber-500/40 rounded-lg flex items-center justify-between hover:text-amber-400 transition-all">
                    <span>Roof Wasps</span>
                    <ChevronRight className="w-3 h-3 text-slate-600" />
                  </a>
                  <a href="#topical-clusters" className="p-2 bg-slate-950 border border-slate-800/80 hover:border-amber-500/40 rounded-lg flex items-center justify-between hover:text-amber-400 transition-all">
                    <span>Wall Wasps</span>
                    <ChevronRight className="w-3 h-3 text-slate-600" />
                  </a>
                  <a href="#topical-clusters" className="p-2 bg-slate-950 border border-slate-800/80 hover:border-amber-500/40 rounded-lg flex items-center justify-between hover:text-amber-400 transition-all">
                    <span>Tree Wasps</span>
                    <ChevronRight className="w-3 h-3 text-slate-600" />
                  </a>
                  <a href="#topical-clusters" className="p-2 bg-slate-950 border border-slate-800/80 hover:border-amber-500/40 rounded-lg flex items-center justify-between hover:text-amber-400 transition-all">
                    <span>Garage Wasps</span>
                    <ChevronRight className="w-3 h-3 text-slate-600" />
                  </a>
                  <a href="#topical-clusters" className="p-2 bg-slate-950 border border-slate-800/80 hover:border-amber-500/40 rounded-lg flex items-center justify-between hover:text-amber-400 transition-all col-span-2">
                    <span>Chimney Wasps Protocol</span>
                    <ChevronRight className="w-3 h-3 text-slate-600" />
                  </a>
                </div>
              </div>
            </div>

            {/* COLUMN 3: Blog Articles, Prevention & Emergency Pages (4 cols) */}
            <div className="lg:col-span-4 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2 text-amber-400 font-black text-sm uppercase tracking-wider">
                  <BookOpen className="w-4 h-4 text-amber-500" />
                  Blog, Prevention & Emergency
                </div>
                <span className="text-[10px] font-bold text-slate-500 bg-slate-800 px-2 py-0.5 rounded">Expert Articles</span>
              </div>

              {/* Blog & Knowledge Articles */}
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block mb-2">
                  Pest Knowledge Blog:
                </span>
                <div className="space-y-2">
                  {blogArticles.map((art) => (
                    <button
                      key={art.id}
                      onClick={() => setSelectedArticle(art)}
                      className="w-full text-left p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500/50 hover:bg-slate-800 transition-all group cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-black text-white group-hover:text-amber-400 leading-snug line-clamp-2">
                          {art.title}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 shrink-0" />
                      </div>
                      <span className="text-[10px] text-slate-500 font-semibold mt-1 block">{art.readTime}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Prevention Guides */}
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block mb-2">
                  Prevention Guides:
                </span>
                <div className="space-y-2">
                  {preventionGuides.map((art) => (
                    <button
                      key={art.id}
                      onClick={() => setSelectedArticle(art)}
                      className="w-full text-left p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-500/50 hover:bg-slate-800 transition-all group cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-black text-white group-hover:text-emerald-400 leading-snug line-clamp-2">
                          {art.title}
                        </span>
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      </div>
                      <span className="text-[10px] text-emerald-400 font-semibold mt-1 block">Prevention Guide</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Emergency Pages & Guides */}
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block mb-2">
                  Emergency Action Pages:
                </span>
                <div className="space-y-2">
                  <Link
                    to="/service/emergency-removal"
                    className="flex items-center justify-between p-3 rounded-xl bg-red-950/40 border border-red-900/60 hover:bg-red-900/60 text-white font-extrabold text-xs transition-all"
                  >
                    <span className="flex items-center gap-2">
                      <Flame className="w-4 h-4 text-red-500" />
                      24/7 Out-Of-Hours Dispatch Page
                    </span>
                    <span className="bg-red-600 text-white text-[9px] font-black px-2 py-0.5 rounded uppercase">1-Hr SLA</span>
                  </Link>

                  {emergencyArticles.map((art) => (
                    <button
                      key={art.id}
                      onClick={() => setSelectedArticle(art)}
                      className="w-full text-left p-3 rounded-xl bg-red-950/20 border border-red-900/40 hover:bg-red-900/40 transition-all group cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-black text-red-200 group-hover:text-red-100 leading-snug">
                          {art.title}
                        </span>
                        <ShieldAlert className="w-3.5 h-3.5 text-red-400 shrink-0" />
                      </div>
                      <span className="text-[10px] text-red-400 font-bold mt-1 block">Medical First-Aid Guide</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Direct Phone Dispatch Footer Strip */}
          <div className="mt-12 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="bg-amber-500/10 p-3 rounded-xl border border-amber-500/20 text-amber-400">
                <PhoneCall className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-black text-white text-base">24/7 Central London Extermination Hotline</h4>
                <p className="text-xs text-slate-400 font-semibold mt-0.5">
                  Direct dispatch controllers standing by across all London postcode areas.
                </p>
              </div>
            </div>
            <a
              href="tel:02088198627"
              className="bg-red-600 hover:bg-red-500 text-white font-black py-3.5 px-6 rounded-xl text-xs sm:text-sm shadow-lg shadow-red-900/40 shrink-0 flex items-center gap-2 transition-all hover:scale-[1.02]"
            >
              <PhoneCall className="w-4 h-4" />
              Call 020 8819 8627
            </a>
          </div>

        </div>
      </section>

      {/* Article Reader Modal */}
      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </>
  );
}
