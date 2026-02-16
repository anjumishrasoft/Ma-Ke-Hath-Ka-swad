
import React from 'react';
import { Category } from '../types';

interface HeroProps {
  t: any;
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  activeCategory: Category | 'All';
  setActiveCategory: (cat: Category | 'All') => void;
}

const Hero: React.FC<HeroProps> = ({ t, searchQuery, setSearchQuery, activeCategory, setActiveCategory }) => {
  const categories: (Category | 'All')[] = ['All', Category.SOUTH_INDIAN, Category.INDIAN, Category.PUNJABI];

  return (
    <div className="relative overflow-hidden rounded-3xl bg-earthy-green text-white p-8 md:p-16 shadow-2xl">
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
          <circle cx="50" cy="50" r="40" />
        </svg>
      </div>

      <div className="relative z-10 max-w-2xl">
        <h2 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
          {t.heroTitle}
        </h2>
        <p className="text-lg md:text-xl opacity-90 mb-8 font-medium">
          {t.heroTagline}
        </p>

        <div className="relative mb-10">
          <input 
            type="text" 
            placeholder={t.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 rounded-2xl text-gray-800 shadow-xl focus:ring-4 focus:ring-warm-orange outline-none transition-all"
          />
          <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl"></i>
        </div>

        <div className="flex flex-wrap gap-3">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-xl font-semibold transition-all shadow-md ${
                activeCategory === cat 
                  ? 'bg-warm-orange text-white scale-105 shadow-orange-500/50' 
                  : 'bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
