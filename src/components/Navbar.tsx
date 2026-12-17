/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Bug, Phone, Menu, X, ChevronDown } from 'lucide-react';
import { useLanguage, languages } from '../context/LanguageContext';
import { BUSINESS } from '../data/business';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const { currentLanguage, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const handleSectionLink = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    if (location.pathname === '/') {
      onNavigate(id);
    } else {
      navigate(`/?section=${id}`);
    }
  };

  const servicesLinks = [
    { label: 'Wasp Nest Removal (From £95)', path: '/service/wasp-nest-removal' },
    { label: 'European Hornet Control (From £160)', path: '/service/hornet-control' },
    { label: 'Same-Day & Out-of-Hours Service', path: '/service/emergency-removal' },
    { label: 'Residential Home & Loft Service', path: '/service/residential-control' },
    { label: 'Commercial Wasp Control', path: '/service/commercial-control' },
  ];

  const nestLocationLinks = [
    { label: 'Loft & Attic Wasps', path: '/nest-location/loft' },
    { label: 'Roof Eaves & Soffit Wasps', path: '/nest-location/roof-soffit' },
    { label: 'Wall Cavity & Air Brick Wasps', path: '/nest-location/wall-cavity' },
    { label: 'Shed & Garage Wasps', path: '/nest-location/shed' },
    { label: 'Garden & Ground Wasps', path: '/nest-location/garden-ground' },
    { label: 'Tree & Hedge Wasps', path: '/nest-location/tree' },
    { label: 'Chimney & Flue Wasps', path: '/nest-location/chimney' },
  ];

  const areasLinks = [
    { label: 'South West London (SW)', path: '/zone/sw' },
    { label: 'South East London (SE)', path: '/zone/se' },
    { label: 'West London (W)', path: '/zone/w' },
    { label: 'East London (E)', path: '/zone/e' },
    { label: 'North London (N)', path: '/zone/n' },
    { label: 'North West London (NW)', path: '/zone/nw' },
    { label: 'Bromley & Orpington', path: '/location/bromley' },
    { label: 'Croydon & Purley', path: '/location/croydon' },
    { label: 'Kingston & Surbiton', path: '/location/kingston' },
    { label: 'Richmond & Kew', path: '/location/richmond' },
  ];

  const pestsLinks = [
    { label: 'Common Wasp (Vespula vulgaris)', path: '/pest/wasp' },
    { label: 'German Wasp (Vespula germanica)', path: '/pest/german-wasp' },
    { label: 'European Hornet (Vespa crabro)', path: '/pest/hornet' },
    { label: 'Asian Hornet (Reportable ID)', path: '/pest/asian-hornet' },
    { label: 'Honeybee (BBKA Swarm Advice)', path: '/pest/honeybee' },
    { label: 'Bumblebee (Harmless Pollinator)', path: '/pest/bumblebee' },
    { label: 'Tree Bumblebee (Bird Box Bee)', path: '/pest/tree-bumblebee' },
  ];

  const isHome = location.pathname === '/';

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-200 ${
        isScrolled
          ? 'bg-slate-900/95 text-white shadow-xl backdrop-blur-md border-b border-slate-800'
          : 'bg-slate-900 text-white border-b border-slate-800'
      }`}
    >
      {/* Compact Top Utility Strip */}
      <div className="bg-amber-500 text-slate-950 px-4 py-1.5 text-center text-xs font-semibold flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <span className="font-bold">Same-Day Wasp &amp; Hornet Control Across London &amp; South East</span>
        <span className="hidden md:inline text-slate-800">·</span>
        <span className="hidden md:inline">Standard wasp treatment from £95</span>
        <span className="hidden md:inline text-slate-800">·</span>
        <a
          href={BUSINESS.phoneHref}
          className="underline font-bold hover:text-slate-900 inline-flex items-center gap-1 tabular-nums"
        >
          <Phone className="w-3 h-3" />
          {BUSINESS.phoneDisplay}
        </a>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Wordmark (single line, crisp, no pulse/subtitle) */}
          <Link
            to="/"
            onClick={() => {
              if (isHome) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center gap-2.5 shrink-0 focus:outline-none"
            id="nav-logo"
          >
            <div className="bg-amber-500 p-1.5 rounded-lg">
              <Bug className="w-5 h-5 text-slate-950" />
            </div>
            <span className="text-base sm:text-lg font-extrabold tracking-tight text-white whitespace-nowrap">
              Wasp Nest <span className="text-amber-400">Exterminators</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-5">
            {/* Services Dropdown */}
            <div className="relative py-2 group">
              <Link
                to="/service/wasp-nest-removal"
                className="text-sm font-semibold text-slate-200 hover:text-amber-400 transition-colors flex items-center gap-1 whitespace-nowrap"
              >
                {t('nav.services')} <ChevronDown className="w-3.5 h-3.5" />
              </Link>
              <div className="absolute top-full left-0 w-64 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-2 mt-0.5 hidden group-hover:block">
                {servicesLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="block text-xs font-semibold text-slate-200 hover:text-amber-400 hover:bg-slate-800/70 p-2.5 rounded-lg transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="border-t border-slate-800 my-1.5" />
                <span className="block px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  By Nest Location
                </span>
                {nestLocationLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="block text-xs font-medium text-slate-300 hover:text-amber-400 hover:bg-slate-800/70 px-2.5 py-1.5 rounded-lg transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Pest ID Dropdown */}
            <div className="relative py-2 group">
              <Link
                to="/pest/wasp"
                className="text-sm font-semibold text-slate-200 hover:text-amber-400 transition-colors flex items-center gap-1 whitespace-nowrap"
              >
                Species <ChevronDown className="w-3.5 h-3.5" />
              </Link>
              <div className="absolute top-full left-0 w-64 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-2 mt-0.5 hidden group-hover:block">
                {pestsLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="block text-xs font-semibold text-slate-200 hover:text-amber-400 hover:bg-slate-800/70 p-2.5 rounded-lg transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Coverage Areas Dropdown */}
            <div className="relative py-2 group">
              <Link
                to="/zone/sw"
                className="text-sm font-semibold text-slate-200 hover:text-amber-400 transition-colors flex items-center gap-1 whitespace-nowrap"
              >
                Areas <ChevronDown className="w-3.5 h-3.5" />
              </Link>
              <div className="absolute top-full left-0 w-60 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-2 mt-0.5 hidden group-hover:block max-h-80 overflow-y-auto">
                {areasLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="block text-xs font-semibold text-slate-200 hover:text-amber-400 hover:bg-slate-800/70 p-2.5 rounded-lg transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="border-t border-slate-800 my-1" />
                <a
                  href="/#coverage"
                  onClick={(e) => handleSectionLink(e, 'coverage')}
                  className="block text-xs font-bold text-amber-400 hover:text-white hover:bg-slate-800/70 p-2 rounded-lg transition-colors"
                >
                  Check Your Postcode
                </a>
              </div>
            </div>

            <Link
              to="/sting-first-aid"
              className="text-sm font-semibold text-slate-200 hover:text-amber-400 transition-colors py-2 whitespace-nowrap"
            >
              First Aid
            </Link>

            <a
              href="/#estimator"
              onClick={(e) => handleSectionLink(e, 'estimator')}
              className={`text-sm font-semibold hover:text-amber-400 transition-colors py-2 whitespace-nowrap ${
                isHome && activeSection === 'estimator' ? 'text-amber-400' : 'text-slate-200'
              }`}
            >
              Prices
            </a>

            <a
              href="/#faqs"
              onClick={(e) => handleSectionLink(e, 'faqs')}
              className={`text-sm font-semibold hover:text-amber-400 transition-colors py-2 whitespace-nowrap ${
                isHome && activeSection === 'faqs' ? 'text-amber-400' : 'text-slate-200'
              }`}
            >
              {t('nav.faqs')}
            </a>

            {/* Language Selector */}
            <div className="relative py-2 group">
              <button
                type="button"
                aria-label="Select display language"
                className="text-xs font-semibold text-slate-300 hover:text-amber-400 transition-colors cursor-pointer flex items-center gap-1 uppercase py-1"
              >
                <span>{languages.find((l) => l.code === currentLanguage)?.flag}</span>
                <span>{currentLanguage}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              <div className="absolute top-full right-0 w-44 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-1.5 mt-0.5 hidden group-hover:block max-h-72 overflow-y-auto z-50">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setLanguage(lang.code)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-2 hover:bg-slate-800 hover:text-amber-400 cursor-pointer ${
                      currentLanguage === lang.code ? 'text-amber-400 bg-slate-800/80' : 'text-slate-300'
                    }`}
                  >
                    <span>{lang.flag}</span>
                    <span className="truncate">{lang.nativeName}</span>
                  </button>
                ))}
              </div>
            </div>
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a
              href={BUSINESS.phoneHref}
              className="flex items-center gap-1.5 bg-red-600 hover:bg-red-500 text-white px-3.5 py-2 rounded-lg text-xs font-bold transition-colors tabular-nums whitespace-nowrap"
              id="navbar-emergency-call"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
            <a
              href="/#book"
              onClick={(e) => handleSectionLink(e, 'book')}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-3.5 py-2 rounded-lg text-xs transition-colors whitespace-nowrap"
              id="navbar-book-online"
            >
              Get Quote
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              className="text-slate-200 hover:text-white p-2 rounded-md focus:outline-none cursor-pointer"
              id="mobile-menu-toggle"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div
          className="lg:hidden bg-slate-900 border-b border-slate-800 max-h-[calc(100vh-96px)] overflow-y-auto"
          id="mobile-menu-drawer"
        >
          <div className="px-4 pt-3 pb-8 space-y-2">
            <div className="text-xs uppercase tracking-wider font-bold text-slate-400 pt-2 pb-1 border-b border-slate-800">
              Services
            </div>
            {servicesLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-slate-800 hover:text-amber-400"
              >
                {link.label}
              </Link>
            ))}

            <div className="text-xs uppercase tracking-wider font-bold text-slate-400 pt-3 pb-1 border-b border-slate-800">
              Nest Locations
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {nestLocationLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="px-3 py-2 rounded-lg text-xs font-semibold text-slate-300 bg-slate-950/60 hover:text-amber-400"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="text-xs uppercase tracking-wider font-bold text-slate-400 pt-3 pb-1 border-b border-slate-800">
              Species &amp; First Aid
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {pestsLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="px-3 py-2 rounded-lg text-xs font-semibold text-slate-300 bg-slate-950/60 hover:text-amber-400"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/sting-first-aid"
                className="px-3 py-2 rounded-lg text-xs font-semibold text-red-300 bg-red-950/40 hover:text-white"
              >
                Sting First Aid
              </Link>
            </div>

            <div className="text-xs uppercase tracking-wider font-bold text-slate-400 pt-3 pb-1 border-b border-slate-800">
              Coverage Hubs
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {areasLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="px-3 py-2 rounded-lg text-xs font-semibold text-slate-300 bg-slate-950/60 hover:text-amber-400"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-800">
              <a
                href="/#estimator"
                onClick={(e) => handleSectionLink(e, 'estimator')}
                className="text-center py-2.5 rounded-lg text-xs font-bold bg-slate-800 text-slate-100"
              >
                Price Calculator
              </a>
              <a
                href="/#faqs"
                onClick={(e) => handleSectionLink(e, 'faqs')}
                className="text-center py-2.5 rounded-lg text-xs font-bold bg-slate-800 text-slate-100"
              >
                FAQs
              </a>
            </div>

            <div className="pt-3 border-t border-slate-800">
              <span className="block text-xs uppercase tracking-wider font-bold text-slate-400 mb-2">
                Display Language
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => {
                      setLanguage(lang.code);
                      setIsOpen(false);
                    }}
                    className={`py-1.5 px-2 rounded-lg border text-center text-xs font-bold cursor-pointer ${
                      currentLanguage === lang.code
                        ? 'bg-amber-500 border-amber-500 text-slate-950'
                        : 'bg-slate-950 border-slate-800 text-slate-300'
                    }`}
                  >
                    {lang.flag} {lang.code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 space-y-2.5">
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white w-full py-3 rounded-xl text-sm font-bold tabular-nums"
              >
                <Phone className="w-4 h-4" />
                Call {BUSINESS.phoneDisplay}
              </a>
              <a
                href="/#book"
                onClick={(e) => handleSectionLink(e, 'book')}
                className="block text-center w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3 rounded-xl text-sm"
              >
                Request Treatment Quote
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
