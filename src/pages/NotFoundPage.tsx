/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import { BUSINESS } from '../data/business';
import { AlertTriangle, ArrowLeft, Phone } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-[80vh] bg-slate-50 flex items-center justify-center px-4 pt-28 pb-16">
      <SeoHead
        title="Page Not Found (404) | Wasp Nest Exterminators"
        description="The requested page could not be found. Browse our 28 London & South East wasp control areas, species guides, or call 020 8819 8627."
        canonicalPath="/404"
        noindex={true}
      />

      <div className="bg-white border border-slate-200 rounded-2xl p-8 max-w-lg w-full text-center shadow-sm space-y-6">
        <div className="bg-amber-50 p-3.5 rounded-full w-14 h-14 mx-auto flex items-center justify-center text-amber-600 border border-amber-200">
          <AlertTriangle className="w-7 h-7" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
            HTTP 404
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Page Not Found</h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            That URL may have moved to one of our regional coverage guides or does not exist.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 text-xs font-bold">
          <Link to="/zone/sw" className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg hover:border-amber-500">
            SW London (SW)
          </Link>
          <Link to="/location/bromley" className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg hover:border-amber-500">
            Bromley (BR)
          </Link>
          <Link to="/service/wasp-nest-removal" className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg hover:border-amber-500">
            Wasp Removal
          </Link>
          <Link to="/pest/asian-hornet" className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg hover:border-amber-500">
            Asian Hornet ID
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold px-5 py-3 rounded-xl text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Homepage</span>
          </Link>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold px-5 py-3 rounded-xl text-sm tabular-nums"
          >
            <Phone className="w-4 h-4" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
