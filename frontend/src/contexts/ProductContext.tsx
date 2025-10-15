import React, { createContext, useState, useEffect } from 'react';
import { Product } from '../types/types';
import * as productService from '../services/productService';

interface ProductContextType {
  products: Product[];
  loadProducts: (filters?: any) => Promise<void>;
  create: (p: Product) => Promise<void>;
  update: (sku: string, p: Partial<Product>) => Promise<void>;
  remove: (sku: string) => Promise<void>;
}

export const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);

  const loadProducts = async (filters?: any) => {
    const res = await productService.getProducts(filters);
    setProducts(res);
  };

  const create = async (p: Product) => {
    const res = await productService.createProduct(p);
    setProducts(prev => [...prev, res]);
  };

  const update = async (sku: string, p: Partial<Product>) => {
    const res = await productService.updateProduct(sku, p);
    setProducts(prev => prev.map(x => x.sku === sku ? res : x));
  };

  const remove = async (sku: string) => {
    await productService.deleteProduct(sku);
    setProducts(prev => prev.filter(x => x.sku !== sku));
  };

  useEffect(() => { loadProducts(); }, []);

  return (
    <ProductContext.Provider value={{ products, loadProducts, create, update, remove }}>
      {children}
    </ProductContext.Provider>
  );
};
