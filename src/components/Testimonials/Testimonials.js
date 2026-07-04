'use client';
import { testimonials } from '@/data/reviews';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  const renderStars = (rating) => '★'.repeat(rating) + '☆'.repeat(5 - rating);

  return (
    <section className={styles.testimonials} id="testimonials-section">
      <div className="container">
        <h2 className="section-title">What Our Customers Say</h2>
        <p className="section-subtitle">Read real reviews from our satisfied shoppers about their summer style experience.</p>
        
        <div className={styles.carousel}>
          {testimonials.map(item => (
            <div key={item.id} className={styles.card}>
              <div>
                <div className={styles.header}>
                  <div 
                    className={styles.avatar} 
                    style={{ backgroundColor: item.color || 'var(--color-primary)' }}
                  >
                    {item.avatar}
                  </div>
                  <div className={styles.nameInfo}>
                    <span className={styles.name}>{item.name}</span>
                    <span className={styles.location}>{item.location}</span>
                  </div>
                </div>
                <div className={styles.rating}>{renderStars(item.rating)}</div>
                <p className={styles.reviewText}>"{item.review}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
