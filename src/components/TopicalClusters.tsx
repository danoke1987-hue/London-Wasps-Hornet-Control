/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { waspLocationsCluster, LocationClusterItem } from '../data/clusters';
import { 
  Home, Building, Layers, Warehouse, Flame, Trees, 
  ShieldCheck, AlertTriangle, ChevronRight, CheckCircle2, 
  ArrowRight, PhoneCall, Sparkles, X, HelpCircle, Layers2 
} from 'lucide-react';

interface TopicalClustersProps {
  className?: string;
}

export default function TopicalClusters({ className = '' }: TopicalClustersProps) {
  const [selectedCluster, setSelectedCluster] = useState<LocationClusterItem | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Home': return <Home className="w-5 h-5 text-amber-500" />;
      case 'Building': return <Building className="w-5 h-5 text-amber-500" />;
      case 'Layers': return <Layers className="w-5 h-5 text-amber-500" />;
      case 'Warehouse': return <Warehouse className="w-5 h-5 text-amber-500" />;
      case 'Flame': return <Flame className="w-5 h-5 text-red-500" />;
      case 'Trees': return <Trees className="w-5 h-5 text-emerald-500" />;
      default: return <Home className="w-5 h-5 text-amber-500" />;
    }
  };

  return (
    <section className={`py-16 bg-slate-900 text-white border-y border-slate-800 ${className}`} id="topical-clusters">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider mb-3">
            <Layers2 className="w-4 h-4 text-amber-400" />
            Topical Location Clusters
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Wasp Nest Removal by Nest Location
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">
            Targeted eradication protocols engineered specifically for lofts, roof soffits, cavity walls, sheds, chimneys, and garden lawns.
          </p>
        </div>

        {/* Cluster Pillar Visual Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {waspLocationsCluster.clusters.map((cluster) => {
            const isCritical = cluster.riskLevel === 'Critical';
            return (
              <div
                key={cluster.id}
                className="bg-slate-950 border border-slate-800 hover:border-amber-500/50 rounded-2xl p-6 transition-all shadow-xl hover:shadow-2xl flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Top Badge & Icon */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl group-hover:scale-110 transition-transform">
                      {getIcon(cluster.iconName)}
                    </div>
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider ${
                      isCritical ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    }`}>
                      {cluster.riskLevel} Risk
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-white group-hover:text-amber-400 transition-colors">
                    {cluster.name}
                  </h3>
                  <p className="text-xs text-amber-400/90 font-bold mt-0.5">
                    {cluster.tagline}
                  </p>

                  <p className="text-xs text-slate-400 font-medium leading-relaxed mt-3 line-clamp-3">
                    {cluster.description}
                  </p>

                  {/* Bullet points summary */}
                  <div className="mt-4 pt-4 border-t border-slate-900 space-y-1.5">
                    {cluster.commonSigns.slice(0, 2).map((sign, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-[11px] text-slate-300 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{sign}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="mt-6 pt-4 border-t border-slate-900 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setSelectedCluster(cluster)}
                    className="text-xs font-bold text-slate-300 hover:text-amber-400 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>View Treatment Method</span>
                    <ChevronRight className="w-3.5 h-3.5 text-amber-400" />
                  </button>

                  <Link
                    to={`/service/${cluster.recommendedService}`}
                    className="bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-white font-extrabold text-[11px] px-3 py-1.5 rounded-lg border border-slate-800 transition-all flex items-center gap-1"
                  >
                    <span>Book £95</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Interlinking Hub Strip */}
        <div className="mt-12 bg-slate-950/80 border border-slate-800 rounded-2xl p-6 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500/10 p-3 rounded-xl border border-amber-500/20 text-amber-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-black text-white text-base">Every Location Covered with 100% Guaranteed Eradication</h4>
              <p className="text-xs text-slate-400 font-medium mt-0.5">
                Whether inside loft rafters, behind drywall, or high up on chimney pots — our BPCA certified technicians eradicate all nests guaranteed.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="tel:02088198627"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-3 px-5 rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all"
            >
              <PhoneCall className="w-4 h-4" />
              Call Dispatch: 020 8819 8627
            </a>
          </div>
        </div>

      </div>

      {/* Cluster Detail Modal */}
      {selectedCluster && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            
            {/* Modal Header */}
            <div className="p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                  {getIcon(selectedCluster.iconName)}
                </div>
                <div>
                  <h3 className="text-xl font-black text-white">{selectedCluster.name}</h3>
                  <p className="text-xs text-amber-400 font-bold">{selectedCluster.tagline}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedCluster(null)}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-6 text-slate-300 text-sm leading-relaxed">
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-amber-400 mb-2">Overview & Structure</h4>
                <p className="font-medium">{selectedCluster.description}</p>
              </div>

              <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2">
                <h4 className="text-xs font-black uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Specialized Extermination Protocol
                </h4>
                <p className="text-xs text-slate-300 font-semibold">{selectedCluster.treatmentMethod}</p>
              </div>

              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-amber-400 mb-2">Common Warning Signs</h4>
                <ul className="space-y-2">
                  {selectedCluster.commonSigns.map((sign, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 font-bold">
                      <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Related Links inside Cluster */}
              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to={`/service/${selectedCluster.recommendedService}`}
                  onClick={() => setSelectedCluster(null)}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all"
                >
                  Book Eradication Service (£95)
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="tel:02088198627"
                  className="text-xs font-bold text-slate-400 hover:text-amber-400 flex items-center gap-1"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
                  Speak to Technician
                </a>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
