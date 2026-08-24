import React from 'react';
import { Bell, ChevronRight, AlertCircle } from 'lucide-react';
import { notices } from '../data/content';

export default function NoticeBar() {
  return (
    <div className="bg-gradient-to-r from-crimson-50 via-amber-50 to-crimson-50 border-y border-crimson-100/80 shadow-inner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-3">
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-crimson-600 text-white rounded-md text-xs font-bold uppercase tracking-wider shadow-sm">
            <Bell className="w-3.5 h-3.5 animate-pulse" />
            <span>NTB Bulletin</span>
          </div>
        </div>

        <div className="flex-1 overflow-hidden relative">
          <div className="flex gap-10 animate-marquee whitespace-nowrap">
            {[...notices, ...notices].map((notice, index) => (
              <a
                key={index}
                href="#news"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-gray-800 hover:text-crimson-700 transition-colors"
              >
                <AlertCircle className="w-3.5 h-3.5 text-crimson-600 shrink-0" />
                <span>{notice}</span>
                <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
