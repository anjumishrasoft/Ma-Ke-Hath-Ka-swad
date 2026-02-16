
import { MenuItem, Category } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // South Indian
  {
    id: 'si-1',
    name: 'Idli-Sambar',
    price: 80,
    category: Category.SOUTH_INDIAN,
    description: 'Soft steamed rice cakes served with flavorful lentil soup.',
    image: 'https://picsum.photos/seed/idli/400/300'
  },
  {
    id: 'si-2',
    name: 'Masala Dosa',
    price: 120,
    category: Category.SOUTH_INDIAN,
    description: 'Crispy rice crepe stuffed with spiced potato filling.',
    image: 'https://picsum.photos/seed/dosa/400/300'
  },
  {
    id: 'si-3',
    name: 'Filter Coffee',
    price: 50,
    category: Category.SOUTH_INDIAN,
    description: 'Traditional South Indian frothy milk coffee.',
    image: 'https://picsum.photos/seed/coffee/400/300'
  },
  // Indian
  {
    id: 'i-1',
    name: 'Veg Thali',
    price: 150,
    category: Category.INDIAN,
    description: 'A complete meal with dal, sabzi, roti, rice, and sweet.',
    image: 'https://picsum.photos/seed/thali/400/300'
  },
  {
    id: 'i-2',
    name: 'Paneer Butter Masala + Roti',
    price: 180,
    category: Category.INDIAN,
    description: 'Creamy tomato-based paneer curry with whole wheat flatbread.',
    image: 'https://picsum.photos/seed/paneer/400/300'
  },
  {
    id: 'i-3',
    name: 'Dal Tadka + Rice',
    price: 120,
    category: Category.INDIAN,
    description: 'Yellow lentils tempered with spices served with steamed basmati rice.',
    image: 'https://picsum.photos/seed/dalrice/400/300'
  },
  // Punjabi
  {
    id: 'p-1',
    name: 'Chole Bhature',
    price: 100,
    category: Category.PUNJABI,
    description: 'Spicy chickpeas served with fluffy deep-fried bread.',
    image: 'https://picsum.photos/seed/chole/400/300'
  },
  {
    id: 'p-2',
    name: 'Amritsari Kulcha',
    price: 130,
    category: Category.PUNJABI,
    description: 'Crispy stuffed flatbread baked in a clay oven.',
    image: 'https://picsum.photos/seed/kulcha/400/300'
  },
  {
    id: 'p-3',
    name: 'Lassi',
    price: 60,
    category: Category.PUNJABI,
    description: 'Rich and creamy yogurt-based drink.',
    image: 'https://picsum.photos/seed/lassi/400/300'
  }
];

export const TRANSLATIONS = {
  en: {
    heroTitle: 'Ghar Ka Khana',
    heroTagline: 'Taste of Home, Powered by AI Studio',
    searchPlaceholder: 'Find your favorite dish...',
    categories: 'Categories',
    recommendations: 'AI Recommendations',
    cart: 'Your Smart Cart',
    checkout: 'Checkout',
    total: 'Total',
    addToCart: 'Add to Cart',
    emptyCart: 'Your cart is empty',
    suggestedCombo: 'Suggested Combo',
    favorites: 'Your Favorites',
    recentlyOrdered: 'Recently Ordered'
  },
  hi: {
    heroTitle: 'घर का खाना',
    heroTagline: 'घर जैसा स्वाद, AI Studio द्वारा संचालित',
    searchPlaceholder: 'अपना पसंदीदा व्यंजन खोजें...',
    categories: 'श्रेणियाँ',
    recommendations: 'AI सिफारिशें',
    cart: 'आपका स्मार्ट कार्ट',
    checkout: 'चेकआउट करें',
    total: 'कुल योग',
    addToCart: 'कार्ट में जोड़ें',
    emptyCart: 'आपका कार्ट खाली है',
    suggestedCombo: 'सुझाया गया कॉम्बो',
    favorites: 'आपके पसंदीदा',
    recentlyOrdered: 'हाल के ऑर्डर'
  }
};
