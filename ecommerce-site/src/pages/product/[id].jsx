import React from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import ImageGallery from '@/components/product/ImageGallery';
import ProductInfo from '@/components/product/ProductInfo';
import { mockProducts } from '@/data/mockProducts';

export default function ProductDetails() {
  const router = useRouter();
  const { id } = router.query;

  // Find product by id (assuming mock data is fast enough for synchronous lookup)
  const product = mockProducts.find(p => p.id.toString() === id);

  if (!product && router.isReady) {
    return (
      <div>
        <Header />
        <main className="container flex-center" style={{ minHeight: '60vh' }}>
          <h2>Product not found.</h2>
        </main>
        <Footer />
      </div>
    );
  }

  if (!product) return null; // loading state

  return (
    <div>
      <Head>
        <title>{product.name} | E-Commerce</title>
      </Head>
      <Header />
      
      <main className="container" style={{ padding: '4rem 1rem' }}>
        <div className="grid-cols-2" style={{ gap: '4rem', alignItems: 'start' }}>
          <ImageGallery image={product.image} name={product.name} />
          <ProductInfo product={product} />
        </div>
      </main>
      
      <Footer />
    </div>
  );
}