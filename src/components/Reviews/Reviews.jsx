import { useState, useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, Star, Check } from "lucide-react";
import styles from "./Reviews.module.css";
function Reviews() {
  const [reviews] = useState([
    {
      id: 1,
      name: "Sarah M.",
      rating: 5,
      comment: `"I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations."`
    },
    {
      id: 2,
      name: "Alex K.",
      rating: 5,
      comment: `"Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions."`
    },
    {
      id: 3,
      name: "James L.",
      rating: 5,
      comment: `"As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also always on-point with the latest trends."`
    },
    {
      id: 4,
      name: "Michael B.",
      rating: 4.8,
      comment: `"The shipping is lightning fast and customer support answers immediately! The shirts fit perfectly and hold their color perfectly after washing. Standard favorite."`
    },
    {
      id: 5,
      name: "Emma R.",
      rating: 5,
      comment: `"Their denim selection is literally the best there is. True sizing, beautiful washes, and incredibly comfortable stretch texture. Absolutely love them."`
    }
  ]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const sliderRef = useRef(null);
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      handleNext();
    }, 5e3);
    return () => clearInterval(interval);
  }, [currentIndex, isHovered]);
  const maxIndex = reviews.length - 1;
  const handlePrev = () => {
    setCurrentIndex((prev) => prev === 0 ? maxIndex : prev - 1);
  };
  const handleNext = () => {
    setCurrentIndex((prev) => prev === maxIndex ? 0 : prev + 1);
  };
  const getTransformStyle = () => {
    if (!sliderRef.current) return `translateX(0px)`;
    const containerWidth = sliderRef.current.clientWidth;
    let cardWidth = containerWidth / 3;
    if (window.innerWidth <= 768) {
      cardWidth = containerWidth;
    } else if (window.innerWidth <= 1024) {
      cardWidth = containerWidth / 2;
    }
    const gap = 20;
    return `translateX(-${currentIndex * (cardWidth + gap / 3)}px)`;
  };
  const [transform, setTransform] = useState("translateX(0px)");
  useEffect(() => {
    const updateWidth = () => {
      setTransform(getTransformStyle());
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, [currentIndex]);
  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, i) => <Star key={i} size={18} className={styles.star} />);
  };
  return <section
    className={styles.section}
    onMouseEnter={() => setIsHovered(true)}
    onMouseLeave={() => setIsHovered(false)}
  >
      <div className={styles.headerRow}>
        <h2 className={styles.title}>OUR HAPPY CUSTOMERS</h2>
        <div className={styles.controls}>
          <button
    className={`${styles.arrowBtn} ${styles.arrowBtnActive}`}
    onClick={handlePrev}
    aria-label="Previous Review"
  >
            <ArrowLeft size={24} />
          </button>
          <button
    className={`${styles.arrowBtn} ${styles.arrowBtnActive}`}
    onClick={handleNext}
    aria-label="Next Review"
  >
            <ArrowRight size={24} />
          </button>
        </div>
      </div>

      <div ref={sliderRef} className={styles.sliderTrackWrapper}>
        <div
    className={styles.sliderTrack}
    style={{ transform }}
  >
          {reviews.map((review) => <div key={review.id} className={styles.reviewCard}>
              <div className={styles.stars}>
                {renderStars(review.rating)}
              </div>
              <h3 className={styles.customerName}>
                {review.name}
                <span className={styles.verifiedCheck} aria-label="Verified Customer">
                  <span style={{
    borderRadius: "50%",
    backgroundColor: "#01ab31",
    color: "#fff",
    width: "16px",
    height: "16px",
    fontSize: "10px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center"
  }}>
                    <Check size={10} strokeWidth={4} />
                  </span>
                </span>
              </h3>
              <p className={styles.comment}>{review.comment}</p>
            </div>)}
        </div>
      </div>
    </section>;
}
export {
  Reviews as default
};
