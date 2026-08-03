/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Article } from '../data/articles';
import { 
  X, Clock, Calendar, User, ShieldCheck, ArrowRight, Phone, 
  Sparkles, BookOpen, AlertTriangle, FileText, CheckCircle2 
} from 'lucide-react';

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
  onNavigate?: (sectionId: string) => void;
}

export default function ArticleModal({ article, onClose, onNavigate }: ArticleModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (article) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  const isEmergency = article.category === 'emergency';
  const isPrevention = article.category === 'prevention';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-white border border-slate-200 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className={`p-6 border-b flex items-start justify-between gap-4 ${
          isEmergency ? 'bg-red-950 text-white border-red-900' :
          isPrevention ? 'bg-emerald-950 text-white border-emerald-900' :
          'bg-slate-950 text-white border-slate-900'
        }`}>
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider ${
                isEmergency ? 'bg-red-500 text-white' :
                isPrevention ? 'bg-emerald-500 text-slate-950 font-black' :
                'bg-amber-500 text-slate-950 font-black'
              }`}>
                {article.category === 'blog' ? 'Pest Guide Article' : article.category.toUpperCase()}
              </span>
              <span className="text-slate-400 text-xs font-semibold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {article.readTime}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
              {article.title}
            </h3>

            <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
              <span className="flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-amber-500" />
                {article.author}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-amber-500" />
                Updated: {article.date}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            title="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-700 font-medium leading-relaxed text-sm sm:text-base">
          
          {/* Summary Box */}
          <div className="bg-amber-50/70 border border-amber-200/80 p-4 sm:p-5 rounded-xl text-amber-950 font-semibold text-xs sm:text-sm">
            <p className="italic">"{article.summary}"</p>
          </div>

          {/* Key Takeaways */}
          {article.keyTakeaways && article.keyTakeaways.length > 0 && (
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl space-y-3">
              <h4 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Key Summary & Action Points
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 font-bold">
                {article.keyTakeaways.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500 mt-2 shrink-0"></span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Article Paragraphs */}
          <div className="space-y-4">
            {article.content.map((paragraph, index) => (
              <p key={index} className="text-slate-700 leading-relaxed font-semibold text-sm sm:text-base">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Internal Inter-links Hub Box */}
          <div className="bg-slate-900 text-white p-6 rounded-2xl space-y-4 border border-slate-800 mt-8">
            <div className="flex items-center justify-between">
              <h4 className="font-black text-amber-400 text-sm sm:text-base flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                Related Eradication Services & Locations
              </h4>
            </div>
            
            <p className="text-xs text-slate-300 font-medium">
              Need immediate expert treatment for your property? Explore our specialized services and coverage hubs:
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {article.relatedServices.map((serviceId) => (
                <Link
                  key={serviceId}
                  to={`/service/${serviceId}`}
                  onClick={onClose}
                  className="bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-amber-400 font-bold text-xs px-3 py-1.5 rounded-lg border border-slate-700 transition-colors flex items-center gap-1"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span className="capitalize">{serviceId.replace(/-/g, ' ')}</span>
                </Link>
              ))}

              <Link
                to="/zone/sw"
                onClick={onClose}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs px-3 py-1.5 rounded-lg border border-slate-700 transition-colors"
              >
                SW London Hub
              </Link>
              <Link
                to="/zone/cr"
                onClick={onClose}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs px-3 py-1.5 rounded-lg border border-slate-700 transition-colors"
              >
                Croydon & Surrey
              </Link>
              <Link
                to="/zone/br"
                onClick={onClose}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs px-3 py-1.5 rounded-lg border border-slate-700 transition-colors"
              >
                Bromley & Kent
              </Link>
            </div>
          </div>

          {/* Emergency Call Action */}
          <div className="bg-red-50 border border-red-200 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-black text-red-950 text-base">Have an Active Nest Emergency?</h4>
              <p className="text-xs text-red-700 font-semibold mt-1">
                Our central London dispatch team operates 24/7/365 with 1-hour arrival SLA guarantees.
              </p>
            </div>
            <a
              href="tel:02088198627"
              className="bg-red-600 hover:bg-red-500 text-white font-black px-5 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-md shrink-0 transition-all"
            >
              <Phone className="w-4 h-4" />
              Call 020 8819 8627
            </a>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500 font-bold">
            Wasp Nest Exterminators Knowledge Base
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition-all cursor-pointer"
          >
            Close Article
          </button>
        </div>

      </div>
    </div>
  );
}
