
import React, { useState } from 'react';
import Header from './components/Header';
import Menu from './components/Menu';
import ChatInterface from './components/ChatInterface';
import VoiceAssistant from './components/VoiceAssistant';
import Cart from './components/Cart';
import { MenuItem, CartItem } from './types';

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (item: MenuItem) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen pb-20">
      <Header />

      <main className="max-w-7xl mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Menu Area */}
          <div className="lg:col-span-8">
            <div className="mb-8">
              <h2 className="text-3xl font-serif text-orange-900 mb-2">Today's Special Menu</h2>
              <p className="text-gray-600">Cooked with love, just like Mom does.</p>
            </div>
            
            <Menu onAddToCart={handleAddToCart} />
          </div>

          {/* AI Assistance Area */}
          <div className="lg:col-span-4 space-y-8">
            <div className="sticky top-8 space-y-8">
              <VoiceAssistant />
              <ChatInterface />
              
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-orange-100">
                <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="text-xl">🛡️</span>
                  Our Guarantee
                </h4>
                <ul className="text-sm text-gray-600 space-y-3">
                  <li className="flex gap-2">✅ 100% Homemade Taste</li>
                  <li className="flex gap-2">✅ Fresh Seasonal Ingredients</li>
                  <li className="flex gap-2">✅ Hygiene Certified Kitchens</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Cart Trigger */}
      <button 
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-6 right-6 bg-orange-600 text-white px-6 py-4 rounded-full shadow-2xl hover:bg-orange-700 active:scale-95 transition-all flex items-center gap-3 z-40"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        <span className="font-bold">Cart ({totalItemsCount})</span>
      </button>

      {isCartOpen && (
        <Cart 
          items={cartItems}
          onUpdateQuantity={updateQuantity}
          onRemove={removeFromCart}
          onClose={() => setIsCartOpen(false)}
        />
      )}

      <footer className="bg-orange-100 mt-20 py-12 px-4 border-t border-orange-200">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-serif text-orange-900 mb-4">Ma Ke Hath Ka Swad</h3>
          <p className="text-gray-600 mb-6">Made with AI, Served with Love.</p>
          <div className="flex justify-center gap-8 text-gray-500 text-sm">
            <span>📞 +91 98765 43210</span>
            <span>📍 Serving across India</span>
            <span>✉️ contact@mastudios.ai</span>
          </div>
          <p className="mt-8 text-xs text-gray-400">© 2025 AI Food Studios. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
