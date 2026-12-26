export type CategoryId =
  | 'cheese'
  | 'meat'
  | 'grocery'
  | 'frozen'
  | 'produce'
  | 'household';

export interface Category {
  id: CategoryId;
  label: string;
  iconName: string;
}

export interface Product {
  id: string;
  category: CategoryId;
  name: string;
  cartName: string;
  pack: string;
  description: string;
  retailPrice: number;
  wholesalePrice: number;
  image: string;
  imageAlt: string;
  whatsappText: string;
}

export interface CartEntry {
  product: Product;
  qty: number;
}

export type AppView = 'home' | 'horeca';

export type PriceModalMode = 'callback' | 'horeca';

export type DeliveryMode = 'delivery' | 'pickup';
