/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Article } from '../data/articles';
import { BUSINESS } from '../data/business';
import { X, Clock, Calendar, User, ShieldCheck, Phone, CheckCircle2 } from 'lucide-react';

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
}

export default function ArticleModal({ article, onClose }: ArticleModalProps) {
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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm">
      <div
        className="bg-white border border-slate-200 rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b bg-slate-950 text-white border-slate-900 flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-xs text-slate-300">
              <span className="font-bold uppercase tracking-wider text-amber-400">{article.category}</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {article.readTime}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">{article.title}</h3>
            <div className="flex items-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-amber-400" />
                {article.author}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                {article.date}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
            aria-label="Close article"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
          <p className="bg-amber-50 border border-amber-200 p-4 rounded-xl text-amber-950 text-sm">
            {article.summary}
          </p>

          {article.keyTakeaways.length > 0 && (
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl space-y-2.5">
              <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Key Points
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                {article.keyTakeaways.map((point, idx) => (
                  <li key={idx}>• {point}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-4">
            {article.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="bg-slate-900 text-white p-5 rounded-2xl space-y-3 border border-slate-800">
            <h4 className="font-bold text-amber-400 text-sm">Related Pages</h4>
            <div className="flex flex-wrap gap-2">
              {article.relatedServices.map((serviceId) => (
                <Link
                  key={serviceId}
                  to={`/service/${serviceId}`}
                  onClick={onClose}
                  className="bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-amber-400 font-semibold text-xs px-3 py-1.5 rounded-lg border border-slate-700 inline-flex items-center gap-1"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span className="capitalize">{serviceId.replace(/-/g, ' ')}</span>
                </Link>
              ))}
              {article.relatedLocationPaths.map((p) => (
                <Link
                  key={p}
                  to={p}
                  onClick={onClose}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs px-3 py-1.5 rounded-lg border border-slate-700"
                >
                  {p}
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-bold text-red-950 text-sm">Need Same-Day Assistance?</h4>
              <p className="text-xs text-red-800 mt-0.5">{BUSINESS.responseTimeShort}</p>
            </div>
            <a
              href={BUSINESS.phoneHref}
              className="bg-red-600 hover:bg-red-500 text-white font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm inline-flex items-center gap-2 shrink-0 tabular-nums"
            >
              <Phone className="w-4 h-4" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
