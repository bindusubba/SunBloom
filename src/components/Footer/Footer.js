'use client';
import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer} id="main-footer">
      <div className="container">
        <div className={styles.grid}>
          {/* Brand Column */}
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logo}>
              <div className={styles.logoIcon}>☀️</div>
              <div className={styles.logoText}>
                <span>SunBloom</span>
              </div>
            </Link>
            <p className={styles.desc}>
              SunBloom is your go-to fashion destination for premium, breathable, and stylish summer clothing. Bloom into comfort, style, and confidence with us.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialLink} aria-label="Facebook">📘</a>
              <a href="#" className={styles.socialLink} aria-label="Instagram">📸</a>
              <a href="#" className={styles.socialLink} aria-label="Twitter">🐦</a>
              <a href="#" className={styles.socialLink} aria-label="Pinterest">📌</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={styles.title}>Quick Links</h4>
            <div className={styles.links}>
              <Link href="/" className={styles.link}>Home</Link>
              <Link href="/shop" className={styles.link}>Shop</Link>
              <Link href="/about" className={styles.link}>About Us</Link>
              <Link href="/contact" className={styles.link}>Contact Us</Link>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className={styles.title}>Categories</h4>
            <div className={styles.links}>
              <Link href="/shop?category=tshirts" className={styles.link}>T-Shirts</Link>
              <Link href="/shop?category=dresses" className={styles.link}>Summer Dresses</Link>
              <Link href="/shop?category=shorts" className={styles.link}>Shorts</Link>
              <Link href="/shop?category=swimwear" className={styles.link}>Swimwear</Link>
            </div>
          </div>

          {/* Customer Support */}
          <div>
            <h4 className={styles.title}>Support</h4>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <span>📞</span>
                <span>+1 (800) 555-0199</span>
              </div>
              <div className={styles.contactItem}>
                <span>✉️</span>
                <span>support@sunbloom.com</span>
              </div>
              <div className={styles.contactItem}>
                <span>🕒</span>
                <span>Mon - Sat: 9 AM - 6 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className={styles.bottom}>
          <div>
            &copy; {currentYear} SunBloom. All rights reserved.
          </div>
          <div className={styles.bottomLinks}>
            <a href="#" className={styles.bottomLink}>Privacy Policy</a>
            <a href="#" className={styles.bottomLink}>Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
