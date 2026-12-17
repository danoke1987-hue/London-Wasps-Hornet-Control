/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { testimonials } from '../data/testimonials';
import { BUSINESS } from '../data/business';
import { Star, ShieldCheck, Quote, ExternalLink, CheckCircle2, Phone } from 'lucide-react';

export default function Reviews() {
  const [filterType, setFilterType] = useState<'All' | 'Residential' | 'Commercial'>('All');

  const hasVerifiedReviews = testimonials.length > 0 && Boolean(BUSINESS.verifiedReviewsProfileUrl);
  const filteredReviews =
    filterType === 'All'
      ? testimonials
      : testimonials.filter((item) => item.clientType === filterType);

  return (
    <section id="reviews" className="py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Service Commitments */}
        <div className="grid lg:grid-cols-12 gap-8 items-start mb-12 border-b border-slate-100 pb-10">
          <div className="lg:col-span-6 space-y-2 text-center lg:text-left">
            <span className="text-xs font-bold text-amber-700 uppercase tracking-widest block">
              Standards & Accountability
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Transparent Service & Verified Feedback
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              We publish only verifiable customer feedback linked to an independent review profile, alongside plain-English service commitments you can check before booking.
            </p>
          </div>

          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>48-Hour Follow-Up Guarantee</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {BUSINESS.followUpGuarantee}
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-1.5">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Written Price Before Attendance</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Standard wasp nest treatment starts from £{BUSINESS.pricing.waspNestFrom} and hornets from £{BUSINESS.pricing.hornetNestFrom}. Any height or out-of-hours fee is agreed upfront.
              </p>
            </div>
          </div>
        </div>

        {hasVerifiedReviews ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-2">
                {(['All', 'Residential', 'Commercial'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFilterType(type)}
                    className={`py-2 px-4 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      filterType === type
                        ? 'bg-slate-900 border-slate-900 text-amber-400'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {type} Clients
                  </button>
                ))}
              </div>
              <a
                href={BUSINESS.verifiedReviewsProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 hover:text-amber-800 underline"
              >
                Verify reviews on {BUSINESS.verifiedReviewsSourceName || 'external profile'}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredReviews.map((testimonial) => (
                <article
                  key={testimonial.id}
                  className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-600">
                        {testimonial.clientType} · {testimonial.date}
                      </span>
                      <div className="flex text-amber-500" aria-label={`${testimonial.rating} out of 5 stars`}>
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    </div>
                    <div className="relative">
                      <Quote className="w-5 h-5 text-slate-300 mb-2" />
                      <p className="text-sm text-slate-700 leading-relaxed">
                        &ldquo;{testimonial.comment}&rdquo;
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-slate-900">{testimonial.name}</p>
                      <p className="text-slate-500">{testimonial.location}</p>
                    </div>
                    <span className="text-slate-500 font-mono">{testimonial.pestType}</span>
                  </div>
                </article>
              ))}
            </div>
          </>
        ) : (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h3 className="text-lg font-extrabold text-slate-900">
                Independent Customer Reviews Being Linked
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                In line with UK consumer law (Digital Markets, Competition and Consumers Act 2024), we never display unverified star scores or anonymous quotes. We will publish direct links to our verified Google Business Profile reviews here as soon as our public review link is active: {BUSINESS.verifiedReviewsProfileUrl || '[[link to Google Business Profile / Trustpilot page, and 3–6 genuine reviews with permission]]'}.
              </p>
            </div>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm px-5 py-3 rounded-xl shrink-0 transition-colors"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              Speak With Us: {BUSINESS.phoneDisplay}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
