import { Star, StarHalf } from "lucide-react";
import styles from "./ProductCard.module.css";
function ProductCard({ product, onClick }) {
  const { id, name, price, originalPrice, discount, rating, image } = product;
  const renderStars = (ratingVal) => {
    const stars = [];
    const absoluteValue = Math.floor(ratingVal);
    const hasHalf = ratingVal % 1 !== 0;
    for (let i = 1; i <= 5; i++) {
      if (i <= absoluteValue) {
        stars.push(<Star key={i} size={16} className={styles.starFilled} />);
      } else if (i === absoluteValue + 1 && hasHalf) {
        stars.push(<StarHalf key={i} size={16} className={styles.starHalf} />);
      } else {
        stars.push(<Star key={i} size={16} className={styles.starEmpty} />);
      }
    }
    return stars;
  };
  return <article id={`product-card-${id}`} className={styles.card} onClick={() => onClick(id)}>
      <div className={styles.imageWrapper}>
        <img src={image} alt={name} className={styles.productImg} referrerPolicy="no-referrer" />
      </div>

      <div className={styles.details}>
        <h3 className={styles.title}>{name}</h3>
        
        <div className={styles.ratingRow}>
          <div className={styles.stars}>
            {renderStars(rating)}
          </div>
          <span className={styles.ratingValue}>
            {rating}<span className={styles.ratingMax}>/5</span>
          </span>
        </div>

        <div className={styles.priceRow}>
          <span>${price}</span>
          {originalPrice && <span className={styles.originalPrice}>${originalPrice}</span>}
          {discount && <span className={styles.discountBadge}>{discount}</span>}
        </div>
      </div>
    </article>;
}
export {
  ProductCard as default
};
