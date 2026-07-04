'use client';
import { useState } from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useToast } from '@/context/ToastContext';
import styles from './QuickView.module.css';

export default function QuickView({ product, onClose }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || null);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || null);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();
  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
    showToast(`${product.name} added to cart!`, 'success');
    onClose();
  };

  const handleWishlist = () => {
    if (wishlisted) {
      removeFromWishlist(product.id);
      showToast('Removed from wishlist', 'info');
    } else {
      addToWishlist(product);
      showToast(`${product.name} added to wishlist!`, 'success');
    }
  };

  const renderStars = (rating) => '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating));

  return (
    <div className={styles.overlay} onClick={onClose} id="quick-view-modal">
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close">✕</button>

        <div className={styles.imageSection}>
          <Image src={product.image} alt={product.name} fill style={{ objectFit: 'cover' }} />
        </div>

        <div className={styles.infoSection}>
          <span className={styles.category}>{product.category}</span>
          <h2 className={styles.name}>{product.name}</h2>

          <div className={styles.rating}>
            <span>{renderStars(product.rating)}</span>
            <span className={styles.ratingCount}>({product.reviewCount} reviews)</span>
          </div>

          <div className={styles.priceRow}>
            <span className={styles.price}>Rs. {product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className={styles.originalPrice}>Rs. {product.originalPrice.toLocaleString()}</span>
            )}
          </div>

          <p className={styles.description}>{product.description}</p>

          {product.sizes?.length > 0 && (
            <>
              <span className={styles.optionsLabel}>Size</span>
              <div className={styles.sizeOptions}>
                {product.sizes.map(size => (
                  <button
                    key={size}
                    className={`${styles.sizeBtn} ${selectedSize === size ? styles.sizeBtnActive : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </>
          )}

          {product.colors?.length > 0 && (
            <>
              <span className={styles.optionsLabel}>Color</span>
              <div className={styles.colorOptions}>
                {product.colors.map(color => (
                  <button
                    key={color}
                    className={`${styles.colorBtn} ${selectedColor === color ? styles.colorBtnActive : ''}`}
                    style={{ background: color }}
                    onClick={() => setSelectedColor(color)}
                    aria-label={`Color ${color}`}
                  />
                ))}
              </div>
            </>
          )}

          <div className={styles.quantityRow}>
            <span className={styles.optionsLabel}>Quantity</span>
            <div className={styles.quantityControl}>
              <button className={styles.qtyBtn} onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
              <span className={styles.qtyValue}>{quantity}</span>
              <button className={styles.qtyBtn} onClick={() => setQuantity(q => q + 1)}>+</button>
            </div>
          </div>

          <div className={styles.actions}>
            <button className={styles.addToCartBtn} onClick={handleAddToCart}>
              🛒 Add to Cart
            </button>
            <button className={styles.wishlistActionBtn} onClick={handleWishlist}>
              {wishlisted ? '❤️' : '🤍'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
