
export enum Category {
  SOUTH_INDIAN = 'South Indian',
  INDIAN = 'Indian',
  PUNJABI = 'Punjabi'
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: Category;
  description: string;
  image: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export type Language = 'en' | 'hi';

export interface UserProfile {
  favorites: string[]; // item IDs
  recentOrders: string[]; // item IDs
}
