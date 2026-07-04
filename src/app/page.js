'use client';
import { useState } from 'react';
import Hero from '@/components/Hero/Hero';
import CategoryCard from '@/components/CategoryCard/CategoryCard';
import ProductGrid from '@/components/ProductGrid/ProductGrid';
import Testimonials from '@/components/Testimonials/Testimonials';
import Newsletter from '@/components/Newsletter/Newsletter';
import QuickView from '@/components/QuickView/QuickView';
import { categories } from '@/data/categories';
import { getNewArrivals, getBestSellers } from '@/data/products';
import styles from './page.module.css';

export default function Home() {
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  
  const newArrivals = getNewArrivals().slice(0, 12);
  const bestSellers = getBestSellers().slice(0, 8);

  return (
    <>
      {/* Hero Banner */}
      <Hero />

      {/* Featured Categories */}
      <section className="section" id="featured-categories">
        <div className="container">
          <h2 className="section-title">Featured Categories</h2>
          <p className="section-subtitle">Explore our handpicked collections designed for ultimate summer comfort and style.</p>
          
          <div className={styles.categoriesGrid}>
            {categories.slice(0, 6).map(category => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="section" style={{ backgroundColor: 'var(--color-surface)' }} id="new-arrivals">
        <div className="container">
          <h2 className="section-title">New Arrivals</h2>
          <p className="section-subtitle">Fresh drops for the sunny season. Be the first to grab our newest trends.</p>
          
          <ProductGrid products={newArrivals} onQuickView={setQuickViewProduct} />
        </div>
      </section>

      {/* Best Sellers */}
      <section className="section" id="best-sellers">
        <div className="container">
          <h2 className="section-title">Best Sellers</h2>
          <p className="section-subtitle">The community favorites. These styles are flying off our shelves.</p>
          
          <ProductGrid products={bestSellers} onQuickView={setQuickViewProduct} />
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Newsletter */}
      <Newsletter />

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickView 
          product={quickViewProduct} 
          onClose={() => setQuickViewProduct(null)} 
        />
      )}
    </>
  );
}
