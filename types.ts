
export type Category = 'Breakfast' | 'Lunch' | 'Dinner';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: Category;
  image: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  image?: string;
}
