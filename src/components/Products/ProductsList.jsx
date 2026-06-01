import { useRef, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "../ProductCard/ProductCard";
import styles from "./ProductsList.module.css";
function ProductsList({ title, products, onProductClick, onViewAllClick, showDivider = true }) {
  const trackRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      const track = trackRef.current;
      if (track) {
        const itemWidth = track.firstElementChild?.clientWidth || 300;
        const maxScroll = track.scrollWidth - track.clientWidth;
        if (track.scrollLeft >= maxScroll - 10) {
          track.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          track.scrollBy({ left: itemWidth + 20, behavior: "smooth" });
        }
      }
    }, 4500);
    return () => clearInterval(interval);
  }, [isHovered]);
  const handlePrev = () => {
    const track = trackRef.current;
    if (track) {
      const itemWidth = track.firstElementChild?.clientWidth || 300;
      track.scrollBy({ left: -(itemWidth + 20), behavior: "smooth" });
    }
  };
  const handleNext = () => {
    const track = trackRef.current;
    if (track) {
      const itemWidth = track.firstElementChild?.clientWidth || 300;
      track.scrollBy({ left: itemWidth + 20, behavior: "smooth" });
    }
  };
  return <section className={styles.section}>
      <h2 className={styles.title}>{title}</h2>

      <div
    className={styles.sliderOuter}
    onMouseEnter={() => setIsHovered(true)}
    onMouseLeave={() => setIsHovered(false)}
  >
        <button className={`${styles.navButton} ${styles.prevButton}`} onClick={handlePrev} aria-label="Previous Products">
          <ChevronLeft size={20} />
        </button>

        <div ref={trackRef} className={styles.sliderTrack}>
          {products.map((product) => <div key={product.id} className={styles.cardItem}>
              <ProductCard product={product} onClick={onProductClick} />
            </div>)}
        </div>

        <button className={`${styles.navButton} ${styles.nextButton}`} onClick={handleNext} aria-label="Next Products">
          <ChevronRight size={20} />
        </button>
      </div>

      <button className={styles.viewAllBtn} onClick={onViewAllClick}>
        View All
      </button>

      {showDivider && <div className={styles.divider} />}
    </section>;
}
export {
  ProductsList as default
};
