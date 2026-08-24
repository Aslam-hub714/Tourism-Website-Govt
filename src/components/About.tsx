import React from 'react';
import { Compass, Heart, Award, Users, ShieldCheck, TreePine, Map } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: Compass,
      title: 'Our Mission',
      text: 'To establish Nepal as a top-of-mind travel destination while promoting sustainable tourism and preserving local heritage.',
    },
    {
      icon: Heart,
      title: 'Eco-Tourism Advocacy',
      text: 'Pioneering community-first conservation practices that safeguard Himalayan ecosystems and empower indigenous mountain villages.',
    },
    {
      icon: Award,
      title: 'Certified Excellence',
      text: 'Regulating and certifying trek operators, guides, and hospitality providers to guarantee authentic and safe journeys.',
    },
    {
      icon: Users,
      title: 'Inclusive Prosperity',
      text: 'Ensuring tourism economic dividends directly fund rural education, healthcare, and infrastructure across all 7 provinces.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Visual Showcase */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1585938389612-a552a28d6914?auto=format&fit=crop&w=1000&q=80"
                alt="Kathmandu Valley Temple Architecture"
                className="w-full h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
                  <Map className="w-4 h-4" />
                  <span>Federal Democratic Republic of Nepal</span>
                </div>
                <p className="text-sm text-gray-200">Preserving 2,500 years of living architecture, culture & harmony.</p>
              </div>
            </div>

            {/* Established Badge */}
            <div className="absolute -bottom-6 -right-4 sm:right-6 bg-crimson-600 text-white p-6 rounded-2xl shadow-xl border border-crimson-500">
              <div className="text-3xl sm:text-4xl font-extrabold">1998</div>
              <div className="text-xs text-crimson-100 font-medium mt-1">Established by<br />Act of Parliament</div>
            </div>

            {/* National Authority Badge */}
            <div className="absolute -top-6 -left-4 sm:left-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6 text-amber-700" />
              </div>
              <div>
                <div className="text-sm font-bold text-gray-900">Official Board</div>
                <div className="text-xs text-gray-500">Public-Private Partnership</div>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-crimson-50 text-crimson-800 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-crimson-200/60">
              <TreePine className="w-4 h-4 text-crimson-600" />
              <span>National Tourism Organization</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5 leading-tight">
              Uniting Nature, Adventure & Sacred Traditions
            </h2>

            <p className="text-gray-600 leading-relaxed mb-8">
              The Nepal Tourism Board (NTB) is the statutory body constituted under an Act of Parliament as a dynamic partnership between the Government of Nepal and the private travel trade sector. Our mandate is to position Nepal as a premier global destination while driving sustainable socio-economic development.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="p-4 rounded-xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:border-crimson-200 hover:shadow-md transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-crimson-100/70 flex items-center justify-center shrink-0 mb-3 group-hover:bg-crimson-600 transition-colors">
                    <feature.icon className="w-5 h-5 text-crimson-700 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {feature.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
