'use client';
import { use, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getProductById, products } from '@/data/products';
import { productReviews } from '@/data/reviews';
import ProductGrid from '@/components/ProductGrid/ProductGrid';
import QuickView from '@/components/QuickView/QuickView';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useToast } from '@/context/ToastContext';
import styles from './product.module.css';

export default function ProductDetails({ params }) {
  const resolvedParams = use(params);
  const productId = parseInt(resolvedParams.id);
  const product = getProductById(productId);

  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || null);
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  if (!product) {
    return (
      <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>
        <h2>Product not found</h2>
        <p>Sorry, the product you are looking for does not exist.</p>
        <Link href="/shop" className="btn btn-primary" style={{ marginTop: '20px' }}>
          Back to Shop
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
    showToast(`${product.name} added to cart!`, 'success');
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
    <section className="section" id="product-details-page">
      <div className="container">
        {/* Breadcrumbs */}
        <div style={{ marginBottom: '24px', fontSize: '14px', color: 'var(--color-text-light)' }}>
          <Link href="/">Home</Link> &gt; <Link href="/shop">Shop</Link> &gt;{' '}
          <Link href={`/shop?category=${product.category}`}>{product.category}</Link> &gt;{' '}
          <span style={{ color: 'var(--color-primary)', fontWeight: '600' }}>{product.name}</span>
        </div>

        <div className={styles.layout}>
          {/* Gallery */}
          <div className={styles.gallery}>
            <div className={styles.mainImage}>
              <Image src={product.image} alt={product.name} fill style={{ objectFit: 'cover' }} priority />
            </div>
            <div className={styles.thumbnails}>
              <div className={`${styles.thumbnail} ${styles.thumbnailActive}`}>
                <Image src={product.image} alt={product.name} fill style={{ objectFit: 'cover' }} />
              </div>
            </div>
          </div>

          {/* Info Section */}
          <div className={styles.info}>
            <span className={styles.category}>{product.category}</span>
            <h1 className={styles.name}>{product.name}</h1>

            <div className={styles.ratingRow}>
              <span>{renderStars(product.rating)}</span>
              <span className={styles.ratingCount}>
                {product.rating} ({product.reviewCount} customer reviews)
              </span>
            </div>

            <div className={styles.priceRow}>
              <span className={styles.price}>Rs. {product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span className={styles.originalPrice}>Rs. {product.originalPrice.toLocaleString()}</span>
              )}
              {product.discount > 0 && <span className={styles.discount}>-{product.discount}% OFF</span>}
            </div>

            <p className={styles.description}>{product.description}</p>

            <div className={styles.divider} />

            {/* Size Selector */}
            {product.sizes?.length > 0 && (
              <div>
                <h4 className={styles.sectionTitle} style={{ marginBottom: '10px' }}>
                  Available Sizes
                </h4>
                <div className={styles.sizes}>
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
              </div>
            )}

            {/* Color Selector */}
            {product.colors?.length > 0 && (
              <div style={{ marginTop: '16px' }}>
                <h4 className={styles.sectionTitle} style={{ marginBottom: '10px' }}>
                  Available Colors
                </h4>
                <div className={styles.colors}>
                  {product.colors.map(color => (
                    <button
                      key={color}
                      className={`${styles.colorBtn} ${selectedColor === color ? styles.colorBtnActive : ''}`}
                      style={{ backgroundColor: color }}
                      onClick={() => setSelectedColor(color)}
                      aria-label={`Select color ${color}`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Quantity and Cart/Wishlist actions */}
            <div className={styles.actions}>
              <div className={styles.qtyWrapper}>
                <button className={styles.qtyBtn} onClick={() => setQuantity(q => Math.max(1, q - 1))}>
                  −
                </button>
                <span className={styles.qtyValue}>{quantity}</span>
                <button className={styles.qtyBtn} onClick={() => setQuantity(q => q + 1)}>
                  +
                </button>
              </div>

              <button className={styles.cartBtn} onClick={handleAddToCart} id="add-to-cart-btn">
                🛒 Add to Cart
              </button>

              <button
                className={styles.wishlistBtn}
                onClick={handleWishlist}
                style={{ color: wishlisted ? 'var(--color-danger)' : 'inherit' }}
                id="wishlist-btn"
                aria-label="Wishlist"
              >
                {wishlisted ? '❤️' : '🤍'}
              </button>
            </div>

            <div className={styles.divider} />

            {/* Key Features */}
            <div className={styles.features}>
              {product.features?.map((feat, idx) => (
                <div key={idx} className={styles.featureItem}>
                  <span className={styles.featureIcon}>✓</span>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Description & Review Tabs */}
        <div className={styles.tabsContainer}>
          <div className={styles.tabs}>
            <button
              className={`${styles.tab} ${activeTab === 'description' ? styles.tabActive : ''}`}
              onClick={() => setActiveTab('description')}
            >
              Description
            </button>
            <button
              className={`${styles.tab} ${activeTab === 'reviews' ? styles.tabActive : ''}`}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews ({productReviews.length})
            </button>
          </div>

          <div className={styles.tabContent}>
            {activeTab === 'description' ? (
              <div>
                <p style={{ marginBottom: '16px' }}>
                  Elevate your summer wardrobe with the {product.name}. Carefully crafted using premium material, this piece is designed specifically to offer maximum breathability and style during warm days.
                </p>
                <p>
                  Our design philosophy revolves around clean cuts, comfortable textures, and durability, ensuring that you stay confident and stylish throughout the sunny season. Perfect for layering or wearing on its own.
                </p>
              </div>
            ) : (
              <div className={styles.reviewsList}>
                {productReviews.map(review => (
                  <div key={review.id} className={styles.reviewItem}>
                    <div className={styles.reviewHeader}>
                      <span className={styles.reviewer}>{review.name}</span>
                      <span className={styles.reviewDate}>{review.date}</span>
                    </div>
                    <div className={styles.reviewStars}>{'★'.repeat(review.rating)}</div>
                    <p className={styles.reviewText}>{review.review}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div style={{ marginTop: '64px' }}>
            <h2 className="section-title">Related Products</h2>
            <p className="section-subtitle">You might also love these handpicked matching items.</p>
            <ProductGrid products={relatedProducts} onQuickView={setQuickViewProduct} />
          </div>
        )}
      </div>

      {quickViewProduct && <QuickView product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />}
    </section>
  );
}
