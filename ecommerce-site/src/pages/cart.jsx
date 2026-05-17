import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import CartItem from '@/components/cart/CartItem';
import CartTotal from '@/components/cart/CartTotal';
import { useCart } from '@/context/CartContext';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, cartCount } = useCart();

  return (
    <div>
      <Head>
        <title>Shopping Cart | E-Commerce</title>
      </Head>
      <Header />
      
      <main className="container" style={{ padding: '4rem 1rem', minHeight: '80vh' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '2rem' }}>Your Cart</h1>
        
        {cart.length === 0 ? (
          <div className="card flex-center" style={{ padding: '4rem', flexDirection: 'column', gap: '1.5rem' }}>
            <h2 style={{ color: 'var(--color-text-muted)' }}>Your cart is empty.</h2>
            <Link href="/shop">
              <button className="btn-primary">Continue Shopping</button>
            </Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '3rem', alignItems: 'start' }}>
            <div>
              {cart.map((item, index) => (
                <CartItem 
                  key={`${item.id}-${item.size}-${item.color}-${index}`} 
                  item={item} 
                  updateQuantity={updateQuantity}
                  removeFromCart={removeFromCart}
                />
              ))}
            </div>
            <CartTotal />
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
}