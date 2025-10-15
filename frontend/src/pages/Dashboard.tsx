import React, { useState, useMemo } from 'react';
import { useProducts } from '../hooks/useProducts';
import { ProductCard } from '../components/ProductCard';
import { ProductForm } from '../components/ProductForm';
import { Product } from '../types/types';

export const Dashboard: React.FC = () => {
  const { products, loadProducts, create, update } = useProducts();
  const [editing, setEditing] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [filters, setFilters] = useState({ brand: '', category: '', q: '' });

  const brands = Array.from(new Set(products.map(p => p.brand)));
  const categories = Array.from(new Set(products.map(p => p.category)));

  const filtered = useMemo(() => {
    return products.filter(p => {
      if (filters.brand && p.brand !== filters.brand) return false;
      if (filters.category && p.category !== filters.category) return false;
      if (filters.q && !(`${p.name} ${p.sku}`.toLowerCase().includes(filters.q.toLowerCase()))) return false;
      return true;
    });
  }, [products, filters]);

  const handleEdit = (p: Product) => { setEditing(p); setShowForm(true); };
  const handleToggle = async (sku: string, isActive: boolean) => { await update(sku, { isActive }); loadProducts(); };

  const handleSave = async (p: Product) => {
    if (editing) {
      await update(editing.sku, p);
    } else {
      await create(p);
    }
    setShowForm(false);
    setEditing(null);
    loadProducts();
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4 md:mb-0">Dashboard de Productos</h2>

        <div className="flex flex-wrap gap-3 items-center">
          <input
            placeholder="Buscar..."
            value={filters.q}
            onChange={e => setFilters(prev => ({ ...prev, q: e.target.value }))}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <select
            value={filters.brand}
            onChange={e => setFilters(prev => ({ ...prev, brand: e.target.value }))}
            className="px-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-400 outline-none"
          >
            <option value="">Todas las marcas</option>
            {brands.map(b => <option key={b} value={b}>{b}</option>)}
          </select>

          <select
            value={filters.category}
            onChange={e => setFilters(prev => ({ ...prev, category: e.target.value }))}
            className="px-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-400 outline-none"
          >
            <option value="">Todas las categorías</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          <button
            onClick={() => { setEditing(null); setShowForm(true); }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2 rounded-lg transition"
          >
            + Nuevo producto
          </button>
        </div>
      </header>

      {/* FORMULARIO */}
      {showForm && (
        <div className="bg-black/50 fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-[90%] md:w-[60%] max-h-[90vh] overflow-y-auto">
            <ProductForm
              initial={editing || undefined}
              onCancel={() => {
                setShowForm(false);
                setEditing(null);
              }}
              onSave={handleSave}
            />
          </div>
        </div>
      )}

      {/* CARDS */}
      {filtered.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">No hay productos disponibles</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map(p => (
            <ProductCard
              key={p.sku}
              product={p}
              onEdit={handleEdit}
              onToggleActive={handleToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
};
