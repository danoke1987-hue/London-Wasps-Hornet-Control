/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import FloatingCallButton from './components/FloatingCallButton';
import CookieConsent, { ConsentState } from './components/CookieConsent';
import { LanguageProvider } from './context/LanguageContext';

// Pages
import Home from './pages/Home';
import ZonePage from './pages/ZonePage';
import ServicePage from './pages/ServicePage';
import PestPage from './pages/PestPage';
import NestLocationPage from './pages/NestLocationPage';
import FirstAidPage from './pages/FirstAidPage';
import GuidePage from './pages/GuidePage';
import LegalPage from './pages/LegalPage';
import PostcodeAreaPage from './pages/PostcodeAreaPage';
import NotFoundPage from './pages/NotFoundPage';

export function AppRoutes() {
  const [activeSection, setActiveSection] = useState('hero');
  const [prefilledPostcode, setPrefilledPostcode] = useState('');
  const [prefilledEstimates, setPrefilledEstimates] = useState<any>(undefined);
  const [consent, setConsent] = useState<ConsentState>('unset');

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    if (typeof window === 'undefined') return;
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarOffset = 104;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleCheckPostcode = (postcode: string) => {
    setPrefilledPostcode(postcode);
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-slate-50 font-sans antialiased text-slate-800 flex flex-col justify-between overflow-x-hidden">
        <ScrollToTop />
        {consent === 'accepted' && <Analytics />}

        <Navbar onNavigate={handleNavigate} activeSection={activeSection} />

        <main className="flex-grow overflow-x-hidden">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  onCheckPostcode={handleCheckPostcode}
                  prefilledPostcode={prefilledPostcode}
                  prefilledEstimates={prefilledEstimates}
                  setPrefilledEstimates={setPrefilledEstimates}
                />
              }
            />
            <Route path="/zone/:id" element={<ZonePage routeType="zone" />} />
            <Route path="/location/:slug" element={<ZonePage routeType="location" />} />
            <Route path="/service/:id" element={<ServicePage />} />
            <Route path="/pest/:id" element={<PestPage />} />
            <Route path="/nest-location/:slug" element={<NestLocationPage />} />
            <Route path="/sting-first-aid" element={<FirstAidPage />} />
            <Route path="/guides/:id" element={<GuidePage />} />
            <Route path="/privacy-policy" element={<LegalPage docType="privacy" />} />
            <Route path="/cookie-policy" element={<LegalPage docType="cookies" />} />
            <Route path="/terms" element={<LegalPage docType="terms" />} />
            <Route path="/area/:areaName/:postcode" element={<PostcodeAreaPage />} />
            <Route path="/:areaName/:postcode" element={<PostcodeAreaPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer onNavigate={handleNavigate} />
        <FloatingCallButton />
        <CookieConsent onConsentChange={setConsent} />
      </div>
    </LanguageProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
