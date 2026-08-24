import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Compass, ArrowRight, Sparkles } from 'lucide-react';
import { heroSlides } from '../data/content';

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index: number) => {
    setCurrent((index + heroSlides.length) % heroSlides.length);
  };

  return (
    <section id="home" className="relative h-[85vh] min-h-[580px] max-h-[850px] overflow-hidden bg-gray-950">
      {/* Background Slides */}
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          } transform transition-transform duration-10000`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center"
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-black/60" />
        </div>
      ))}

      {/* Floating Location Badge */}
      <div className="absolute top-8 right-8 z-20 hidden md:flex items-center gap-2 px-4 py-2 bg-black/40 backdrop-blur-md border border-white/20 rounded-full text-white text-xs font-medium shadow-lg">
        <MapPin className="w-3.5 h-3.5 text-crimson-400" />
        <span>{heroSlides[current].location}</span>
      </div>

      {/* Main Content Banner */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center text-center items-center">
        <div className="max-w-3xl">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 bg-crimson-600/30 backdrop-blur-md border border-crimson-400/40 rounded-full text-crimson-100 text-xs sm:text-sm font-semibold tracking-wide shadow-md">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Official Portal of Nepal Tourism Board</span>
          </div>

          <h1
            key={`title-${current}`}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-5 leading-tight tracking-tight drop-shadow-md"
          >
            {heroSlides[current].title}
          </h1>

          <p
            key={`subtitle-${current}`}
            className="text-base sm:text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed drop-shadow"
          >
            {heroSlides[current].subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#destinations"
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-crimson-600 to-crimson-700 text-white font-bold rounded-xl hover:from-crimson-700 hover:to-crimson-800 transition-all shadow-lg hover:shadow-crimson-900/30 flex items-center justify-center gap-2 group"
            >
              <span>Explore Destinations</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#planner"
              className="w-full sm:w-auto px-8 py-3.5 bg-white/10 backdrop-blur-md border border-white/30 text-white font-semibold rounded-xl hover:bg-white/20 transition-all flex items-center justify-center gap-2"
            >
              <Compass className="w-4 h-4 text-amber-300" />
              <span>Interactive Trip Planner</span>
            </a>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => goTo(current - 1)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-black/30 backdrop-blur-md border border-white/20 text-white rounded-full hover:bg-crimson-600/80 transition-all shadow-lg hover:scale-110"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={() => goTo(current + 1)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-black/30 backdrop-blur-md border border-white/20 text-white rounded-full hover:bg-crimson-600/80 transition-all shadow-lg hover:scale-110"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Indicator Pagination Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goTo(index)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              index === current
                ? 'w-8 bg-crimson-500 shadow-sm'
                : 'w-2.5 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Bottom Curve Separator */}
      <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none">
        <svg viewBox="0 0 1440 60" className="w-full h-auto text-white fill-current" preserveAspectRatio="none">
          <path d="M0,0 C480,50 960,50 1440,0 L1440,60 L0,60 Z" />
        </svg>
      </div>
    </section>
  );
}
