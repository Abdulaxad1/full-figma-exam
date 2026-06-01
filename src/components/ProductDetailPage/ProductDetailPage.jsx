import { useState, useEffect } from "react";
import { Star, StarHalf, ChevronRight, Check, Plus, Minus } from "lucide-react";
import ProductsList from "../Products/ProductsList";
import styles from "./ProductDetailPage.module.css";
function ProductDetailPage({
  product,
  recommendations,
  onProductClick,
  onNavigate,
  onAddToCart
}) {
  const [activeImg, setActiveImg] = useState(product.image);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "Medium");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("reviews");
  useEffect(() => {
    setActiveImg(product.image);
    setSelectedColor(product.colors[0]);
    setSelectedSize(product.sizes[0] || "Medium");
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [product]);
  const handleQtyMinus = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };
  const handleQtyPlus = () => {
    setQuantity(quantity + 1);
  };
  const handleAddToCartSubmit = () => {
    onAddToCart({
      product,
      quantity,
      selectedColor,
      selectedSize
    });
    alert(`Added ${quantity}x ${product.name} (Size: ${selectedSize}) to your cart!`);
  };
  const renderStars = (ratingVal) => {
    const stars = [];
    const absoluteValue = Math.floor(ratingVal);
    const hasHalf = ratingVal % 1 !== 0;
    for (let i = 1; i <= 5; i++) {
      if (i <= absoluteValue) {
        stars.push(<Star key={i} size={18} className={styles.starFilled} />);
      } else if (i === absoluteValue + 1 && hasHalf) {
        stars.push(<StarHalf key={i} size={18} className={styles.starFilled} />);
      } else {
        stars.push(<Star key={i} size={18} className={styles.starEmpty} />);
      }
    }
    return stars;
  };
  const matchingReviews = [
    {
      id: 1,
      name: "Samantha D.",
      rating: 5,
      comment: `"I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to shirt."`,
      date: "August 14, 2023"
    },
    {
      id: 2,
      name: "Alex M.",
      rating: 4,
      comment: `"This t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I'm quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me."`,
      date: "August 15, 2023"
    },
    {
      id: 3,
      name: "Ethan R.",
      rating: 4.5,
      comment: `"This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can see the designer's touch in every aspect of this shirt."`,
      date: "August 16, 2023"
    },
    {
      id: 4,
      name: "Olivia P.",
      rating: 5,
      comment: `"As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear. It's evident that the designer poured their creativity into making this t-shirt stand out."`,
      date: "August 17, 2023"
    },
    {
      id: 5,
      name: "Liam K.",
      rating: 5,
      comment: `"This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer's skill. It's like wearing a piece of art that reflects my passion for both design and fashion."`,
      date: "August 18, 2023"
    },
    {
      id: 6,
      name: "Ava H.",
      rating: 4.5,
      comment: `"I'm not just wearing a t-shirt; I'm wearing a piece of design philosophy. The intricate details and thoughtful layout of the design make this shirt a conversation starter."`,
      date: "August 19, 2023"
    }
  ];
  const productImages = product.images && product.images.length >= 3 ? product.images : [product.image, product.image, product.image];
  return <div className={styles.container}>
      {
    /* Breadcrumb row */
  }
      <nav className={styles.breadcrumb}>
        <span style={{ cursor: "pointer" }} onClick={() => onNavigate("home")}>Home</span>
        <ChevronRight size={14} />
        <span style={{ cursor: "pointer" }} onClick={() => onNavigate("category")}>Shop</span>
        <ChevronRight size={14} />
        <span style={{ cursor: "pointer" }} onClick={() => onNavigate("category")}>{product.category}</span>
        <ChevronRight size={14} />
        <span className={styles.breadcrumbActive}>{product.name}</span>
      </nav>

      {
    /* Main Column Grid layout */
  }
      <div className={styles.productLayout}>
        <div className={styles.imagesCol}>
          {
    /* Left Thumbnails Slider column */
  }
          <div className={styles.thumbnailsList}>
            {productImages.map((imgUrl, index) => <div
    key={index}
    className={`${styles.thumbWrapper} ${activeImg === imgUrl ? styles.thumbActive : ""}`}
    onClick={() => setActiveImg(imgUrl)}
  >
                <img src={imgUrl} alt={`${product.name} model preview ${index}`} className={styles.thumbImg} referrerPolicy="no-referrer" />
              </div>)}
          </div>

          {
    /* Large Main Box preview */
  }
          <div className={styles.mainImageWrapper}>
            <img src={activeImg} alt={product.name} className={styles.mainImg} referrerPolicy="no-referrer" />
          </div>
        </div>

        {
    /* Right Product Details Column */
  }
        <div className={styles.infoCol}>
          <h1 className={styles.prodTitle}>{product.name}</h1>

          <div className={styles.ratingRow}>
            <div className={styles.stars}>{renderStars(product.rating)}</div>
            <span className={styles.ratingText}>
              {product.rating}
              <span style={{ color: "gray", fontSize: "14px" }}>/5</span>
            </span>
          </div>

          <div className={styles.priceRow}>
            <span>${product.price}</span>
            {product.originalPrice && <span className={styles.originalPrice}>${product.originalPrice}</span>}
            {product.discount && <span className={styles.discountBadge}>{product.discount}</span>}
          </div>

          <p className={styles.description}>{product.description}</p>

          {
    /* Select Colors Section */
  }
          <div className={styles.optionsSection}>
            <span className={styles.sectionLabel}>Select Colors</span>
            <div className={styles.colorsList}>
              {product.colors.map((colorHex) => {
    const isActive = selectedColor === colorHex;
    const isWhite = colorHex === "#ffffff" || colorHex === "#FFFFFF";
    return <div
      key={colorHex}
      className={`${styles.colorChoice} ${isActive ? styles.colorActive : ""}`}
      style={{ backgroundColor: colorHex, borderColor: isWhite ? "#00000030" : colorHex }}
      onClick={() => setSelectedColor(colorHex)}
      aria-label={`Select Color ${colorHex}`}
    >
                    {isActive && <Check size={16} color={isWhite ? "#000" : "#fff"} strokeWidth={3} />}
                  </div>;
  })}
            </div>
          </div>

          {
    /* Choose Size Section */
  }
          <div className={styles.optionsSection}>
            <span className={styles.sectionLabel}>Choose Size</span>
            <div className={styles.sizesList}>
              {product.sizes.map((size) => {
    const isActive = selectedSize === size;
    return <button
      key={size}
      className={`${styles.sizeChoice} ${isActive ? styles.sizeActive : ""}`}
      onClick={() => setSelectedSize(size)}
    >
                    {size}
                  </button>;
  })}
            </div>
          </div>

          {
    /* Quantity and CTA Button */
  }
          <div className={styles.actionRow}>
            <div className={styles.quantitySelector}>
              <button className={styles.quantityBtn} onClick={handleQtyMinus} aria-label="Decrease quantity">
                <Minus size={16} />
              </button>
              <span className={styles.quantityValue}>{quantity}</span>
              <button className={styles.quantityBtn} onClick={handleQtyPlus} aria-label="Increase quantity">
                <Plus size={16} />
              </button>
            </div>

            <button className={styles.addToCartBtn} onClick={handleAddToCartSubmit}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {
    /* Tabs navigation below layout */
  }
      <div className={styles.tabsContainer}>
        <div
    className={`${styles.tab} ${activeTab === "details" ? styles.tabActive : ""}`}
    onClick={() => setActiveTab("details")}
  >
          Product Details
        </div>
        <div
    className={`${styles.tab} ${activeTab === "reviews" ? styles.tabActive : ""}`}
    onClick={() => setActiveTab("reviews")}
  >
          Rating & Reviews
        </div>
        <div
    className={`${styles.tab} ${activeTab === "faqs" ? styles.tabActive : ""}`}
    onClick={() => setActiveTab("faqs")}
  >
          FAQs
        </div>
      </div>

      {
    /* Tab Panels */
  }
      {activeTab === "details" && <div className={styles.detailsTabPane}>
          <h3>Product Specifications & Features</h3>
          <ul className={styles.detailsList}>
            <li>100% Fine Organic Cotton fabric build</li>
            <li>Premium durability flatlock double-reinforced structural stitching</li>
            <li>Soft, pre-shrunk combed knit comfort fit structure</li>
            <li>Eco-safe, high-definition direct-to-garment visual prints</li>
            <li>Made in ethical sustainable wind-powered locations</li>
          </ul>
        </div>}

      {activeTab === "faqs" && <div className={styles.detailsTabPane}>
          <h3>Frequently Asked Questions</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "12px" }}>
            <p><strong>Q: What are the shipping times?</strong><br />A: Domestic deliveries take 2-4 business days. International routing averages 7-10 business days.</p>
            <p><strong>Q: How does the sizing scale run?</strong><br />A: Our fashion parameters scale exactly to global standards. Take your traditional regular sizes safely!</p>
          </div>
        </div>}

      {activeTab === "reviews" && <div>
          <div className={styles.reviewsTabHeader}>
            <h3 className={styles.reviewsTitle}>
              All Reviews
              <span className={styles.reviewsTitleCount}>(451)</span>
            </h3>

            <div className={styles.reviewsTabActions}>
              <select className={styles.reviewsSortBtn} defaultValue="Latest">
                <option>Latest</option>
                <option>Most Helpful</option>
                <option>Highest Rated</option>
              </select>
              <button className={styles.writeReviewBtn}>Write a Review</button>
            </div>
          </div>

          <div className={styles.reviewsGrid}>
            {matchingReviews.map((rev) => <div key={rev.id} className={styles.reviewItemCard}>
                <div style={{ display: "flex", gap: "2px", color: "#ffc209" }}>
                  {renderStars(rev.rating)}
                </div>
                <h4 className={styles.reviewsTitle} style={{ fontSize: "18px", marginTop: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                  {rev.name}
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
                </h4>
                <p className={styles.reviewText}>{rev.comment}</p>
                <span className={styles.reviewDate}>Posted on {rev.date}</span>
              </div>)}
          </div>

          <button className={styles.loadMoreBtn}>Load More Reviews</button>
        </div>}

      {
    /* YOU MIGHT ALSO LIKE recommendations row */
  }
      <div style={{ marginTop: "80px" }}>
        <ProductsList
    title="YOU MIGHT ALSO LIKE"
    products={recommendations}
    onProductClick={onProductClick}
    onViewAllClick={() => onNavigate("category")}
    showDivider={false}
  />
      </div>
    </div>;
}
export {
  ProductDetailPage as default
};
