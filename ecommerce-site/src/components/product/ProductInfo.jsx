import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';

export default function ProductInfo({ product }) {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || null);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || null);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
    alert(`Added ${quantity} ${product.name} to cart!`);
  };

  return (
    <div style={{ padding: '2rem 0', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <p className="product-category" style={{ fontSize: '1rem' }}>{product.brand} &bull; {product.category}</p>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>{product.name}</h1>
        <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-primary)' }}>${product.price.toFixed(2)}</div>
      </div>

      {product.sizes && product.sizes.length > 0 && (
        <div>
          <h4 style={{ marginBottom: '0.5rem', fontWeight: 600 }}>Size</h4>
          <div className="badge-group">
            {product.sizes.map(size => (
              <button
                key={size}
                className={`size-badge ${selectedSize === size ? 'active' : ''}`}
                onClick={() => setSelectedSize(size)}
                style={{ padding: '0.5rem 1rem', fontSize: '1rem' }}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {product.colors && product.colors.length > 0 && (
        <div>
          <h4 style={{ marginBottom: '0.5rem', fontWeight: 600 }}>Color</h4>
          <div className="badge-group">
            {product.colors.map(color => (
              <div
                key={color}
                className={`color-swatch ${selectedColor === color ? 'active' : ''}`}
                style={{ 
                  backgroundColor: color.toLowerCase(), 
                  border: color === 'White' ? '1px solid #ccc' : 'none',
                  width: '2rem',
                  height: '2rem'
                }}
                onClick={() => setSelectedColor(color)}
                title={color}
              />
            ))}
          </div>
        </div>
      )}

      <div>
        <h4 style={{ marginBottom: '0.5rem', fontWeight: 600 }}>Quantity</h4>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button 
            className="btn-secondary" 
            style={{ padding: '0.5rem 1rem' }}
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
          >-</button>
          <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>{quantity}</span>
          <button 
            className="btn-secondary" 
            style={{ padding: '0.5rem 1rem' }}
            onClick={() => setQuantity(quantity + 1)}
          >+</button>
        </div>
      </div>

      <button className="btn-primary" style={{ padding: '1rem', fontSize: '1.1rem', marginTop: '1rem' }} onClick={handleAddToCart}>
        Add to Cart
      </button>
    </div>
  );
}