import React from 'react';
import { Mountain, Footprints, Waves, Trees, Camera, Sparkles, Clock, Gauge, ArrowUpRight } from 'lucide-react';
import { activities } from '../data/content';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Mountain,
  Footprints,
  Waves,
  Trees,
  Camera,
  Sparkles,
};

export default function Activities() {
  return (
    <section id="activities" className="py-20 bg-white relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-crimson-50 rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-amber-50 rounded-full blur-3xl opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-block px-3.5 py-1.5 bg-crimson-50 text-crimson-800 rounded-full text-xs font-bold uppercase tracking-wider mb-3 border border-crimson-200/60">
            Adventures & Experiences
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
            Things To Do in Nepal
          </h2>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            From high-altitude mountaineering expeditions to tranquil spiritual retreats, experience the legendary activities that draw travelers from around the globe.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {activities.map((act) => {
            const Icon = iconMap[act.icon] || Mountain;
            return (
              <div
                key={act.id}
                className="group p-6 sm:p-7 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl hover:border-crimson-200 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  {/* Icon & Category */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-crimson-500 to-crimson-700 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full group-hover:bg-crimson-50 group-hover:text-crimson-800 transition-colors">
                      {act.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-crimson-700 transition-colors">
                    {act.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
                    {act.description}
                  </p>
                </div>

                <div>
                  {/* Activity Details Pill */}
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 font-medium">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-crimson-600" />
                      {act.duration}
                    </span>
                    <span className="flex items-center gap-1.5 font-semibold text-gray-700">
                      <Gauge className="w-3.5 h-3.5 text-amber-600" />
                      {act.difficulty}
                    </span>
                  </div>

                  <a
                    href="#planner"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-crimson-700 group-hover:text-crimson-800"
                  >
                    <span>Plan this activity</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
