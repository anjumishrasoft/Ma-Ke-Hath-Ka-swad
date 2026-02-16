
import React, { useMemo } from 'react';
import { CartItem, MenuItem } from '../types';
import { getSmartCombos } from '../services/gemini';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  t: any;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  onAdd: (item: MenuItem) => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ 
  isOpen, onClose, cart, t, removeFromCart, updateQuantity, onAdd 
}) => {
  const total = useMemo(() => cart.reduce((acc, i) => acc + (i.price * i.quantity), 0), [cart]);
  
  const suggestedCombo = useMemo(() => {
    if (cart.length === 0) return null;
    return getSmartCombos(cart.map(c => c.id));
  }, [cart]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-md bg-cream h-full shadow-2xl flex flex-col animate-slide-in-right">
        <div className="p-6 border-b flex items-center justify-between bg-white">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <i className="fas fa-shopping-basket text-warm-orange"></i>
            {t.cart}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="text-center py-20 opacity-40">
              <i className="fas fa-cart-plus text-6xl mb-4"></i>
              <p className="text-lg font-medium">{t.emptyCart}</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm flex gap-4 animate-fade-in">
                <img src={item.image} className="w-20 h-20 rounded-xl object-cover" />
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-gray-800">{item.name}</h3>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600">
                      <i className="fas fa-trash-alt text-sm"></i>
                    </button>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-warm-orange font-bold">₹{item.price * item.quantity}</span>
                    <div className="flex items-center gap-3 bg-cream px-3 py-1 rounded-full border border-orange-100">
                      <button onClick={() => updateQuantity(item.id, -1)} className="text-warm-orange hover:scale-110 transition-transform">
                        <i className="fas fa-minus-circle"></i>
                      </button>
                      <span className="font-bold w-4 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="text-warm-orange hover:scale-110 transition-transform">
                        <i className="fas fa-plus-circle"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}

          {suggestedCombo && !cart.find(i => i.id === suggestedCombo.id) && (
            <div className="bg-earthy-green/10 border-2 border-dashed border-earthy-green/30 p-4 rounded-2xl">
              <div className="flex items-center gap-2 mb-3 text-earthy-green font-bold text-sm uppercase tracking-wider">
                <i className="fas fa-magic"></i>
                {t.suggestedCombo}
              </div>
              <div className="flex items-center gap-4">
                <img src={suggestedCombo.image} className="w-14 h-14 rounded-lg object-cover" />
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800 text-sm">{suggestedCombo.name}</h4>
                  <p className="text-xs text-gray-500">Pairs perfectly with your items!</p>
                </div>
                <button 
                  onClick={() => onAdd(suggestedCombo)}
                  className="bg-earthy-green text-white p-2 rounded-lg hover:scale-105 transition-transform"
                >
                  <i className="fas fa-plus"></i>
                </button>
              </div>
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 bg-white border-t space-y-4">
            <div className="flex justify-between items-center text-xl font-bold">
              <span>{t.total}</span>
              <span className="text-warm-orange">₹{total}</span>
            </div>
            <button className="w-full py-4 bg-warm-orange text-white font-bold rounded-2xl shadow-xl shadow-orange-500/30 hover:bg-orange-600 transition-colors flex items-center justify-center gap-2">
              <i className="fas fa-lock"></i>
              {t.checkout}
            </button>
            <div className="flex justify-center gap-4 opacity-40 grayscale text-2xl pt-2">
              <i className="fab fa-cc-stripe"></i>
              <i className="fab fa-cc-mastercard"></i>
              <i className="fab fa-cc-visa"></i>
              <i className="fas fa-qrcode"></i>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartSidebar;
