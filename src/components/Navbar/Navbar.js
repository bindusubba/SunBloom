'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useTheme } from '@/context/ThemeContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/shop', label: 'Shop' },
    { href: '/shop?category=all', label: 'Categories' },
    { href: '/shop?sort=newest', label: 'New Arrivals' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`} id="main-navbar">
        <div className={styles.navContainer}>
          {/* Logo */}
          <Link href="/" className={styles.logo} id="nav-logo">
            <div className={styles.logoIcon}>☀️</div>
            <div className={styles.logoText}>
              <span>SunBloom</span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className={styles.navLinks}>
            {navItems.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${pathname === item.href ? styles.active : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Search Bar */}
          <div className={styles.searchWrapper}>
            <span className={styles.searchIcon}>🔍</span>
            <input
              type="text"
              placeholder="Search products..."
              className={styles.searchInput}
              id="nav-search"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.target.value.trim()) {
                  window.location.href = `/shop?search=${encodeURIComponent(e.target.value.trim())}`;
                }
              }}
            />
          </div>

          {/* Action Icons */}
          <div className={styles.navActions}>
            <button className={styles.themeToggle} onClick={toggleTheme} id="theme-toggle" aria-label="Toggle theme">
              {isDark ? '☀️' : '🌙'}
            </button>

            <Link href="/wishlist" className={styles.actionBtn} id="nav-wishlist" aria-label="Wishlist">
              ♡
              {wishlistCount > 0 && <span className={styles.badge}>{wishlistCount}</span>}
            </Link>

            <Link href="/cart" className={styles.actionBtn} id="nav-cart" aria-label="Shopping Cart">
              🛒
              {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
            </Link>

            <button className={styles.actionBtn} id="nav-profile" aria-label="User Profile">
              👤
            </button>

            {/* Mobile Toggle */}
            <button className={styles.menuToggle} onClick={() => setMobileOpen(true)} aria-label="Open menu">
              ☰
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div className={`${styles.mobileOverlay} ${mobileOpen ? styles.open : ''}`} onClick={() => setMobileOpen(false)} />

      {/* Mobile Drawer */}
      <div className={`${styles.mobileMenu} ${mobileOpen ? styles.open : ''}`} id="mobile-menu">
        <button className={styles.mobileClose} onClick={() => setMobileOpen(false)} aria-label="Close menu">
          ✕
        </button>

        <Link href="/" className={styles.logo}>
          <div className={styles.logoIcon}>☀️</div>
          <div className={styles.logoText}><span>SunBloom</span></div>
        </Link>

        <div className={styles.mobileNavLinks}>
          {navItems.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.mobileNavLink}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className={styles.mobileActions}>
          <button className={styles.themeToggle} onClick={toggleTheme}>
            {isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
        </div>
      </div>

      {/* Spacer for fixed navbar */}
      <div style={{ height: 'var(--navbar-height)' }} />
    </>
  );
}
