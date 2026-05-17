import React, { useState, useMemo } from "react";
import Head from "next/head";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import ProductGrid from "@/components/shop/ProductGrid";
import SidebarFilter from "@/components/shop/SidebarFilter";
import { mockProducts } from "@/data/mockProducts";

export default function Shop() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("newest");
  const [filters, setFilters] = useState({
    categories: [],
    brands: [],
    sizes: [],
    colors: []
  });

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...mockProducts];

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        p => p.name.toLowerCase().includes(q) || 
             p.brand.toLowerCase().includes(q) || 
             p.category.toLowerCase().includes(q)
      );
    }

    // Category
    if (filters.categories.length > 0) {
      result = result.filter(p => filters.categories.includes(p.category));
    }

    // Brand
    if (filters.brands.length > 0) {
      result = result.filter(p => filters.brands.includes(p.brand));
    }

    // Size
    if (filters.sizes.length > 0) {
      result = result.filter(p => p.sizes.some(s => filters.sizes.includes(s)));
    }

    // Color
    if (filters.colors.length > 0) {
      result = result.filter(p => p.colors.some(c => filters.colors.includes(c)));
    }

    // Sort
    if (sortOption === "newest") {
      result.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
    } else if (sortOption === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === "popularity") {
      result.sort((a, b) => b.popularity - a.popularity);
    }

    return result;
  }, [searchQuery, sortOption, filters]);

  return (
    <div>
      <Head>
        <title>Shop | E-Commerce</title>
      </Head>
      <Header />
      
      <main className="container" style={{ padding: '2rem 1rem', minHeight: '80vh' }}>
        <div className="flex-between" style={{ marginBottom: '2rem', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>All Products</h1>
            <p style={{ color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>
              Showing {filteredAndSortedProducts.length} results
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', flex: '1', maxWidth: '600px', minWidth: '300px' }}>
            <input 
              type="text" 
              className="input-field" 
              placeholder="Search products by name or brand..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ flex: 2 }}
            />
            <select 
              className="select-field" 
              value={sortOption} 
              onChange={(e) => setSortOption(e.target.value)}
              style={{ flex: 1 }}
            >
              <option value="newest">Newest Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="popularity">Most Popular</option>
            </select>
          </div>
        </div>

        <div className="shop-layout">
          <SidebarFilter filters={filters} setFilters={setFilters} />
          
          {/* A wrapper to handle the grid properly */}
          <div style={{ width: '100%' }}>
            <ProductGrid products={filteredAndSortedProducts} />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}