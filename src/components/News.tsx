import React from 'react';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';
import { newsArticles } from '../data/content';

export default function News() {
  return (
    <section id="news" className="py-20 bg-gray-50/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-block px-3.5 py-1.5 bg-crimson-50 text-crimson-800 rounded-full text-xs font-bold uppercase tracking-wider mb-3 border border-crimson-200/60">
              Press Releases & Advisories
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
              Latest News & Travel Advisories
            </h2>
          </div>
          <a
            href="#news"
            className="inline-flex items-center gap-2 text-crimson-700 font-bold text-sm hover:text-crimson-800 transition-colors group"
          >
            <span>View All Board Bulletins</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {newsArticles.map((article) => (
            <article
              key={article.id}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer hover:-translate-y-1"
            >
              <div>
                {/* Article Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 bg-crimson-600 text-white text-xs font-bold rounded-full shadow-sm">
                      {article.category}
                    </span>
                  </div>
                </div>

                {/* Article Header & Body */}
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-gray-400 font-medium mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-crimson-600" />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-gray-400" />
                      {article.author}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3 leading-snug group-hover:text-crimson-700 transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              {/* Action Footer */}
              <div className="px-6 pb-6 pt-0">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-crimson-700 group-hover:text-crimson-800">
                  <span>Read full press release</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
