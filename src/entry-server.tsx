/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { StaticRouter } from 'react-router-dom';
import { prerenderToNodeStream } from 'react-dom/static';
import { AppRoutes } from './App';
import { SeoProvider, SeoCollector, renderHeadToHtml } from './components/SeoHead';

export async function render(url: string): Promise<{ html: string; headHtml: string }> {
  const collector: SeoCollector = {};

  const { prelude } = await prerenderToNodeStream(
    <StaticRouter location={url}>
      <SeoProvider collector={collector}>
        <AppRoutes />
      </SeoProvider>
    </StaticRouter>
  );

  let html = '';
  for await (const chunk of prelude) {
    html += typeof chunk === 'string' ? chunk : Buffer.from(chunk).toString('utf8');
  }

  const headHtml = collector.head ? renderHeadToHtml(collector.head) : '';
  return { html, headHtml };
}
