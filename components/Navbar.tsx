
import React from 'react';
import { Language } from '../types';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  cartCount: number;
  onOpenCart: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang, cartCount, onOpenCart }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-40 border-b border-orange-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-warm-orange rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
            G
          </div>
          <div className="hidden sm:block">
            <h1 className="text-xl font-bold text-gray-800 leading-tight">Ghar Ka Khana</h1>
            <p className="text-[10px] text-warm-orange font-semibold tracking-widest uppercase">By AI Studio</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={onToggleLang}
            className="px-3 py-1 text-sm font-semibold rounded-full border border-orange-200 text-orange-700 hover:bg-orange-50 transition-colors"
          >
            {lang === 'en' ? 'हिन्दी' : 'English'}
          </button>
          
          <button 
            onClick={onOpenCart}
            className="relative p-2 text-gray-700 hover:text-warm-orange transition-colors"
          >
            <i className="fas fa-shopping-cart text-2xl"></i>
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-warm-orange text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold animate-bounce">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
