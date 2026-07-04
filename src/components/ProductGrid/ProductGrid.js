'use client';
import ProductCard from '@/components/ProductCard/ProductCard';
import styles from './ProductGrid.module.css';

export default function ProductGrid({ products, onQuickView }) {
  return (
    <div className={styles.grid}>
      {products.map(product => (
        <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
      ))}
    </div>
  );
}
