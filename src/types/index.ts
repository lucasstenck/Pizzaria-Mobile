export interface User {
  id: string;
  nome: string;
  login: string;
  email: string;
  numero: string;
  endereco: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'pizza' | 'bebida' | 'combo' | 'doce';
  image: string;
  isFeatured?: boolean;
  isBestSeller?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
} 