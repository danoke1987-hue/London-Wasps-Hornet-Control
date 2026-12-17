/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { resolveOutcodeToHub, getHubPath } from '../data/locations';
import NotFoundPage from './NotFoundPage';

/**
 * Legacy postcode route handler (/:areaName/:postcode and /area/:areaName/:postcode).
 * On Vercel, permanent 301 redirects handle these before React loads; on client-side
 * navigation, only genuine UK-shaped outcodes redirect to their canonical Tier 1 hub,
 * while arbitrary unknown two-segment paths render a clean NotFoundPage.
 */
export default function PostcodeAreaPage() {
  const { postcode } = useParams<{ areaName?: string; postcode?: string }>();
  const cleanPc = (postcode || '').trim().toUpperCase();

  // Check if second segment resembles an outcode covering London or South East
  const looksLikeOutcode = /^(SW|SE|NW|EC|WC|N|E|W|BR|CR|DA|EN|HA|IG|KT|RM|SM|TN|TW|UB|WD|AL|GU|SL|RH|CM|SS|ME|CT|RG|HP|MK|OX|BN|PO|SO)\d{1,2}[A-Z]?$/i.test(
    cleanPc
  );

  if (!looksLikeOutcode) {
    return <NotFoundPage />;
  }

  const targetHub = resolveOutcodeToHub(cleanPc);
  return <Navigate to={getHubPath(targetHub)} replace />;
}
