import React from 'react';
import { MapPin, Phone, Mail, ArrowUpRight, ShieldAlert, Globe } from 'lucide-react';
import { navLinks, partners } from '../data/content';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 border-t border-gray-900">
      {/* Main Footer Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Organization Overview */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-crimson-600 to-crimson-800 flex items-center justify-center text-white font-black text-lg shadow-md">
                N
              </div>
              <div>
                <div className="font-extrabold text-white text-base">Nepal Tourism Board</div>
                <div className="text-[10px] text-crimson-400 font-bold uppercase tracking-wider">Naturally Nepal</div>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-gray-400">
              The national tourism organization of Nepal constituted as a public-private partnership to develop, promote, and market Nepal as a year-round destination.
            </p>
            <div className="pt-2 text-xs text-crimson-300 font-medium">
              Head Office: Bhrikutimandap, Kathmandu
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-bold text-white mb-4 text-xs uppercase tracking-wider border-b border-gray-800 pb-2">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs text-gray-400 hover:text-crimson-400 transition-colors flex items-center gap-1.5"
                  >
                    <ArrowUpRight className="w-3 h-3 text-crimson-500" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Portals & Resources */}
          <div>
            <h3 className="font-bold text-white mb-4 text-xs uppercase tracking-wider border-b border-gray-800 pb-2">
              Official Portals
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#planner" className="text-amber-300 font-semibold hover:text-amber-200 transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3 h-3" />
                  <span>Online TIMS Permit Portal</span>
                </a>
              </li>
              <li>
                <a href="https://immigration.gov.np" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors flex items-center gap-1.5">
                  <Globe className="w-3 h-3 text-gray-500" />
                  <span>Department of Immigration (e-Visa)</span>
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-white transition-colors flex items-center gap-1.5">
                  <ShieldAlert className="w-3 h-3 text-gray-500" />
                  <span>Tourist Police Safety Hotline</span>
                </a>
              </li>
              <li>
                <a href="#news" className="text-gray-400 hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowUpRight className="w-3 h-3 text-gray-500" />
                  <span>Weather & High Altitude Advisories</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Hotlines */}
          <div>
            <h3 className="font-bold text-white mb-4 text-xs uppercase tracking-wider border-b border-gray-800 pb-2">
              Direct Contact
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex gap-2.5 items-start">
                <MapPin className="w-4 h-4 text-crimson-500 shrink-0 mt-0.5" />
                <span>Bhrikutimandap, PO Box 11018, Kathmandu, Nepal</span>
              </div>
              <div className="flex gap-2.5 items-center">
                <Phone className="w-4 h-4 text-crimson-500 shrink-0" />
                <span>+977-1-4256909 / 4256961</span>
              </div>
              <div className="flex gap-2.5 items-center">
                <Mail className="w-4 h-4 text-crimson-500 shrink-0" />
                <span>info@nepaltourismboard.gov.np</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Official Institutional Partners Bar */}
      <div className="border-t border-gray-900 bg-black/40 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider text-center mb-3">
            Institutional Travel Partners & Industry Associations
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-gray-500 font-medium">
            {partners.map((p, i) => (
              <span key={i} className="hover:text-gray-300 transition-colors cursor-default">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Legal & Copyright Bar */}
      <div className="border-t border-gray-900 bg-gray-950 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <div>
            © {new Date().getFullYear()} Nepal Tourism Board. Government of Nepal. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#about" className="hover:text-gray-300 transition-colors">Terms of Use</a>
            <a href="#contact" className="hover:text-gray-300 transition-colors">Sitemap & Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
