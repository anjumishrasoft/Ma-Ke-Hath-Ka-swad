
import React, { useState, useMemo, useEffect } from 'react';
import { MenuItem, Category, CartItem, Language, UserProfile } from './types';
import { MENU_ITEMS, TRANSLATIONS } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuGrid from './components/MenuGrid';
import CartSidebar from './components/CartSidebar';
import Dashboard from './components/Dashboard';
import AIChatbot from './components/AIChatbot';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    favorites: ['si-2', 'i-2'],
    recentOrders: ['p-1']
  });

  const t = TRANSLATIONS[lang];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(i => {
      if (i.id === id) {
        const newQty = Math.max(1, i.quantity + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }));
  };

  const toggleLang = () => setLang(prev => prev === 'en' ? 'hi' : 'en');

  return (
    <div className="min-h-screen bg-cream">
      <Navbar 
        lang={lang} 
        onToggleLang={toggleLang} 
        cartCount={cart.reduce((acc, i) => acc + i.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
      />
      
      <main className="pt-20 pb-24 px-4 max-w-7xl mx-auto">
        <Hero 
          t={t} 
          searchQuery={searchQuery} 
          setSearchQuery={setSearchQuery} 
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-12">
          <div className="lg:col-span-3">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 border-l-4 border-warm-orange pl-4">
              {activeCategory === 'All' ? t.categories : activeCategory}
            </h2>
            <MenuGrid items={filteredItems} onAdd={addToCart} t={t} />
          </div>
          
          <div className="lg:col-span-1 space-y-8">
            <Dashboard t={t} userProfile={userProfile} />
          </div>
        </div>
      </main>

      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart} 
        t={t}
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
        onAdd={addToCart}
      />

      <AIChatbot t={t} onAdd={addToCart} />

      <footer className="bg-earthy-green text-white py-12 px-4 text-center mt-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Ghar Ka Khana – by AI Studio</h2>
          <p className="opacity-80 mb-6">Authentic Indian flavors delivered with a touch of AI magic.</p>
          <div className="flex justify-center gap-6 text-2xl">
            <i className="fab fa-instagram cursor-pointer hover:text-warm-orange transition-colors"></i>
            <i className="fab fa-facebook cursor-pointer hover:text-warm-orange transition-colors"></i>
            <i className="fab fa-twitter cursor-pointer hover:text-warm-orange transition-colors"></i>
          </div>
          <p className="mt-8 text-sm opacity-60">© 2024 AI Studio Food Services. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
