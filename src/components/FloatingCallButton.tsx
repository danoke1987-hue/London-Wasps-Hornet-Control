/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS } from '../data/business';

export default function FloatingCallButton() {
  return (
    <div
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 px-3 py-2 flex items-center gap-2.5 shadow-2xl"
      id="floating-mobile-call-bar"
    >
      <a
        href={BUSINESS.phoneHref}
        id="floating-mobile-call-button"
        className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm tracking-wide transition-colors tabular-nums"
        aria-label={`Call ${BUSINESS.phoneDisplay} for wasp or hornet nest removal`}
      >
        <Phone className="w-4 h-4 shrink-0" />
        <span>Call {BUSINESS.phoneDisplay}</span>
      </a>
      <a
        href={BUSINESS.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        id="floating-mobile-whatsapp-button"
        className="flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm transition-colors shrink-0"
        aria-label="Send a photo or quote enquiry on WhatsApp"
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
