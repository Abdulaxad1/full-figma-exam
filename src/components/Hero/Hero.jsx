import styles from "./Hero.module.css";
function Hero({ onShopClick }) {
  return <section className={styles.heroSection}>
      <div className={styles.heroContent}>
        <div className={styles.leftCol}>
          <h1 className={styles.title}>
            FIND CLOTHES<br />
            THAT MATCHES<br />
            YOUR STYLE
          </h1>
          <p className={styles.subtitle}>
            Browse through our diverse range of meticulously crafted garments, designed
            to bring out your individuality and cater to your sense of style.
          </p>
          <button className={styles.ctaBtn} onClick={onShopClick}>
            Shop Now
          </button>

          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <span className={styles.statValue}>200+</span>
              <span className={styles.statLabel}>International Brands</span>
            </div>
            <div className={styles.statSeparator} />
            <div className={styles.statItem}>
              <span className={styles.statValue}>2,000+</span>
              <span className={styles.statLabel}>High-Quality Products</span>
            </div>
            <div className={styles.statSeparator} />
            <div className={styles.statItem}>
              <span className={styles.statValue}>30,000+</span>
              <span className={styles.statLabel}>Happy Customers</span>
            </div>
          </div>
        </div>

        <div className={styles.rightCol}>
          <div className={styles.imageContainer}>
            {
    /* Flawless high-end fashion streetwear couple mockup */
  }
            <img
    src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1000&q=80"
    alt="Stylish young couple in streetwear denim jackets"
    className={styles.heroImage}
    referrerPolicy="no-referrer"
  />

            {
    /* Premium 4-point Figma sparkles */
  }
            <div className={styles.sparkleLarge} aria-hidden="true">
              <svg width="104" height="104" viewBox="0 0 104 104" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M52 0C52 28.7189 75.2811 52 104 52C75.2811 52 52 75.2811 52 104C52 75.2811 28.7189 52 0 52C28.7189 52 52 28.7189 52 0Z" fill="black" />
              </svg>
            </div>
            <div className={styles.sparkleSmall} aria-hidden="true">
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M28 0C28 15.464 40.536 28 56 28C40.536 28 28 40.536 28 56C28 40.536 15.464 28 0 28C15.464 28 28 15.464 28 0Z" fill="black" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>;
}
export {
  Hero as default
};
