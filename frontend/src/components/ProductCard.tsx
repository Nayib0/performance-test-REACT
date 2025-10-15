import React from 'react';
import { Product } from '../types/types';

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onToggleActive: (sku: string, isActive: boolean) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onEdit, onToggleActive }) => {
  return (
    <div
      className={`bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border
        ${product.isActive ? 'border-green-300' : 'border-gray-300 opacity-90'}
      `}
    >
      {/* Imagen del producto */}
      <div className="h-40 bg-gray-100 flex items-center justify-center">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="object-contain h-full w-full"
          />
        ) : (
          <div className="text-gray-400 text-sm">Sin imagen</div>
        )}
      </div>

      {/* Contenido */}
      <div className="p-4 flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
          <span
            className={`text-xs font-semibold px-2 py-1 rounded-full ${
              product.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}
          >
            {product.isActive ? 'Activo' : 'Inactivo'}
          </span>
        </div>

        <p className="text-sm text-gray-500">SKU: {product.sku}</p>
        <p className="text-sm text-gray-500">Marca: <span className="font-medium text-gray-700">{product.brand}</span></p>
        <p className="text-sm text-gray-500">Categoría: <span className="font-medium text-gray-700">{product.category}</span></p>

        <div className="flex justify-between items-center mt-2">
          <span className="text-lg font-bold text-blue-600">${product.price}</span>
          <span className="text-sm text-gray-500">Stock: {product.quantity}</span>
        </div>

        <div className="flex gap-2 mt-4">
          <button
            onClick={() => onEdit(product)}
            className="flex-1 bg-yellow-400 text-white font-medium px-3 py-2 rounded-lg hover:bg-yellow-500 transition"
          >
            ✏️ Editar
          </button>
          <button
            onClick={() => onToggleActive(product.sku, !product.isActive)}
            className={`flex-1 font-medium px-3 py-2 rounded-lg transition ${
              product.isActive
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
          >
            {product.isActive ? 'Desactivar' : 'Activar'}
          </button>
        </div>
      </div>
    </div>
  );
};
