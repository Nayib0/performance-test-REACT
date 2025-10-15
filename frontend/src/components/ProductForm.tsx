import React, { useState } from 'react';
import { Product } from '../types/types';

interface ProductFormProps {
  initial?: Product;
  onSave: (p: Product) => void;
  onCancel: () => void;
}

export const ProductForm: React.FC<ProductFormProps> = ({ initial, onSave, onCancel }) => {
  const [form, setForm] = useState<Product>(
    initial || {
      sku: '',
      name: '',
      brand: '',
      quantity: 0,
      price: 0,
      category: '',
      imageUrl: '',
      isActive: true,
      createdAt: new Date().toISOString(),
    }
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    // Si el campo es numérico, lo convertimos
    const newValue =
      name === 'quantity' || name === 'price' ? Number(value) : value;

    setForm(prev => ({ ...prev, [name]: newValue }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.sku.trim()) {
      alert('Por favor completa los campos requeridos');
      return;
    }

    onSave(form);
  };

  return (
    <div className="bg-white shadow-2xl rounded-2xl p-8 max-w-3xl mx-auto mt-6 border border-gray-100">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        {initial ? 'Editar producto' : 'Nuevo producto'}
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* SKU */}
        <div className="flex flex-col">
          <label className="font-semibold text-gray-700 mb-1">SKU *</label>
          <input
            name="sku"
            value={form.sku}
            onChange={handleChange}
            placeholder="Ej: PROD001"
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none"
          />
        </div>

        {/* Nombre */}
        <div className="flex flex-col">
          <label className="font-semibold text-gray-700 mb-1">Nombre *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Ej: Teclado mecánico RGB"
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none"
          />
        </div>

        {/* Marca */}
        <div className="flex flex-col">
          <label className="font-semibold text-gray-700 mb-1">Marca</label>
          <input
            name="brand"
            value={form.brand}
            onChange={handleChange}
            placeholder="Ej: KeyKing"
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none"
          />
        </div>

        {/* Categoría */}
        <div className="flex flex-col">
          <label className="font-semibold text-gray-700 mb-1">Categoría</label>
          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="Ej: Periféricos"
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none"
          />
        </div>

        {/* Cantidad */}
        <div className="flex flex-col">
          <label className="font-semibold text-gray-700 mb-1">Cantidad</label>
          <input
            name="quantity"
            type="number"
            value={form.quantity}
            onChange={handleChange}
            placeholder="Ej: 25"
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none"
          />
        </div>

        {/* Precio */}
        <div className="flex flex-col">
          <label className="font-semibold text-gray-700 mb-1">Precio ($)</label>
          <input
            name="price"
            type="number"
            step="0.01"
            value={form.price}
            onChange={handleChange}
            placeholder="Ej: 59.99"
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none"
          />
        </div>

        {/* Imagen */}
        <div className="flex flex-col md:col-span-2">
          <label className="font-semibold text-gray-700 mb-1">
            URL de imagen
          </label>
          <input
            name="imageUrl"
            value={form.imageUrl}
            onChange={handleChange}
            placeholder="https://..."
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none"
          />
        </div>

        {/* Activo */}
        <div className="flex items-center gap-2 md:col-span-2 mt-2">
          <input
            type="checkbox"
            checked={form.isActive}
            onChange={e =>
              setForm(prev => ({ ...prev, isActive: e.target.checked }))
            }
            className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label className="text-gray-700">Producto activo</label>
        </div>

        {/* Botones */}
        <div className="flex justify-end gap-4 md:col-span-2 mt-6">
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-200 text-gray-700 px-5 py-2 rounded-lg font-medium hover:bg-gray-300 transition"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            {initial ? 'Guardar cambios' : 'Crear producto'}
          </button>
        </div>
      </form>
    </div>
  );
};
