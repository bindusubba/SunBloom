import Link from 'next/link';
import Image from 'next/image';
import styles from './CategoryCard.module.css';

export default function CategoryCard({ category }) {
  return (
    <Link href={`/shop?category=${category.slug}`} className={styles.card} id={`category-${category.slug}`}>
      <div className={styles.cardImage}>
        <Image
          src={category.image}
          alt={category.name}
          fill
          style={{ objectFit: 'cover' }}
          sizes="(max-width: 768px) 50vw, 25vw"
        />
      </div>
      <div className={styles.cardOverlay} style={{ background: category.gradient }} />
      <div className={styles.cardContent}>
        <h3 className={styles.cardName}>{category.name}</h3>
        <p className={styles.cardDesc}>{category.description}</p>
        <span className={styles.cardCount}>{category.count} Products</span>
      </div>
      <div className={styles.cardArrow}>→</div>
    </Link>
  );
}
