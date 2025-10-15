export interface Product {
  sku: string;
  name: string;
  brand: string;
  quantity: number;
  price: number;
  isActive: boolean;
  category: string;
  imageUrl?: string;
  createdAt?: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
}
