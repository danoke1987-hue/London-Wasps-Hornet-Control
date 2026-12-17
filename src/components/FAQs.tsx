/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { faqs } from '../data/faqs';
import { BUSINESS } from '../data/business';
import { ChevronDown, ChevronUp, Search, X, HelpCircle, PhoneCall } from 'lucide-react';

export default function FAQs() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(12);

  const categories = [
    { label: 'All Questions', value: 'all' },
    { label: 'Treatment & Process', value: 'process' },
    { label: 'Safety, Pets & Health', value: 'safety' },
    { label: 'Rates & Guarantee', value: 'pricing' },
    { label: 'Wasp, Hornet & Bee ID', value: 'identification' },
    { label: 'Lifecycle & Behaviour', value: 'lifecycle' },
    { label: 'Prevention & Proofing', value: 'prevention' },
    { label: 'Commercial & Landlords', value: 'commercial' },
  ];

  const filteredFaqs = useMemo(() => {
    let result = faqs;

    if (activeCategory !== 'all') {
      result = result.filter((faq) => faq.category === activeCategory);
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (faq) =>
          faq.question.toLowerCase().includes(q) ||
          faq.answer.toLowerCase().includes(q)
      );
    }

    return result;
  }, [activeCategory, searchQuery]);

  useEffect(() => {
    setVisibleCount(12);
  }, [activeCategory, searchQuery]);

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: faqs.length };
    faqs.forEach((f) => {
      counts[f.category] = (counts[f.category] || 0) + 1;
    });
    return counts;
  }, []);

  const displayedFaqs = filteredFaqs.slice(0, visibleCount);
  const hasMore = visibleCount < filteredFaqs.length;

  return (
    <section id="faqs" className="py-20 bg-slate-50 border-b border-slate-200/70">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold text-amber-700 uppercase tracking-widest block mb-2">
            Wasp &amp; Hornet Knowledge Base
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Answers covering HSE/BPR professional insecticidal dust treatments, pet precautions, bees vs wasps, pricing, and our 48-hour follow-up guarantee.
          </p>
        </div>

        {/* Search Input */}
        <div className="max-w-2xl mx-auto mb-8 relative">
          <div className="relative flex items-center">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none" />
            <input
              type="text"
              aria-label="Search frequently asked questions"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions e.g. 'pets', 'wall cavity', 'cost', 'asian hornet'..."
              className="w-full pl-12 pr-10 py-3.5 bg-white border border-slate-300 rounded-2xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                aria-label="Clear FAQ search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          {searchQuery && (
            <p className="text-xs font-semibold text-slate-500 mt-2 text-right tabular-nums">
              Found {filteredFaqs.length} matching question{filteredFaqs.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const count = categoryCounts[cat.value] || 0;
            const isActive = activeCategory === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.value);
                  setOpenFaqId(null);
                }}
                className={`py-2 px-3.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer flex items-center gap-1.5 tabular-nums ${
                  isActive
                    ? 'bg-slate-900 border-slate-900 text-amber-400'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
                id={`tab-faq-${cat.value}`}
              >
                <span>{cat.label}</span>
                <span className="opacity-75">({count})</span>
              </button>
            );
          })}
        </div>

        {/* FAQ Items */}
        {displayedFaqs.length > 0 ? (
          <div className="space-y-3">
            {displayedFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id || searchQuery.trim().length > 2;
              return (
                <div
                  key={faq.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-slate-300 transition-colors"
                  id={`faq-item-${faq.id}`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 font-bold text-slate-900 hover:bg-slate-50/70 transition-colors cursor-pointer"
                    id={`btn-faq-toggle-${faq.id}`}
                  >
                    <span className="text-sm sm:text-base leading-snug text-slate-900">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-amber-600 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-3 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-8">
            <HelpCircle className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-900">No matching questions found</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              Try another keyword or call our team directly on {BUSINESS.phoneDisplay}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-4 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {hasMore && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 12)}
              className="inline-flex items-center gap-2 py-3 px-6 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer tabular-nums"
            >
              <span>Show More Questions ({filteredFaqs.length - visibleCount} remaining)</span>
              <ChevronDown className="w-4 h-4 text-amber-400" />
            </button>
          </div>
        )}

        <div className="mt-12 bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-amber-400 text-xs font-bold uppercase tracking-wider block mb-1">
              Need Specific Advice?
            </span>
            <h3 className="font-bold text-white text-base sm:text-lg">
              Unsure whether it is a wasp, European hornet, Asian hornet, or bee nest?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              Call us before approaching the nest and we can talk through identification, pet precautions, and a clear quote.
            </p>
          </div>
          <a
            href={BUSINESS.phoneHref}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3.5 px-6 rounded-xl text-xs sm:text-sm flex items-center gap-2 shrink-0 transition-colors tabular-nums"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Call {BUSINESS.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
