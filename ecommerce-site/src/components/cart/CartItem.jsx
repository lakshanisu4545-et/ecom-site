import React from 'react';
import Link from 'next/link';

export default function CartItem({ item, updateQuantity, removeFromCart }) {
  return (
    <div className="card flex-between" style={{ padding: '1rem', marginBottom: '1rem', alignItems: 'center' }}>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <img 
          src={item.image} 
          alt={item.name} 
          style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} 
        />
        <div>
          <Link href={`/product/${item.id}`}>
            <h4 style={{ fontWeight: 600, fontSize: '1.1rem', cursor: 'pointer' }}>{item.name}</h4>
          </Link>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
            {item.size && <span style={{ marginRight: '1rem' }}>Size: {item.size}</span>}
            {item.color && <span>Color: {item.color}</span>}
          </div>
          <div style={{ color: 'var(--color-primary)', fontWeight: 700, marginTop: '0.5rem' }}>
            ${item.price.toFixed(2)}
          </div>
        </div>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'var(--color-surface)', padding: '0.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
          <button 
            style={{ padding: '0.25rem 0.5rem', fontWeight: 'bold' }} 
            onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)}
          >-</button>
          <span style={{ minWidth: '1.5rem', textAlign: 'center' }}>{item.quantity}</span>
          <button 
            style={{ padding: '0.25rem 0.5rem', fontWeight: 'bold' }} 
            onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}
          >+</button>
        </div>
        
        <div style={{ fontWeight: 700, fontSize: '1.1rem', minWidth: '80px', textAlign: 'right' }}>
          ${(item.price * item.quantity).toFixed(2)}
        </div>
        
        <button 
          style={{ color: 'var(--color-error)', padding: '0.5rem', cursor: 'pointer' }}
          onClick={() => removeFromCart(item.id, item.size, item.color)}
          title="Remove Item"
        >
          ✕
        </button>
      </div>
    </div>
  );
}