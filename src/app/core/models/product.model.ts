export type ProductForm =
  | 'capsule'
  | 'tablet'
  | 'oil'
  | 'ghee'
  | 'powder'
  | 'cream'
  | 'paste'
  | 'wash'
  | 'sticks'
  | 'liquid';

export type CategorySlug = 'wellness' | 'personal-care' | 'panchagavya';

export interface Product {
  code: string;
  name: string;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  category: CategorySlug;
  categoryLabel: string;
  price: number;
  mrp: number;
  quantity: string;
  form: ProductForm;
  concerns: string[];
  benefits: string[];
  ingredients: string[];
  accentColor: string;
  imageUrl?: string;
  featured?: boolean;
  bestseller?: boolean;
  new?: boolean;
}

export interface Category {
  slug: CategorySlug;
  label: string;
  tagline: string;
  description: string;
  icon: string;
  accentColor: string;
}

export interface CartItem {
  product: Product;
  qty: number;
}
