export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
  categoryId: number;
}

export interface CartItem {
  id: number; // itemId
  product: Product;
  quantity: number;
  unitPrice: number;
}

export interface Category {
  id: number;
  name: string;
}

export interface Review {
  id: number;
  productId: number;
  rate: number;
  content: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  avatar?: string;
}
