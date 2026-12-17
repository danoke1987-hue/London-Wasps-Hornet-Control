/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { BUSINESS } from '../src/data/business';
import { allLocationHubs, getHubPath } from '../src/data/locations';
import { pestsData } from '../src/data/pests';
import { waspLocationsCluster } from '../src/data/clusters';
import { articlesData } from '../src/data/articles';

const SERVICE_ROUTES = [
  '/service/wasp-nest-removal',
  '/service/hornet-control',
  '/service/emergency-removal',
  '/service/residential-control',
  '/service/commercial-control',
];

const LEGAL_ROUTES = ['/privacy-policy', '/cookie-policy', '/terms'];

export function getCanonicalRoutes(): string[] {
  const routes = [
    '/',
    ...allLocationHubs.map((hub) => getHubPath(hub)),
    ...SERVICE_ROUTES,
    ...pestsData.map((p) => `/pest/${p.id}`),
    ...waspLocationsCluster.clusters.map((c) => `/nest-location/${c.slug}`),
    '/sting-first-aid',
    ...articlesData.map((a) => `/guides/${a.id}`),
    ...LEGAL_ROUTES,
  ];
  return Array.from(new Set(routes));
}

function getRoutePriority(route: string): { priority: string; changefreq: string } {
  if (route === '/') return { priority: '1.0', changefreq: 'weekly' };
  if (route.startsWith('/zone/') || route.startsWith('/location/')) {
    return { priority: '0.9', changefreq: 'weekly' };
  }
  if (route.startsWith('/service/') || route.startsWith('/pest/') || route.startsWith('/nest-location/')) {
    return { priority: '0.85', changefreq: 'monthly' };
  }
  if (route === '/sting-first-aid' || route.startsWith('/guides/')) {
    return { priority: '0.75', changefreq: 'monthly' };
  }
  return { priority: '0.3', changefreq: 'yearly' };
}

export function buildSitemapXml(routes: string[]): string {
  const today = new Date().toISOString().slice(0, 10);
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  for (const route of routes) {
    const loc = route === '/' ? `${BUSINESS.siteUrl}/` : `${BUSINESS.siteUrl}${route}`;
    const { priority, changefreq } = getRoutePriority(route);
    xml += '  <url>\n';
    xml += `    <loc>${loc}</loc>\n`;
    xml += `    <lastmod>${today}</lastmod>\n`;
    xml += `    <changefreq>${changefreq}</changefreq>\n`;
    xml += `    <priority>${priority}</priority>\n`;
    xml += '  </url>\n';
  }
  xml += '</urlset>\n';
  return xml;
}

async function main() {
  const rootDir = process.cwd();
  const distDir = path.join(rootDir, 'dist');
  const ssrEntryPath = path.join(rootDir, 'dist-ssr', 'entry-server.js');
  const templatePath = path.join(distDir, 'index.html');

  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run `vite build` before prerendering.');
  }
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error('dist-ssr/entry-server.js not found. Run `vite build --ssr` before prerendering.');
  }

  const template = fs.readFileSync(templatePath, 'utf8');
  const { render } = (await import(pathToFileURL(ssrEntryPath).href)) as {
    render: (url: string) => Promise<{ html: string; headHtml: string }>;
  };

  const routes = getCanonicalRoutes();

  for (const route of routes) {
    const { html, headHtml } = await render(route);
    const fullDoc = template
      .replace('<!--app-head-->', headHtml)
      .replace('<!--app-html-->', html);

    if (route === '/') {
      fs.writeFileSync(path.join(distDir, 'index.html'), fullDoc, 'utf8');
    } else {
      const outDir = path.join(distDir, route.slice(1));
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, 'index.html'), fullDoc, 'utf8');
    }
  }

  // Prerender 404.html (intentionally excluded from sitemap.xml)
  const notFound = await render('/404-not-found');
  const notFoundDoc = template
    .replace('<!--app-head-->', notFound.headHtml)
    .replace('<!--app-html-->', notFound.html);
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundDoc, 'utf8');

  // Write canonical sitemap.xml to both dist/ and public/
  const sitemapXml = buildSitemapXml(routes);
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  const publicDir = path.join(rootDir, 'public');
  if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');

  console.log(`Prerendered ${routes.length} canonical routes + dist/404.html and generated sitemap.xml.`);
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
