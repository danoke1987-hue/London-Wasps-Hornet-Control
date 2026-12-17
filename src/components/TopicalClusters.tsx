/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { waspLocationsCluster } from '../data/clusters';
import { BUSINESS } from '../data/business';
import {
  Home,
  Building,
  Layers,
  Warehouse,
  Flame,
  Trees,
  ShieldCheck,
  ChevronRight,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
} from 'lucide-react';

interface TopicalClustersProps {
  className?: string;
}

export default function TopicalClusters({ className = '' }: TopicalClustersProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Home':
        return <Home className="w-5 h-5 text-amber-400" />;
      case 'Building':
        return <Building className="w-5 h-5 text-amber-400" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-amber-400" />;
      case 'Warehouse':
        return <Warehouse className="w-5 h-5 text-amber-400" />;
      case 'Flame':
        return <Flame className="w-5 h-5 text-red-400" />;
      case 'Trees':
        return <Trees className="w-5 h-5 text-emerald-400" />;
      default:
        return <Home className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <section
      className={`py-16 bg-slate-900 text-white border-y border-slate-800 ${className}`}
      id="topical-clusters"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-2">
            Nest Location Guides
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {waspLocationsCluster.pillarTitle}
          </h2>
          <p className="mt-3 text-sm text-slate-300 leading-relaxed">
            {waspLocationsCluster.description}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {waspLocationsCluster.clusters.map((cluster, idx) => {
            const isCritical = cluster.riskLevel === 'Critical';
            const spanLast = idx === waspLocationsCluster.clusters.length - 1 && waspLocationsCluster.clusters.length % 3 === 1;

            return (
              <article
                key={cluster.id}
                className={`bg-slate-950 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-6 transition-colors flex flex-col justify-between group ${
                  spanLast ? 'lg:col-span-3' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl">
                      {getIcon(cluster.iconName)}
                    </div>
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border ${
                        isCritical
                          ? 'bg-red-500/10 text-red-400 border-red-500/30'
                          : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                      }`}
                    >
                      {cluster.riskLevel} Priority
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-white group-hover:text-amber-400 transition-colors">
                    <Link to={`/nest-location/${cluster.slug}`}>{cluster.name}</Link>
                  </h3>
                  <p className="text-xs text-amber-400/90 font-semibold mt-0.5">{cluster.tagline}</p>

                  <p className="text-xs text-slate-300 leading-relaxed mt-3">
                    {cluster.description}
                  </p>

                  <ul className="mt-4 pt-4 border-t border-slate-900 space-y-1.5">
                    {cluster.commonSigns.slice(0, 2).map((sign, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{sign}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-900 flex items-center justify-between gap-2">
                  <Link
                    to={`/nest-location/${cluster.slug}`}
                    className="text-xs font-bold text-slate-200 hover:text-amber-400 flex items-center gap-1 transition-colors"
                  >
                    <span>Treatment Guide</span>
                    <ChevronRight className="w-3.5 h-3.5 text-amber-400" />
                  </Link>

                  <Link
                    to={`/service/${cluster.recommendedService}`}
                    className="bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-bold text-xs px-3 py-1.5 rounded-lg border border-slate-800 transition-colors flex items-center gap-1 tabular-nums"
                  >
                    <span>From £{cluster.priceFrom}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500/10 p-3 rounded-xl border border-amber-500/20 text-amber-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">
                Backed by Our 48-Hour Follow-Up Guarantee
              </h3>
              <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                {BUSINESS.followUpGuarantee}
              </p>
            </div>
          </div>
          <a
            href={BUSINESS.phoneHref}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3 px-5 rounded-xl text-xs sm:text-sm flex items-center gap-2 transition-colors shrink-0 tabular-nums"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Call {BUSINESS.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
