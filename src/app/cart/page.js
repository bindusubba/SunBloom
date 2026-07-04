'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import styles from './cart.module.css';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const { showToast } = useToast();

  const handleQtyChange = (item, newQty) => {
    updateQuantity(item.id, item.selectedSize, item.selectedColor, newQty);
  };

  const handleRemove = (item) => {
    removeFromCart(item.id, item.selectedSize, item.selectedColor);
    showToast(`Removed ${item.name} from cart`, 'info');
  };

  const handleCheckout = () => {
    showToast('Redirecting to checkout... (Mock payment session)', 'success');
  };

  const shippingFee = cartTotal > 5000 || cartTotal === 0 ? 0 : 150;
  const tax = cartTotal * 0.13;
  const finalTotal = cartTotal + shippingFee + tax;

  return (
    <section className="section" id="cart-page">
      <div className="container">
        <h2 className="section-title">Your Shopping Cart</h2>
        <p className="section-subtitle">Review your selected items and proceed to secure checkout.</p>

        {items.length > 0 ? (
          <div className={styles.cartPage}>
            {/* Cart Items list */}
            <div className={styles.cartList}>
              {items.map((item, idx) => (
                <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}-${idx}`} className={styles.cartItem}>
                  <div className={styles.itemImage}>
                    <Image src={item.image} alt={item.name} fill style={{ objectFit: 'cover' }} />
                  </div>
                  <div className={styles.itemInfo}>
                    <Link href={`/product/${item.id}`} className={styles.itemName}>
                      {item.name}
                    </Link>
                    <div className={styles.itemMeta}>
                      {item.selectedSize && (
                        <span>
                          Size: <strong>{item.selectedSize}</strong>
                        </span>
                      )}
                      {item.selectedColor && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          Color: <span style={{ display: 'inline-block', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: item.selectedColor, border: '1px solid var(--color-border)' }} />
                        </span>
                      )}
                    </div>
                  </div>
                  <div className={styles.itemPrice}>Rs. {item.price.toLocaleString()}</div>
                  <div className={styles.qtyControl}>
                    <button className={styles.qtyBtn} onClick={() => handleQtyChange(item, item.quantity - 1)}>
                      −
                    </button>
                    <span className={styles.qtyValue}>{item.quantity}</span>
                    <button className={styles.qtyBtn} onClick={() => handleQtyChange(item, item.quantity + 1)}>
                      +
                    </button>
                  </div>
                  <button className={styles.removeBtn} onClick={() => handleRemove(item)} aria-label="Remove item">
                    ✕
                  </button>
                </div>
              ))}

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px' }}>
                <Link href="/shop" className="btn btn-secondary">
                  ← Continue Shopping
                </Link>
                <button className="btn btn-secondary" onClick={clearCart} style={{ borderColor: 'var(--color-danger)', color: 'var(--color-danger)' }}>
                  Clear Cart
                </button>
              </div>
            </div>

            {/* Order Summary */}
            <div className={styles.summaryCard}>
              <h3 className={styles.summaryTitle}>Order Summary</h3>
              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>Rs. {cartTotal.toLocaleString()}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Shipping</span>
                <span>{shippingFee === 0 ? 'FREE' : `Rs. ${shippingFee.toLocaleString()}`}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Estimated VAT (13%)</span>
                <span>Rs. {tax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className={styles.summaryTotalRow}>
                <span>Total</span>
                <span>Rs. {finalTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>

              <button className={styles.checkoutBtn} onClick={handleCheckout} id="checkout-btn">
                Proceed to Checkout
              </button>
            </div>
          </div>
        ) : (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>🛒</div>
            <h3 className={styles.emptyTitle}>Your cart is empty</h3>
            <p className={styles.emptyText}>
              Looks like you haven't added any premium summer wear to your cart yet. Explore our fresh collections today!
            </p>
            <Link href="/shop" className="btn btn-primary">
              Shop New Collection
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
