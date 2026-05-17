import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartTotal() {
  const { cartTotal, cartCount } = useCart();

  const tax = cartTotal * 0.08; // 8% tax example
  const shipping = cartTotal > 100 ? 0 : 10; // Free shipping over $100
  const finalTotal = cartTotal + tax + shipping;

  return (
    <div className="card" style={{ padding: '2rem', position: 'sticky', top: '100px' }}>
      <h3 style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>Order Summary</h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
        <div className="flex-between">
          <span style={{ color: 'var(--color-text-muted)' }}>Subtotal ({cartCount} items)</span>
          <span style={{ fontWeight: 600 }}>${cartTotal.toFixed(2)}</span>
        </div>
        <div className="flex-between">
          <span style={{ color: 'var(--color-text-muted)' }}>Estimated Tax (8%)</span>
          <span style={{ fontWeight: 600 }}>${tax.toFixed(2)}</span>
        </div>
        <div className="flex-between">
          <span style={{ color: 'var(--color-text-muted)' }}>Shipping</span>
          <span style={{ fontWeight: 600 }}>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
        </div>
      </div>

      <div className="flex-between" style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem', marginBottom: '2rem' }}>
        <span style={{ fontSize: '1.2rem', fontWeight: 800 }}>Total</span>
        <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-primary)' }}>${finalTotal.toFixed(2)}</span>
      </div>

      <Link href="/checkout">
        <button className="btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}>
          Proceed to Checkout
        </button>
      </Link>
      
      {shipping > 0 && (
        <p style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginTop: '1rem' }}>
          Add ${(100 - cartTotal).toFixed(2)} more for FREE shipping!
        </p>
      )}
    </div>
  );
}