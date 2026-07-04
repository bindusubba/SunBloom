'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useWishlist } from '@/context/WishlistContext';
import ProductGrid from '@/components/ProductGrid/ProductGrid';
import QuickView from '@/components/QuickView/QuickView';
import styles from './wishlist.module.css';

export default function WishlistPage() {
  const { items } = useWishlist();
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  return (
    <section className="section" id="wishlist-page">
      <div className="container">
        <h2 className="section-title">Your Wishlist</h2>
        <p className="section-subtitle">Keep track of your favorite summer outfits and add them directly to your cart.</p>

        <div className={styles.wishlistPage}>
          {items.length > 0 ? (
            <ProductGrid products={items} onQuickView={setQuickViewProduct} />
          ) : (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>❤️</div>
              <h3 className={styles.emptyTitle}>Your wishlist is empty</h3>
              <p className={styles.emptyText}>
                No items saved to your wishlist yet. Browse our summer collections and save your top styles here!
              </p>
              <Link href="/shop" className="btn btn-primary">
                Explore Collection
              </Link>
            </div>
          )}
        </div>
      </div>

      {quickViewProduct && (
        <QuickView product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </section>
  );
}
