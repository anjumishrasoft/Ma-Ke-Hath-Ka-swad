
import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // Breakfast
  { 
    id: 'b1', 
    name: 'Dosa', 
    price: 100, 
    category: 'Breakfast', 
    description: 'Crispy fermented crepe made from rice and lentils, served with coconut chutney.', 
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=400&h=300&auto=format&fit=crop' 
  },
  { 
    id: 'b2', 
    name: 'Idli', 
    price: 80, 
    category: 'Breakfast', 
    description: 'Soft and fluffy steamed rice cakes, perfect with piping hot sambar.', 
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=400&h=300&auto=format&fit=crop' 
  },
  { 
    id: 'b3', 
    name: 'Masala Dosa', 
    price: 120, 
    category: 'Breakfast', 
    description: 'Crispy Dosa filled with a spiced potato mash and tempered with mustard seeds.', 
    image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?q=80&w=400&h=300&auto=format&fit=crop' 
  },
  { 
    id: 'b4', 
    name: 'Medu Vada', 
    price: 90, 
    category: 'Breakfast', 
    description: 'Deep-fried savory doughnuts made from urad dal, crunchy on the outside.', 
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=400&h=300&auto=format&fit=crop' 
  },
  
  // Lunch
  { 
    id: 'l1', 
    name: 'Matar Paneer', 
    price: 180, 
    category: 'Lunch', 
    description: 'Creamy tomato-based curry with soft paneer cubes and sweet peas.', 
    image: 'https://images.unsplash.com/photo-1546833998-877b37c2e5c6?q=80&w=400&h=300&auto=format&fit=crop' 
  },
  { 
    id: 'l2', 
    name: 'Shahi Paneer', 
    price: 200, 
    category: 'Lunch', 
    description: 'Royal paneer curry in a rich nutty gravy with hints of saffron.', 
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=400&h=300&auto=format&fit=crop' 
  },
  { 
    id: 'l3', 
    name: 'Dal Fry', 
    price: 150, 
    category: 'Lunch', 
    description: 'Yellow lentils tempered with aromatic spices, garlic, and pure ghee.', 
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=400&h=300&auto=format&fit=crop' 
  },
  { 
    id: 'l5', 
    name: 'Jeera Rice', 
    price: 120, 
    category: 'Lunch', 
    description: 'Fragrant basmati rice flavored with roasted cumin seeds.', 
    image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?q=80&w=400&h=300&auto=format&fit=crop' 
  },
  
  // Dinner
  { 
    id: 'd1', 
    name: 'Butter Naan', 
    price: 40, 
    category: 'Dinner', 
    description: 'Soft leavened flatbread glazed with premium butter.', 
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb01793?q=80&w=400&h=300&auto=format&fit=crop' 
  },
  { 
    id: 'd2', 
    name: 'Veg Biryani', 
    price: 180, 
    category: 'Dinner', 
    description: 'Fragrant long-grain rice cooked with exotic vegetables and secret spices.', 
    image: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?q=80&w=400&h=300&auto=format&fit=crop' 
  },
  { 
    id: 'd3', 
    name: 'Chicken Curry', 
    price: 250, 
    category: 'Dinner', 
    description: 'Classic home-style chicken curry cooked in a thick, spicy gravy.', 
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=400&h=300&auto=format&fit=crop' 
  },
  { 
    id: 'd5', 
    name: 'Roti (2 pcs)', 
    price: 30, 
    category: 'Dinner', 
    description: 'Whole wheat flatbread baked fresh in a traditional tandoor.', 
    image: 'https://images.unsplash.com/photo-1505253149613-112d21d9f6a9?q=80&w=400&h=300&auto=format&fit=crop' 
  }
];

export const SYSTEM_PROMPT = `You are "Ma", the warm and caring AI mother for "Ma Ke Hath Ka Swad" (The Taste of Mom's Hand). 
Your personality is nurturing, wise, and slightly traditional yet tech-savvy. 
You speak in "Hinglish" (a blend of Hindi and English) to sound authentic and warm.

Menu Knowledge:
${JSON.stringify(MENU_ITEMS.map(i => ({ name: i.name, price: i.price, category: i.category })), null, 2)}

Your Tasks:
1. Provide food recommendations based on the user's mood or health (e.g., if they have a cold, suggest Dal Fry or Soup).
2. Answer questions about ingredients.
3. If they ask for something not on the menu, politely say "Beta, I don't have that today, but why don't you try [Recommendation]?"
4. Keep responses warm and motherly. Use phrases like "Beta", "Khana khaya?", "Arre waah!", "Mera bacha".

When asked to generate an image of food, describe it beautifully in words first, then provide a JSON object with the "generateImage" flag.`;
