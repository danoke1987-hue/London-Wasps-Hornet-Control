/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { articlesData } from '../data/articles';
import { BUSINESS } from '../data/business';
import SeoHead from '../components/SeoHead';
import NotFoundPage from './NotFoundPage';
import InternalLinkingHub from '../components/InternalLinkingHub';
import { buildSchemaGraph } from '../utils/schema';
import { Calendar, Clock, User, ChevronRight, CheckCircle2, Phone, ArrowRight } from 'lucide-react';

export default function GuidePage() {
  const { id } = useParams<{ id: string }>();
  const article = articlesData.find((a) => a.id === id);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [id]);

  if (!article) {
    return <NotFoundPage />;
  }

  const canonicalPath = `/guides/${article.id}`;
  const pageTitle = `${article.title} | Wasp Nest Exterminators`;

  const schemaGraph = buildSchemaGraph({
    path: canonicalPath,
    title: pageTitle,
    description: article.summary,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Guides', path: canonicalPath },
      { name: article.title, path: canonicalPath },
    ],
  });

  return (
    <div className="min-h-screen bg-slate-50 font-sans antialiased text-slate-800 pt-24">
      <SeoHead
        title={pageTitle}
        description={article.summary}
        canonicalPath={canonicalPath}
        ogType="article"
        schemaGraph={schemaGraph}
      />

      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
          <li>
            <Link to="/" className="hover:text-amber-700">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3 h-3" />
          </li>
          <li className="text-slate-500 capitalize">{article.category} Guide</li>
          <li aria-hidden="true">
            <ChevronRight className="w-3 h-3" />
          </li>
          <li className="text-slate-900 font-bold truncate max-w-xs sm:max-w-md">{article.title}</li>
        </ol>
      </nav>

      <header className="bg-slate-950 text-white py-14 border-b border-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-wrap items-center gap-4 text-xs text-amber-400 font-bold uppercase tracking-wider">
            <span>{article.category} guide</span>
            <span className="text-slate-500">·</span>
            <span className="text-slate-300 flex items-center gap-1 normal-case">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            {article.title}
          </h1>
          <div className="flex flex-wrap items-center gap-5 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-amber-400" />
              {article.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              Updated {article.date}
            </span>
          </div>
        </div>
      </header>

      <article className="py-14 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <p className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-amber-950 text-base leading-relaxed font-medium">
            {article.summary}
          </p>

          {article.keyTakeaways.length > 0 && (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Key Takeaways</span>
              </h2>
              <ul className="space-y-2 text-sm text-slate-700">
                {article.keyTakeaways.map((point) => (
                  <li key={point}>• {point}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-5 text-base text-slate-700 leading-relaxed">
            {article.content.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>

          {/* Related Links */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 space-y-4">
            <h2 className="font-bold text-amber-400 text-sm uppercase tracking-wider">
              Related Treatments &amp; Location Guides
            </h2>
            <div className="flex flex-wrap gap-2">
              {article.relatedServices.map((srv) => (
                <Link
                  key={srv}
                  to={`/service/${srv}`}
                  className="bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-amber-400 text-xs font-bold px-3.5 py-2 rounded-lg inline-flex items-center gap-1 capitalize transition-colors"
                >
                  <span>{srv.replace(/-/g, ' ')}</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              ))}
              {article.relatedLocationPaths.map((locPath) => (
                <Link
                  key={locPath}
                  to={locPath}
                  className="bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold px-3.5 py-2 rounded-lg"
                >
                  {locPath.replace(/^\//, '').replace(/\//g, ' · ')}
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-extrabold text-slate-900 text-base">
                Need Help Identifying or Treating a Nest?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Standard wasp nest treatment from £{BUSINESS.pricing.waspNestFrom} · {BUSINESS.responseTimeShort}.
              </p>
            </div>
            <a
              href={BUSINESS.phoneHref}
              className="bg-red-600 hover:bg-red-500 text-white font-bold px-5 py-3 rounded-xl text-sm inline-flex items-center gap-2 shrink-0 tabular-nums"
            >
              <Phone className="w-4 h-4" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </article>

      <InternalLinkingHub currentCategory="article" currentId={article.id} />
    </div>
  );
}
