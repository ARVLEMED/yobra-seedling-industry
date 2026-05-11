import React, { useState } from 'react';
import { products } from '../../data/products';
import type { Product } from '../../types';
import ProductCard from './ProductCard';
import { Search, Filter, X } from 'lucide-react';

const ProductCatalog: React.FC = () => {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [stockFilter, setStockFilter] = useState<string>('all');

  const categories = ['all', 'maize', 'vegetables', 'legumes', 'tubers'];

  const filteredProducts: Product[] = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.variety.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    const matchesStock =
      stockFilter === 'all' ||
      (stockFilter === 'inStock' && product.inStock) ||
      (stockFilter === 'seasonal' && product.seasonal);

    return matchesSearch && matchesCategory && matchesStock;
  });

  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '24px',
  };

  const filterBarStyle: React.CSSProperties = {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginBottom: '32px',
    padding: '20px',
    background: 'var(--cream)',
    borderRadius: 'var(--radius)',
  };

  const searchWrapperStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    background: 'var(--white)',
    borderRadius: '50px',
    padding: '8px 16px',
    border: '1px solid var(--border)',
    flex: '1 1 250px',
  };

  const chipStyle = (isActive: boolean): React.CSSProperties => ({
    padding: '8px 18px',
    borderRadius: '50px',
    border: isActive ? '2px solid var(--earth-green)' : '1px solid var(--border)',
    background: isActive ? '#E8F5E9' : 'var(--white)',
    color: isActive ? 'var(--earth-green)' : 'var(--text-medium)',
    fontWeight: 600,
    fontSize: '0.85rem',
    cursor: 'pointer',
    transition: 'var(--transition)',
    whiteSpace: 'nowrap',
  });

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
      {/* Filters */}
      <div style={filterBarStyle}>
        <div style={searchWrapperStyle}>
          <Search size={18} color="var(--text-light)" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              padding: '8px 10px',
              fontSize: '0.92rem',
              background: 'transparent',
            }}
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
            >
              <X size={16} color="var(--text-light)" />
            </button>
          )}
        </div>

        <Filter size={18} color="var(--text-medium)" style={{ flexShrink: 0 }} />

        {/* Category Chips */}
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            style={chipStyle(categoryFilter === cat)}
          >
            {cat === 'all' ? 'All Categories' : cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}

        {/* Stock Filter */}
        <select
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value)}
          style={{
            padding: '8px 14px',
            borderRadius: '50px',
            border: '1px solid var(--border)',
            fontSize: '0.85rem',
            fontWeight: 500,
            cursor: 'pointer',
            background: 'var(--white)',
            color: 'var(--text-medium)',
            marginLeft: 'auto',
          }}
        >
          <option value="all">All Stock Status</option>
          <option value="inStock">In Stock</option>
          <option value="seasonal">Seasonal</option>
        </select>
      </div>

      {/* Results Count */}
      <p
        style={{
          fontSize: '0.88rem',
          color: 'var(--text-light)',
          marginBottom: '20px',
        }}
      >
        Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
      </p>

      {/* Grid */}
      {filteredProducts.length > 0 ? (
        <div style={gridStyle}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div
          style={{
            textAlign: 'center',
            padding: '60px 20px',
            color: 'var(--text-light)',
          }}
        >
          <p style={{ fontSize: '1.1rem', marginBottom: '8px' }}>No products match your filters.</p>
          <button
            onClick={() => {
              setSearch('');
              setCategoryFilter('all');
              setStockFilter('all');
            }}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--earth-green)',
              fontWeight: 600,
              cursor: 'pointer',
              textDecoration: 'underline',
            }}
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductCatalog;