export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuItemCategory;
  image: string;
  isSpicy?: boolean;
  isPopular?: boolean;
  isVegetarian?: boolean;
  isChefSpecial?: boolean;
  preparationTime?: string;
  rating?: number;
  calories?: number;
  ingredients?: string[];
  allergens?: string[];
}

export type MenuItemCategory =
  | 'starters'
  | 'main-course'
  | 'seafood'
  | 'steak'
  | 'pasta'
  | 'pizza'
  | 'desserts'
  | 'drinks'
  | 'cocktails'
  | 'wine';

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  tablePreference: 'main-salon' | 'terrace' | 'chefs-table' | 'window-seat';
  specialRequests?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  category: 'Fine Dining' | 'Recipes' | 'Wine Pairing' | 'Culinary Culture';
  date: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  readTime: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  review: string;
  rating: number;
  image: string;
  videoUrl?: string; // YouTube or video files for visual testimonial
}

export interface Award {
  id: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'ambience' | 'dishes' | 'behind-scenes';
  image: string;
  videoUrl?: string;
}
