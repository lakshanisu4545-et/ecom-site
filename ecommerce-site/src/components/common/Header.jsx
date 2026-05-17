import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function Header() {
  const { cartCount } = useCart();

  return (
    <header style={{ borderBottom: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', position: 'sticky', top: 0, zIndex: 100 }}>
      <div className="container flex-between" style={{ padding: '1rem' }}>
        <Link href="/">
          <h2 style={{ color: 'var(--color-primary)', fontWeight: 800, margin: 0, cursor: 'pointer' }}>Store.</h2>
        </Link>
        <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <Link href="/" style={{ fontWeight: 500 }}>Home</Link>
          <Link href="/shop" style={{ fontWeight: 500 }}>Shop</Link>
          <Link href="/cart" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500 }}>
            <span style={{ position: 'relative' }}>
              Cart
              {cartCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-12px',
                  backgroundColor: 'var(--color-secondary)',
                  color: 'white',
                  borderRadius: '50%',
                  padding: '2px 6px',
                  fontSize: '0.7rem',
                  fontWeight: 'bold'
                }}>
                  {cartCount}
                </span>
              )}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}