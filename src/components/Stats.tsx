import React from 'react';
import { stats } from '../data/content';

export default function Stats() {
  return (
    <section className="relative py-16 sm:py-20 overflow-hidden bg-crimson-950 text-white">
      {/* Background Image with Dark Crimson Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1920&q=80"
          alt="Himalayan Panorama"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-crimson-950 via-crimson-950/90 to-crimson-950" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {stats.map((s, index) => (
            <div key={index} className="text-center group">
              <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-amber-300 mb-2 tracking-tight group-hover:scale-105 transition-transform">
                {s.value}
              </div>
              <div className="text-sm sm:text-base font-bold text-white uppercase tracking-wider mb-1">
                {s.label}
              </div>
              <p className="text-xs text-crimson-200 max-w-xs mx-auto leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
