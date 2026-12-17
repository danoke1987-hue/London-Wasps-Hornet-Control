/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { articlesData } from '../data/articles';
import { allLocationHubs, getHubPath } from '../data/locations';
import { waspLocationsCluster } from '../data/clusters';
import { BUSINESS } from '../data/business';
import {
  MapPin,
  ShieldCheck,
  BookOpen,
  ShieldAlert,
  PhoneCall,
  ChevronRight,
  ArrowUpRight,
  Bug,
} from 'lucide-react';

interface InternalLinkingHubProps {
  currentCategory?: 'location' | 'service' | 'article' | 'prevention' | 'emergency';
  currentId?: string;
  className?: string;
}

export default function InternalLinkingHub({ className = '' }: InternalLinkingHubProps) {
  const londonZones = allLocationHubs.filter((h) => h.routeType === 'zone');
  const outerTowns = allLocationHubs.filter((h) => h.routeType === 'location').slice(0, 12);

  const servicesList = [
    { title: 'Wasp Nest Removal', id: 'wasp-nest-removal', price: `From £${BUSINESS.pricing.waspNestFrom}` },
    { title: 'European Hornet Control', id: 'hornet-control', price: `From £${BUSINESS.pricing.hornetNestFrom}` },
    { title: 'Same-Day & Out-of-Hours Service', id: 'emergency-removal', price: `+£${BUSINESS.pricing.outOfHoursCallout} OOH` },
    { title: 'Residential Home & Loft Control', id: 'residential-control', price: `From £${BUSINESS.pricing.waspNestFrom}` },
    { title: 'Commercial Wasp Control', id: 'commercial-control', price: `From £${BUSINESS.pricing.commercialFrom}` },
  ];

  const speciesLinks = [
    { name: 'Common Wasp', path: '/pest/wasp', accent: 'text-amber-400' },
    { name: 'German Wasp', path: '/pest/german-wasp', accent: 'text-amber-400' },
    { name: 'European Hornet', path: '/pest/hornet', accent: 'text-red-400' },
    { name: 'Asian Hornet (Report)', path: '/pest/asian-hornet', accent: 'text-red-400' },
    { name: 'Honeybee (BBKA)', path: '/pest/honeybee', accent: 'text-emerald-400' },
    { name: 'Bumblebee', path: '/pest/bumblebee', accent: 'text-emerald-400' },
    { name: 'Tree Bumblebee', path: '/pest/tree-bumblebee', accent: 'text-emerald-400' },
  ];

  const blogArticles = articlesData.filter((a) => a.category === 'blog');
  const preventionGuides = articlesData.filter((a) => a.category === 'prevention');

  return (
    <section className={`py-16 bg-slate-950 text-white border-t border-slate-900 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-2">
            Site Directory &amp; Guides
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Regional Hubs, Nest Locations, Species &amp; Safety Guides
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
            Explore our 28 London &amp; South East area guides, 7 nest location pages, 7 species profiles, and sting first-aid advice.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* COLUMN 1: Locations */}
          <div className="lg:col-span-4 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm uppercase tracking-wider">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>London &amp; Town Hubs</span>
              </div>
              <span className="text-xs font-semibold text-slate-400 tabular-nums">28 Hubs</span>
            </div>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                London Postal Districts
              </span>
              <div className="grid grid-cols-2 gap-2">
                {londonZones.map((hub) => (
                  <Link
                    key={hub.slug}
                    to={getHubPath(hub)}
                    className="p-2 bg-slate-950 border border-slate-800 hover:border-amber-500/50 hover:text-amber-400 text-xs font-semibold text-slate-200 rounded-lg transition-colors text-center"
                  >
                    {hub.name.replace(' London', '')} ({hub.code})
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Greater London &amp; Home Counties
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {outerTowns.map((hub) => (
                  <Link
                    key={hub.slug}
                    to={getHubPath(hub)}
                    className="flex items-center justify-between p-2 rounded-lg bg-slate-950/60 border border-slate-800/80 hover:border-amber-500/50 text-xs font-semibold text-slate-200 hover:text-amber-400 transition-colors"
                  >
                    <span className="truncate">{hub.name}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* COLUMN 2: Services, Nest Locations & Species */}
          <div className="lg:col-span-4 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>Services &amp; Species</span>
              </div>
              <span className="text-xs font-semibold text-slate-400">Upfront Quotes</span>
            </div>

            <div className="space-y-2">
              {servicesList.map((srv) => (
                <Link
                  key={srv.id}
                  to={`/service/${srv.id}`}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500/50 transition-colors group"
                >
                  <span className="text-xs font-bold text-white group-hover:text-amber-400">
                    {srv.title}
                  </span>
                  <span className="text-[11px] font-bold text-amber-400 tabular-nums shrink-0 ml-2">
                    {srv.price}
                  </span>
                </Link>
              ))}
            </div>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Nest Location Guides
              </span>
              <div className="grid grid-cols-2 gap-1.5 text-xs font-semibold text-slate-200">
                {waspLocationsCluster.clusters.map((cluster) => (
                  <Link
                    key={cluster.slug}
                    to={`/nest-location/${cluster.slug}`}
                    className="p-2 bg-slate-950 border border-slate-800 hover:border-amber-500/40 rounded-lg flex items-center justify-between hover:text-amber-400 transition-colors"
                  >
                    <span className="truncate">{cluster.name.replace(' Wasps', '')}</span>
                    <ChevronRight className="w-3 h-3 text-slate-500 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                UK Species Profiles
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {speciesLinks.map((sp) => (
                  <Link
                    key={sp.path}
                    to={sp.path}
                    className="p-2 bg-slate-950 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-200 rounded-lg flex items-center justify-between"
                  >
                    <span className="truncate">{sp.name}</span>
                    <Bug className={`w-3.5 h-3.5 shrink-0 ${sp.accent}`} />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* COLUMN 3: Guides & First Aid */}
          <div className="lg:col-span-4 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm uppercase tracking-wider">
                <BookOpen className="w-4 h-4 text-amber-400" />
                <span>Guides &amp; First Aid</span>
              </div>
            </div>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Advice &amp; Biology Articles
              </span>
              <div className="space-y-2">
                {blogArticles.map((art) => (
                  <Link
                    key={art.id}
                    to={`/guides/${art.id}`}
                    className="block p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-amber-500/50 transition-colors group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-bold text-white group-hover:text-amber-400 leading-snug">
                        {art.title}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 shrink-0" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Prevention &amp; Identification
              </span>
              <div className="space-y-2">
                {preventionGuides.map((art) => (
                  <Link
                    key={art.id}
                    to={`/guides/${art.id}`}
                    className="block p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-500/50 transition-colors group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-bold text-white group-hover:text-emerald-400 leading-snug">
                        {art.title}
                      </span>
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Sting Medical Guidance
              </span>
              <Link
                to="/sting-first-aid"
                className="flex items-center justify-between p-3.5 rounded-xl bg-red-950/50 border border-red-800/70 hover:bg-red-900/50 text-white font-bold text-xs transition-colors"
              >
                <span className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" />
                  <span>Wasp &amp; Hornet Sting First Aid (999 Signs)</span>
                </span>
                <ChevronRight className="w-4 h-4 text-red-300 shrink-0" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500/10 p-3 rounded-xl border border-amber-500/20 text-amber-400 shrink-0">
              <PhoneCall className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Speak Directly With Our Team</h3>
              <p className="text-xs text-slate-300 mt-0.5">
                {BUSINESS.responseTimeHonest}
              </p>
            </div>
          </div>
          <a
            href={BUSINESS.phoneHref}
            className="bg-red-600 hover:bg-red-500 text-white font-bold py-3.5 px-6 rounded-xl text-sm shrink-0 flex items-center gap-2 transition-colors tabular-nums"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Call {BUSINESS.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
