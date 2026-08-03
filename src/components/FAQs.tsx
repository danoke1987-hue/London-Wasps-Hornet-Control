/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { faqs } from '../data/faqs';
import { ChevronDown, ChevronUp, Search, X, HelpCircle, PhoneCall, Sparkles, Filter } from 'lucide-react';

export default function FAQs() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(12);

  const categories = [
    { label: 'All Questions', value: 'all' },
    { label: 'Treatment & Process', value: 'process' },
    { label: 'Safety, Pets & Health', value: 'safety' },
    { label: 'Rates & Guarantees', value: 'pricing' },
    { label: 'Wasp, Hornet & Bee ID', value: 'identification' },
    { label: 'Lifecycle & Behavior', value: 'lifecycle' },
    { label: 'Prevention & Tips', value: 'prevention' },
    { label: 'Commercial & Landlords', value: 'commercial' }
  ];

  // Filter FAQs based on active category and search query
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

  // Reset pagination when category or search changes
  useEffect(() => {
    setVisibleCount(12);
  }, [activeCategory, searchQuery]);

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  // Get category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: faqs.length };
    faqs.forEach((f) => {
      counts[f.category] = (counts[f.category] || 0) + 1;
    });
    return counts;
  }, []);

  const displayedFaqs = filteredFaqs.slice(0, visibleCount);
  const hasMore = visibleCount < filteredFaqs.length;

  // Generate FAQPage JSON-LD schema for long-tail SEO
  useEffect(() => {
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'faq-jsonld-schema';
    script.innerHTML = JSON.stringify(schemaData);

    const existingScript = document.getElementById('faq-jsonld-schema');
    if (existingScript) {
      existingScript.remove();
    }
    document.head.appendChild(script);

    return () => {
      const s = document.getElementById('faq-jsonld-schema');
      if (s) s.remove();
    };
  }, []);

  return (
    <section id="faqs" className="py-20 bg-slate-50 border-b border-slate-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-700 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <HelpCircle className="w-4 h-4 text-amber-600" />
            100+ Expert Knowledge Base
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
            Everything you need to know about wasp nest removal, hornet control, eco-certified chemicals, pet safety parameters, pricing, and guaranteed eradication.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8 relative">
          <div className="relative flex items-center">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 100+ questions e.g. 'pets', 'wall cavity', 'cost', 'guarantee'..."
              className="w-full pl-12 pr-10 py-3.5 bg-white border border-slate-300 rounded-2xl text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 shadow-sm transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-all cursor-pointer"
                title="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          {searchQuery && (
            <p className="text-xs font-bold text-slate-500 mt-2 text-right">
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
                onClick={() => {
                  setActiveCategory(cat.value);
                  setOpenFaqId(null);
                }}
                className={`py-2 px-3.5 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-slate-900 border-slate-900 text-amber-500 font-extrabold shadow-sm'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-100/50'
                }`}
                id={`tab-faq-${cat.value}`}
              >
                <span>{cat.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isActive ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-100 text-slate-500'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* FAQ List */}
        {displayedFaqs.length > 0 ? (
          <div className="space-y-3.5">
            {displayedFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id || searchQuery.trim().length > 2;
              return (
                <div
                  key={faq.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-slate-300 transition-all shadow-2xs"
                  id={`faq-item-${faq.id}`}
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left px-6 py-4.5 flex items-center justify-between gap-4 font-bold text-slate-900 hover:bg-slate-50/60 transition-colors cursor-pointer"
                    id={`btn-faq-toggle-${faq.id}`}
                  >
                    <span className="text-sm sm:text-base leading-snug font-extrabold text-slate-900">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-amber-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium border-t border-slate-100 bg-slate-50/30 animate-fadeIn">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-8">
            <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h4 className="text-base font-extrabold text-slate-900">No matching questions found</h4>
            <p className="text-xs text-slate-500 font-medium mt-1 max-w-md mx-auto">
              We couldn't find an answer matching "{searchQuery}". Call our 24/7 central desk directly to speak with an extermination specialist.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-4 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Load More Button */}
        {hasMore && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setVisibleCount((prev) => prev + 12)}
              className="inline-flex items-center gap-2 py-3 px-6 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs rounded-xl shadow-md transition-all cursor-pointer hover:scale-[1.01]"
            >
              <span>Show More Questions ({filteredFaqs.length - visibleCount} remaining)</span>
              <ChevronDown className="w-4 h-4 text-amber-400" />
            </button>
          </div>
        )}

        {/* Contact Banner */}
        <div className="mt-14 bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <div className="inline-flex items-center gap-1.5 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              Direct Emergency Desk
            </div>
            <h4 className="font-black text-white text-base sm:text-lg">Have a unique situation or specific safety question?</h4>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium leading-relaxed max-w-xl">
              Our London controllers provide immediate advice on nest hazards, pet precautions, and same-day dispatch slots.
            </p>
          </div>
          <a
            href="tel:02088198627"
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-3.5 px-6 rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-amber-500/20 shrink-0 transition-all hover:scale-[1.02]"
          >
            <PhoneCall className="w-4 h-4" />
            Call Desk: 020 8819 8627
          </a>
        </div>

      </div>
    </section>
  );
}
