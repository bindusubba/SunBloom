import Image from 'next/image';
import styles from './about.module.css';

export default function AboutPage() {
  return (
    <section className="section" id="about-page">
      <div className="container">
        <div className={styles.aboutPage}>
          {/* Header Banner */}
          <div className={styles.hero}>
            <h1 className={styles.heroTitle}>Our Story</h1>
            <p className={styles.heroDesc}>
              Learn about SunBloom's mission, values, and our commitment to bringing sustainable, premium summer fashion to your wardrobe.
            </p>
          </div>

          {/* Story Section */}
          <div className={styles.storySection}>
            <div className={styles.storyContent}>
              <h2 className={styles.storyTitle}>SunBloom Story</h2>
              <p className={styles.storyText}>
                Founded in 2023, SunBloom was born from a simple desire: to create lightweight, breathable, and elegant clothing that celebrates the spirit of summer. We believe fashion shouldn't compromise comfort, especially in the sun.
              </p>
              <p className={styles.storyText}>
                What started as a small capsule collection of linen shirts and flowy sundresses has blossomed into a full summer apparel collection catering to men, women, and kids globally.
              </p>
            </div>
            <div className={styles.storyImage}>
              <Image 
                src="/images/hero-banner.png" 
                alt="SunBloom Workshop" 
                fill 
                style={{ objectFit: 'cover' }} 
              />
            </div>
          </div>

          {/* Mission & Vision */}
          <div className={styles.valuesSection}>
            <h2 className={styles.storyTitle}>Mission, Vision &amp; Values</h2>
            <p className={styles.storyText} style={{ maxWidth: '600px', margin: '0 auto' }}>
              We're dedicated to helping you look and feel your best. Here are the core pillars that guide everything we do.
            </p>
            <div className={styles.valuesGrid}>
              <div className={styles.valueCard}>
                <div className={styles.valueIcon}>🌱</div>
                <h3 className={styles.valueTitle}>Sustainability</h3>
                <p className={styles.valueText}>
                  We prioritize organic cotton, linen, and recycled materials, reducing water usage and plastic waste.
                </p>
              </div>
              <div className={styles.valueCard}>
                <div className={styles.valueIcon}>🏆</div>
                <h3 className={styles.valueTitle}>Quality First</h3>
                <p className={styles.valueText}>
                  Every garment is meticulously stitched and tested for durability, fit, and texture.
                </p>
              </div>
              <div className={styles.valueCard}>
                <div className={styles.valueIcon}>🤝</div>
                <h3 className={styles.valueTitle}>Inclusivity</h3>
                <p className={styles.valueText}>
                  Our sizes range from XS to XXL, designed to flatters and support all body shapes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
