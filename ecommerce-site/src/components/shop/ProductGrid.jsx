import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function ProductGrid({ products }) {
  const { addToCart } = useCart();

  if (!products || products.length === 0) {
    return (
      <div className="flex-center card" style={{ padding: '4rem', flexDirection: 'column', gap: '1rem', width: '100%', gridColumn: '1 / -1' }}>
        <h3 style={{ color: 'var(--color-text-muted)' }}>No products found matching your criteria.</h3>
        <p>Try adjusting your filters or search query.</p>
      </div>
    );
  }

  return (
    <div className="grid-cols-3">
      {products.map(product => (
        <Link href={`/product/${product.id}`} key={product.id}>
          <div className="card animate-fade-in" style={{ cursor: 'pointer', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div className="product-image-wrap">
              <img src={product.image} alt={product.name} loading="lazy" />
            </div>
            <div className="product-info" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
              <div className="product-category">{product.brand} &bull; {product.category}</div>
              <h3 className="product-title" title={product.name}>{product.name}</h3>
              <div className="product-price" style={{ marginTop: 'auto' }}>${product.price.toFixed(2)}</div>
              <button 
                className="btn-primary" 
                style={{ width: '100%', marginTop: '0.5rem' }}
                onClick={(e) => {
                  e.preventDefault();
                  // Default size/color if adding directly from grid
                  const size = product.sizes ? product.sizes[0] : null;
                  const color = product.colors ? product.colors[0] : null;
                  addToCart(product, 1, size, color);
                  alert(`Added ${product.name} to cart!`);
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}