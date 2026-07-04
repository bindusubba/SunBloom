'use client';
import { useState } from 'react';
import { useToast } from '@/context/ToastContext';
import styles from './Newsletter.module.css';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const { showToast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    showToast('Successfully subscribed to SunBloom updates!', 'success');
    setEmail('');
  };

  return (
    <section className={styles.newsletter} id="newsletter-section">
      <div className={styles.decorSun}>☀️</div>
      <div className={styles.decorWave}>🌊</div>
      <div className={styles.inner}>
        <h2 className={styles.title}>Join the SunBloom Family</h2>
        <p className={styles.desc}>
          Join SunBloom and receive exclusive offers, seasonal collections, and fashion updates directly in your inbox.
        </p>
        <form onSubmit={handleSubscribe} className={styles.form}>
          <input
            type="email"
            placeholder="Enter your email address"
            className={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            id="newsletter-email"
          />
          <button type="submit" className={styles.btn} id="newsletter-subscribe">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
