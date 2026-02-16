
import React, { useState, useRef, useEffect } from 'react';
import { getFoodRecommendation } from '../services/gemini';
import { MenuItem } from '../types';

interface AIChatbotProps {
  t: any;
  onAdd: (item: MenuItem) => void;
}

const AIChatbot: React.FC<AIChatbotProps> = ({ t, onAdd }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: "Namaste! I'm your AI Food Guide. What should you eat today? I can recommend based on your mood!" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    const botResponse = await getFoodRecommendation(userMsg);
    setIsTyping(false);
    setMessages(prev => [...prev, { role: 'bot', text: botResponse || "Hmm, something went wrong. Try asking again!" }]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="bg-white w-80 sm:w-96 h-[500px] rounded-3xl shadow-2xl flex flex-col border border-orange-100 overflow-hidden animate-scale-in">
          <div className="bg-warm-orange p-4 text-white flex justify-between items-center shadow-lg">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
                <i className="fas fa-robot"></i>
              </div>
              <span className="font-bold">AI Studio Food Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded-full">
              <i className="fas fa-chevron-down"></i>
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-cream">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm shadow-sm ${
                  m.role === 'user' 
                    ? 'bg-warm-orange text-white rounded-tr-none' 
                    : 'bg-white text-gray-800 rounded-tl-none border border-orange-50'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                  <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-t">
            <div className="relative">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask AI Studio: What should I eat?"
                className="w-full pl-4 pr-12 py-3 rounded-2xl bg-cream border border-orange-100 focus:outline-none focus:ring-2 focus:ring-warm-orange"
              />
              <button 
                onClick={handleSend}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-warm-orange text-white rounded-xl flex items-center justify-center"
              >
                <i className="fas fa-paper-plane text-xs"></i>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-warm-orange text-white w-14 h-14 rounded-2xl shadow-2xl flex items-center justify-center text-2xl hover:scale-110 active:scale-95 transition-all shadow-orange-500/40 relative group"
        >
          <i className="fas fa-robot"></i>
          <span className="absolute -top-12 right-0 bg-white text-gray-800 text-xs px-3 py-2 rounded-xl shadow-lg border border-orange-50 font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Ask AI Assistant
          </span>
        </button>
      )}
    </div>
  );
};

export default AIChatbot;
