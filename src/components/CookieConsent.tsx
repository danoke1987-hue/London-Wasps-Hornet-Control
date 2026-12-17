/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, ShieldCheck, X } from 'lucide-react';

export const CONSENT_STORAGE_KEY = 'wne_cookie_consent_v1';

export type ConsentState = 'unset' | 'accepted' | 'rejected';

export function getStoredConsent(): ConsentState {
  if (typeof window === 'undefined') return 'unset';
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (val === 'accepted' || val === 'rejected') return val;
    return 'unset';
  } catch {
    return 'unset';
  }
}

export function trackConsentAwareEvent(eventName: string, detail?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  if (getStoredConsent() !== 'accepted') return;
  window.dispatchEvent(new CustomEvent('wne:conversion', { detail: { eventName, ...detail } }));
}

interface CookieConsentProps {
  onConsentChange: (state: ConsentState) => void;
}

export default function CookieConsent({ onConsentChange }: CookieConsentProps) {
  const [status, setStatus] = useState<ConsentState>('accepted'); // hidden until hydrated
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const stored = getStoredConsent();
    setStatus(stored);
    onConsentChange(stored);
    if (stored === 'unset') {
      setIsVisible(true);
    }

    const handleOpenSettings = () => {
      setIsVisible(true);
    };

    window.addEventListener('wne:open-cookie-settings', handleOpenSettings);
    return () => window.removeEventListener('wne:open-cookie-settings', handleOpenSettings);
  }, [onConsentChange]);

  const handleDecision = (decision: 'accepted' | 'rejected') => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, decision);
    } catch {
      // ignore storage errors in restricted browsing modes
    }
    setStatus(decision);
    setIsVisible(false);
    onConsentChange(decision);
  };

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Cookie preferences"
      className="fixed bottom-16 lg:bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-md z-50 bg-slate-950 border border-slate-700 text-slate-100 rounded-2xl p-5 shadow-2xl"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
          <Cookie className="w-4 h-4 shrink-0" />
          <span>Cookie & Analytics Preferences</span>
        </div>
        {status !== 'unset' && (
          <button
            type="button"
            onClick={() => setIsVisible(false)}
            aria-label="Close cookie preferences"
            className="text-slate-400 hover:text-white p-1 rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <p className="mt-2 text-xs text-slate-300 leading-relaxed">
        We only store essential site state by default. With your consent, we enable optional privacy-focused analytics to measure which postcode guides and booking pages help visitors most. No third-party ad tracking is loaded unless accepted. Read our{' '}
        <Link to="/cookie-policy" className="text-amber-400 underline hover:text-amber-300">
          Cookie Policy
        </Link>
        .
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => handleDecision('accepted')}
          className="flex-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          Accept Analytics
        </button>
        <button
          type="button"
          onClick={() => handleDecision('rejected')}
          className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
        >
          Essential Only
        </button>
      </div>
    </aside>
  );
}
