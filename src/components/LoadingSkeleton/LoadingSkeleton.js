'use client';
import styles from './LoadingSkeleton.module.css';

export default function LoadingSkeleton() {
  return (
    <div className={styles.card}>
      <div className={`${styles.skeleton} ${styles.image}`} />
      <div className={styles.body}>
        <div className={`${styles.skeleton} ${styles.line} ${styles.title}`} />
        <div className={`${styles.skeleton} ${styles.line} ${styles.desc}`} />
        <div className={`${styles.skeleton} ${styles.line} ${styles.price}`} />
      </div>
    </div>
  );
}
