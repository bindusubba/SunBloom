'use client';
import { useState } from 'react';
import { useToast } from '@/context/ToastContext';
import styles from './contact.module.css';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const { showToast } = useToast();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }
    showToast('Your message has been sent successfully!', 'success');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  return (
    <section className="section" id="contact-page">
      <div className="container">
        <h2 className="section-title">Contact Us</h2>
        <p className="section-subtitle">Have questions or feedback? Reach out to our support team and we will get back to you shortly.</p>

        <div className={styles.layout}>
          {/* Info Card */}
          <div className={styles.infoCard}>
            <h3 className={styles.title}>Contact Information</h3>
            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>📞</div>
                <div className={styles.infoContent}>
                  <span className={styles.infoLabel}>Phone Number</span>
                  <span className={styles.infoText}>+1 (800) 555-0199</span>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>✉️</div>
                <div className={styles.infoContent}>
                  <span className={styles.infoLabel}>Email Address</span>
                  <span className={styles.infoText}>support@sunbloom.com</span>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>🕒</div>
                <div className={styles.infoContent}>
                  <span className={styles.infoLabel}>Business Hours</span>
                  <span className={styles.infoText}>Mon - Sat: 9:00 AM - 6:00 PM EST</span>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className={styles.mapPlaceholder}>
              📍 Google Maps Placeholder (SunBloom HQ - New York, NY)
            </div>
          </div>

          {/* Form Card */}
          <div className={styles.formCard}>
            <h3 className={styles.title}>Send Us a Message</h3>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="contact-name">Name *</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  className={styles.input}
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="contact-email">Email *</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  className={styles.input}
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="contact-subject">Subject</label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  className={styles.input}
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="contact-message">Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  className={styles.textarea}
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className={styles.submitBtn} id="contact-submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
