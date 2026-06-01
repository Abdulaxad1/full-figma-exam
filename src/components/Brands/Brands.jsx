import styles from "./Brands.module.css";
function Brands() {
  const brandsList = [
    { name: "VERSACE", className: styles.versace },
    { name: "ZARA", className: styles.zara },
    { name: "GUCCI", className: styles.gucci },
    { name: "PRADA", className: styles.prada },
    { name: "Calvin Klein", className: styles.calvinKlein }
  ];
  const items = [...brandsList, ...brandsList, ...brandsList, ...brandsList];
  return <section className={styles.brandsSection}>
      <div className={styles.brandsWrapper}>
        <div className={styles.marqueeTrack}>
          {items.map((brand, idx) => <div key={idx} className={`${styles.brandLogo} ${brand.className}`}>
              {brand.name}
            </div>)}
        </div>
      </div>
    </section>;
}
export {
  Brands as default
};
