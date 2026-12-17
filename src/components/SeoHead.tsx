/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useEffect } from 'react';
import { BUSINESS } from '../data/business';

export interface SeoHeadPayload {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  noindex?: boolean;
  schemaGraph?: Record<string, unknown>[];
}

export interface SeoCollector {
  head?: SeoHeadPayload;
}

const SeoContext = createContext<SeoCollector | null>(null);

export const SeoProvider: React.FC<{ collector?: SeoCollector; children: React.ReactNode }> = ({
  collector,
  children,
}) => {
  return <SeoContext.Provider value={collector || null}>{children}</SeoContext.Provider>;
};

export function buildCanonicalUrl(canonicalPath: string): string {
  if (!canonicalPath || canonicalPath === '/') {
    return `${BUSINESS.siteUrl}/`;
  }
  const clean = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  return `${BUSINESS.siteUrl}${clean.replace(/\/+$/, '')}`;
}

export function renderHeadToHtml(payload: SeoHeadPayload): string {
  const canonical = buildCanonicalUrl(payload.canonicalPath);
  const ogType = payload.ogType || 'website';
  const ogImage = payload.ogImage || BUSINESS.defaultOgImage;
  const robots = payload.noindex ? 'noindex, nofollow' : 'index, follow';

  const esc = (str: string) =>
    str
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  const lines = [
    `<title>${esc(payload.title)}</title>`,
    `<meta name="description" content="${esc(payload.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    payload.noindex ? '' : `<link rel="canonical" href="${esc(canonical)}" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:site_name" content="${esc(BUSINESS.name)}" />`,
    `<meta property="og:url" content="${esc(canonical)}" />`,
    `<meta property="og:title" content="${esc(payload.title)}" />`,
    `<meta property="og:description" content="${esc(payload.description)}" />`,
    `<meta property="og:image" content="${esc(ogImage)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(payload.title)}" />`,
    `<meta name="twitter:description" content="${esc(payload.description)}" />`,
    `<meta name="twitter:image" content="${esc(ogImage)}" />`,
  ].filter(Boolean);

  if (payload.schemaGraph && payload.schemaGraph.length > 0) {
    const schemaJson = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': payload.schemaGraph,
    }).replace(/</g, '\\u003c');
    lines.push(`<script type="application/ld+json" id="page-jsonld-graph">${schemaJson}</script>`);
  }

  return lines.join('\n    ');
}

function upsertMeta(attrName: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attrName}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function SeoHead(props: SeoHeadPayload) {
  const collector = useContext(SeoContext);

  // During SSR pass, store metadata synchronously in request collector
  if (collector) {
    collector.head = props;
  }

  // On client-side navigation, synchronize document <head>
  useEffect(() => {
    const canonical = buildCanonicalUrl(props.canonicalPath);
    const ogType = props.ogType || 'website';
    const ogImage = props.ogImage || BUSINESS.defaultOgImage;
    const robots = props.noindex ? 'noindex, nofollow' : 'index, follow';

    document.title = props.title;
    upsertMeta('name', 'description', props.description);
    upsertMeta('name', 'robots', robots);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', BUSINESS.name);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:title', props.title);
    upsertMeta('property', 'og:description', props.description);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', props.title);
    upsertMeta('name', 'twitter:description', props.description);
    upsertMeta('name', 'twitter:image', ogImage);

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (props.noindex) {
      if (canonicalEl) canonicalEl.remove();
    } else {
      if (!canonicalEl) {
        canonicalEl = document.createElement('link');
        canonicalEl.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalEl);
      }
      canonicalEl.setAttribute('href', canonical);
    }

    const existingGraph = document.getElementById('page-jsonld-graph');
    if (props.schemaGraph && props.schemaGraph.length > 0) {
      const script = existingGraph || document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.id = 'page-jsonld-graph';
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': props.schemaGraph,
      });
      if (!existingGraph) {
        document.head.appendChild(script);
      }
    } else if (existingGraph) {
      existingGraph.remove();
    }
  }, [
    props.title,
    props.description,
    props.canonicalPath,
    props.ogType,
    props.ogImage,
    props.noindex,
    props.schemaGraph,
  ]);

  return null;
}
