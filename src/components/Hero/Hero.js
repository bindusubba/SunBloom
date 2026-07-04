import Link from 'next/link';
import Image from 'next/image';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="hero-section">
      {/* Background Image */}
      <div className={styles.heroBg}>
        <Image
          src="/images/hero-banner.png"
          alt="SunBloom Summer Fashion Collection"
          fill
          priority
          style={{ objectFit: 'cover' }}
        />
      </div>

      {/* Gradient Overlay */}
      <div className={styles.heroOverlay} />

      {/* Floating Decorations */}
      <div className={`${styles.heroDecor} ${styles.decorSun}`}>☀️</div>
      <div className={`${styles.heroDecor} ${styles.decorFlower}`}>🌸</div>
      <div className={`${styles.heroDecor} ${styles.decorLeaf}`}>🌿</div>

      {/* Content */}
      <div className={styles.heroContent}>
        <div className={styles.heroInner}>
          <div className={styles.heroBadge}>
            🌞 Summer Collection 2025
          </div>

          <h1 className={styles.heroTitle}>
            Welcome to
            <span>SunBloom</span>
          </h1>

          <p className={styles.heroSubtitle}>
            Bloom Into Summer Style
          </p>

          <p className={styles.heroDescription}>
            Discover trendy, lightweight, and breathable summer fashion designed for comfort and confidence. 
            From beach days to city nights, find your perfect summer look.
          </p>

          <div className={styles.heroActions}>
            <Link href="/shop" className={styles.btnShop} id="hero-shop-now">
              Shop Now →
            </Link>
            <Link href="/shop?category=all" className={styles.btnExplore} id="hero-explore">
              Explore Collection
            </Link>
          </div>

          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <div className={styles.statNumber}>500+</div>
              <div className={styles.statLabel}>Products</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNumber}>50K+</div>
              <div className={styles.statLabel}>Happy Customers</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNumber}>4.9★</div>
              <div className={styles.statLabel}>Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
