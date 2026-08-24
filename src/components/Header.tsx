import React, { useState, useEffect } from 'react';
import { Menu, X, Search, Globe, ChevronDown, Phone, Mail, ShieldAlert, Sparkles } from 'lucide-react';
import { navLinks } from '../data/content';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [language, setLanguage] = useState<'EN' | 'NE'>('EN');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-gradient-to-r from-crimson-950 via-crimson-900 to-crimson-950 text-white text-xs border-b border-crimson-800/50 hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-9">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 hover:text-crimson-200 transition-colors">
              <Globe className="w-3.5 h-3.5 text-crimson-300" />
              <button 
                onClick={() => setLanguage(l => l === 'EN' ? 'NE' : 'EN')} 
                className="font-medium hover:underline flex items-center gap-1"
              >
                <span>{language === 'EN' ? 'English' : 'नेपाली'}</span>
                <span className="text-[10px] bg-crimson-800 px-1 rounded text-crimson-200">{language}</span>
              </button>
            </div>
            <a href="tel:+97714256909" className="flex items-center gap-1.5 text-crimson-200 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5 text-crimson-400" />
              <span>Hotline: +977-1-4256909</span>
            </a>
            <a href="mailto:touristpolice@nepal.gov.np" className="hidden md:flex items-center gap-1.5 text-crimson-200 hover:text-white transition-colors">
              <Mail className="w-3.5 h-3.5 text-crimson-400" />
              <span>touristpolice@nepal.gov.np</span>
            </a>
          </div>

          <div className="flex items-center gap-4 text-crimson-200">
            <a href="#about" className="hover:text-white transition-colors flex items-center gap-1">
              <ShieldAlert className="w-3 h-3 text-amber-400" />
              <span>Tourist Police & Safety</span>
            </a>
            <span className="text-crimson-800">|</span>
            <a href="https://immigration.gov.np" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              e-Visa Portal
            </a>
            <span className="text-crimson-800">|</span>
            <a href="#planner" className="text-amber-300 font-semibold hover:text-amber-200 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>TIMS Permit Online</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-2.5 border-b border-gray-100'
            : 'bg-white/90 backdrop-blur-sm py-3.5 border-b border-gray-100/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3.5 group">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-crimson-600 via-crimson-700 to-crimson-900 flex items-center justify-center shadow-lg ring-2 ring-crimson-100 group-hover:scale-105 transition-transform">
              <svg viewBox="0 0 24 24" className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m8 3 4 8 5-5 5 15H2L8 3z" fill="rgba(255,255,255,0.2)" />
                <path d="M12 11l2 3 3-2 5 8H2l6-14 4 8z" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="font-extrabold text-gray-900 text-base sm:text-lg tracking-tight flex items-center gap-1.5">
                <span>Nepal Tourism Board</span>
                <span className="text-[10px] px-1.5 py-0.5 bg-crimson-50 text-crimson-700 font-bold rounded border border-crimson-200/60 hidden md:inline-block">
                  Govt. of Nepal
                </span>
              </div>
              <div className="text-[10px] sm:text-xs text-crimson-700 font-semibold tracking-wider uppercase">
                Naturally Nepal · Once Is Not Enough
              </div>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 text-sm font-medium text-gray-700 hover:text-crimson-700 hover:bg-crimson-50/80 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs & Search */}
          <div className="hidden lg:flex items-center gap-2.5">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-gray-600 hover:text-crimson-700 hover:bg-crimson-50 rounded-lg transition-colors"
              aria-label="Search site"
            >
              <Search className="w-5 h-5" />
            </button>
            <a
              href="#planner"
              className="px-4 py-2 bg-gradient-to-r from-crimson-600 to-crimson-700 text-white text-sm font-semibold rounded-lg hover:from-crimson-700 hover:to-crimson-800 transition-all shadow-sm hover:shadow-md flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>Plan Trip</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              aria-label="Toggle Navigation"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Search Bar Overlay */}
        {searchOpen && (
          <div className="border-t border-gray-100 bg-gray-50/95 p-4 transition-all">
            <div className="max-w-2xl mx-auto flex items-center gap-2">
              <Search className="w-5 h-5 text-gray-400 shrink-0" />
              <input
                type="text"
                placeholder="Search destinations, trekking permits, heritage sites, activities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white px-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-crimson-500"
                autoFocus
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="p-2 text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white shadow-xl animate-fade-in-down">
            <nav className="flex flex-col px-4 py-3 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3.5 py-2.5 text-sm font-medium text-gray-800 hover:text-crimson-700 hover:bg-crimson-50 rounded-lg transition-colors flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <ChevronDown className="w-4 h-4 text-gray-400 -rotate-90" />
                </a>
              ))}
              <div className="pt-2 border-t border-gray-100 mt-1 flex flex-col gap-2">
                <a
                  href="#planner"
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-2.5 bg-crimson-600 text-white text-sm font-semibold rounded-lg text-center shadow-sm flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Interactive Trip & Permit Planner</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
