/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import fs from 'node:fs';
import path from 'node:path';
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

function generateSitemap() {
  const routes = Array.from(
    new Set([
      '/',
      ...allLocationHubs.map((h) => getHubPath(h)),
      ...SERVICE_ROUTES,
      ...pestsData.map((p) => `/pest/${p.id}`),
      ...waspLocationsCluster.clusters.map((c) => `/nest-location/${c.slug}`),
      '/sting-first-aid',
      ...articlesData.map((a) => `/guides/${a.id}`),
      ...LEGAL_ROUTES,
    ])
  );

  const today = new Date().toISOString().slice(0, 10);
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

  for (const route of routes) {
    const loc = route === '/' ? `${BUSINESS.siteUrl}/` : `${BUSINESS.siteUrl}${route}`;
    const priority =
      route === '/'
        ? '1.0'
        : route.startsWith('/zone/') || route.startsWith('/location/')
          ? '0.9'
          : route.startsWith('/service/') || route.startsWith('/pest/') || route.startsWith('/nest-location/')
            ? '0.85'
            : route.startsWith('/guides/') || route === '/sting-first-aid'
              ? '0.75'
              : '0.3';
    const changefreq = route === '/' || route.startsWith('/zone/') || route.startsWith('/location/') ? 'weekly' : 'monthly';

    xml += '  <url>\n';
    xml += `    <loc>${loc}</loc>\n`;
    xml += `    <lastmod>${today}</lastmod>\n`;
    xml += `    <changefreq>${changefreq}</changefreq>\n`;
    xml += `    <priority>${priority}</priority>\n`;
    xml += '  </url>\n';
  }

  xml += '</urlset>\n';

  const publicPath = path.join(process.cwd(), 'public', 'sitemap.xml');
  fs.writeFileSync(publicPath, xml, 'utf8');
  console.log(`Generated public/sitemap.xml with ${routes.length} canonical routes.`);
}

generateSitemap();
