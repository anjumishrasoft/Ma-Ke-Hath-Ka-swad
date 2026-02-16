
import React from 'react';
import { MenuItem } from '../types';

interface MenuGridProps {
  items: MenuItem[];
  onAdd: (item: MenuItem) => void;
  t: any;
}

const MenuGrid: React.FC<MenuGridProps> = ({ items, onAdd, t }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
      {items.map(item => (
        <div key={item.id} className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-orange-50 hover:-translate-y-1">
          <div className="relative h-48 overflow-hidden">
            <img 
              src={item.image} 
              alt={item.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full font-bold text-warm-orange shadow-md">
              ₹{item.price}
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-white text-xs font-bold uppercase tracking-wider">{item.category}</span>
            </div>
          </div>
          
          <div className="p-5">
            <h3 className="text-xl font-bold text-gray-800 mb-2">{item.name}</h3>
            <p className="text-gray-500 text-sm mb-6 line-clamp-2 h-10">{item.description}</p>
            
            <button 
              onClick={() => onAdd(item)}
              className="w-full py-3 bg-cream border-2 border-warm-orange text-warm-orange font-bold rounded-2xl hover:bg-warm-orange hover:text-white transition-all flex items-center justify-center gap-2 group-active:scale-95"
            >
              <i className="fas fa-plus-circle"></i>
              {t.addToCart}
            </button>
          </div>
        </div>
      ))}
      {items.length === 0 && (
        <div className="col-span-full py-20 text-center text-gray-400">
          <i className="fas fa-utensils text-5xl mb-4 opacity-20"></i>
          <p className="text-xl">No dishes found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default MenuGrid;
