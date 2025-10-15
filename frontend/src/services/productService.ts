import api from './api';
import { Product } from '../types/types';

export const getProducts = async (filters?: { brand?: string, category?: string, q?: string }) => {
  const res = await api.get('/products', { params: filters });
  return res.data as Product[];
};

export const getProduct = async (sku: string) => {
  const res = await api.get(`/products/${sku}`);
  return res.data as Product;
};

export const createProduct = async (p: Product) => {
  const res = await api.post('/products', p);
  return res.data as Product;
};

export const updateProduct = async (sku: string, p: Partial<Product>) => {
  const res = await api.put(`/products/${sku}`, p);
  return res.data as Product;
};

export const patchProduct = async (sku: string, p: Partial<Product>) => {
  const res = await api.patch(`/products/${sku}`, p);
  return res.data as Product;
};

export const deleteProduct = async (sku: string) => {
  const res = await api.delete(`/products/${sku}`);
  return res.status === 204;
};
