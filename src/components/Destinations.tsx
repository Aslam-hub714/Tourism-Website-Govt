import React, { useState } from 'react';
import { ArrowRight, MapPin, Calendar, Mountain, Check, X, ShieldAlert } from 'lucide-react';
import { destinations, Destination } from '../data/content';

export default function Destinations() {
  const [filter, setFilter] = useState<'All' | 'Mountains' | 'Culture' | 'Wildlife' | 'Spiritual'>('All');
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);

  const categories = ['All', 'Mountains', 'Culture', 'Wildlife', 'Spiritual'] as const;

  const filtered = filter === 'All' 
    ? destinations 
    : destinations.filter(d => d.category === filter || (filter === 'Mountains' && d.id === 'annapurna'));

  return (
    <section id="destinations" className="py-20 bg-gray-50/70 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-block px-3.5 py-1.5 bg-crimson-50 text-crimson-800 rounded-full text-xs font-bold uppercase tracking-wider mb-3 border border-crimson-200/60">
            Destinations & Regions
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
            Explore the Wonders of Nepal
          </h2>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            From the high Himalayan glaciers to ancient royal palace squares and subtropical tiger reserves, discover iconic destinations across Nepal.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-sm ${
                filter === cat
                  ? 'bg-crimson-600 text-white shadow-crimson-900/20'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200/80'
              }`}
            >
              {cat === 'All' ? 'All Destinations' : cat}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filtered.map((dest) => (
            <div
              key={dest.id}
              onClick={() => setSelectedDest(dest)}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer hover:-translate-y-1"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Tag Badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-crimson-800 rounded-full text-xs font-bold shadow-sm">
                    {dest.tag}
                  </span>
                </div>

                {/* Quick Info Overlay */}
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="flex items-center justify-between text-xs text-crimson-200 mb-1">
                    <span className="flex items-center gap-1 font-medium">
                      <Mountain className="w-3.5 h-3.5" />
                      {dest.elevation}
                    </span>
                    <span className="flex items-center gap-1 font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      {dest.bestSeason}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                    {dest.name}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <p className="text-xs sm:text-sm text-gray-600 line-clamp-3 leading-relaxed mb-4">
                  {dest.description}
                </p>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-crimson-700 text-xs font-bold group-hover:text-crimson-800">
                  <span>View Details & Highlights</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Destination Modal */}
      {selectedDest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in-up">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-gray-100 max-h-[90vh] flex flex-col">
            {/* Modal Header Image */}
            <div className="relative h-64 sm:h-72 shrink-0">
              <img
                src={selectedDest.image}
                alt={selectedDest.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <button
                onClick={() => setSelectedDest(null)}
                className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full transition-colors backdrop-blur-md"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="px-3 py-1 bg-crimson-600 text-white text-xs font-bold rounded-full uppercase tracking-wider mb-2 inline-block">
                  {selectedDest.tag}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {selectedDest.name}
                </h3>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-6">
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Overview</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {selectedDest.description}
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <div>
                  <span className="text-xs text-gray-500 font-medium block mb-1">Elevation Range</span>
                  <span className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                    <Mountain className="w-4 h-4 text-crimson-600" />
                    {selectedDest.elevation}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-gray-500 font-medium block mb-1">Best Travel Months</span>
                  <span className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-crimson-600" />
                    {selectedDest.bestSeason}
                  </span>
                </div>
              </div>

              {/* Highlights */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Key Highlights & Attractions</h4>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {selectedDest.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2.5 bg-crimson-50/50 rounded-xl text-xs font-semibold text-gray-800">
                      <div className="w-5 h-5 rounded-full bg-crimson-600 text-white flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer action */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <a
                  href="#planner"
                  onClick={() => setSelectedDest(null)}
                  className="w-full text-center py-3 bg-crimson-600 hover:bg-crimson-700 text-white text-sm font-bold rounded-xl shadow-md transition-all"
                >
                  Plan Route & Permit Requirements
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
