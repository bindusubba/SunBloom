'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useToast } from '@/context/ToastContext';
import styles from './ProductCard.module.css';

const renderStars = (rating) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
};

const getBadgeClass = (badge) => {
  if (!badge) return '';
  const map = {
    'New': styles.badgeNew,
    'Best Seller': styles.badgeBestSeller,
    'Hot': styles.badgeHot,
    'Trending': styles.badgeTrending,
  };
  return map[badge] || styles.badgeSale;
};

export default function ProductCard({ product, onQuickView }) {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();
  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1, product.sizes?.[0], product.colors?.[0]);
    showToast(`${product.name} added to cart!`, 'success');
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (wishlisted) {
      removeFromWishlist(product.id);
      showToast(`Removed from wishlist`, 'info');
    } else {
      addToWishlist(product);
      showToast(`${product.name} added to wishlist!`, 'success');
    }
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) onQuickView(product);
  };

  return (
    <div className={styles.card} id={`product-card-${product.id}`}>
      <Link href={`/product/${product.id}`}>
        <div className={styles.imageWrapper}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            style={{ objectFit: 'cover' }}
            sizes="(max-width: 480px) 50vw, (max-width: 768px) 33vw, 25vw"
          />

          {product.badge && (
            <span className={`${styles.badge} ${getBadgeClass(product.badge)}`}>
              {product.badge}
            </span>
          )}

          <button
            className={`${styles.wishlistBtn} ${wishlisted ? styles.wishlistBtnActive : ''}`}
            onClick={handleWishlist}
            aria-label="Toggle wishlist"
          >
            {wishlisted ? '❤️' : '🤍'}
          </button>

          <div className={styles.quickActions}>
            <button className={styles.quickBtn} onClick={handleQuickView} aria-label="Quick view">
              👁️
            </button>
            <button className={styles.quickBtn} onClick={handleAddToCart} aria-label="Add to cart">
              🛒
            </button>
          </div>
        </div>

        <div className={styles.cardBody}>
          <span className={styles.category}>{product.category}</span>
          <h3 className={styles.name}>{product.name}</h3>
          <p className={styles.description}>{product.description}</p>

          <div className={styles.rating}>
            <span className={styles.stars}>{renderStars(product.rating)}</span>
            <span className={styles.ratingCount}>({product.reviewCount})</span>
          </div>

          <div className={styles.priceRow}>
            <div>
              <span className={styles.price}>Rs. {product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span className={styles.originalPrice}>Rs. {product.originalPrice.toLocaleString()}</span>
              )}
            </div>
            {product.discount > 0 && (
              <span className={styles.discount}>-{product.discount}%</span>
            )}
          </div>

          <button className={styles.addToCart} onClick={handleAddToCart}>
            🛒 Add to Cart
          </button>
        </div>
      </Link>
    </div>
  );
}
