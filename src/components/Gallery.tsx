import React, { useState } from 'react';
import { Camera, Maximize2, X } from 'lucide-react';
import { galleryImages, GalleryItem } from '../data/content';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Mountains' | 'Culture' | 'Wildlife' | 'Heritage'>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Mountains', 'Culture', 'Wildlife', 'Heritage'] as const;

  const filtered = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-block px-3.5 py-1.5 bg-crimson-50 text-crimson-800 rounded-full text-xs font-bold uppercase tracking-wider mb-3 border border-crimson-200/60">
            Visual Showcases
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
            Nepal Through the Lens
          </h2>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            A glimpse into the stunning mountain panoramas, golden stupas, diverse wildlife, and vibrant cultural celebrations across the country.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-crimson-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((img) => (
            <div
              key={img.id}
              onClick={() => setSelectedItem(img)}
              className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 aspect-square cursor-pointer bg-gray-100"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 text-white">
                <div className="flex justify-end">
                  <span className="p-2 bg-black/40 backdrop-blur-md rounded-full">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>
                <div>
                  <span className="px-2.5 py-0.5 bg-crimson-600/90 text-[10px] font-bold uppercase rounded-full tracking-wider mb-1 inline-block">
                    {img.category}
                  </span>
                  <h3 className="text-sm font-bold">{img.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in-up">
          <div className="relative max-w-4xl w-full bg-black/90 rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex flex-col items-center">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-10 p-2.5 bg-black/60 hover:bg-crimson-600 text-white rounded-full transition-colors"
              aria-label="Close photo"
            >
              <X className="w-6 h-6" />
            </button>

            <img
              src={selectedItem.url}
              alt={selectedItem.title}
              className="max-h-[75vh] w-full object-contain bg-black"
            />

            <div className="p-6 w-full text-center text-white bg-gray-950 border-t border-white/10">
              <span className="px-3 py-1 bg-crimson-600 text-xs font-bold uppercase rounded-full tracking-wider mb-2 inline-block">
                {selectedItem.category}
              </span>
              <h3 className="text-xl font-bold">{selectedItem.title}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
