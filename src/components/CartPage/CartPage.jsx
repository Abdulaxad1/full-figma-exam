import { useState } from "react";
import { Trash2, ArrowRight, Tag, ChevronRight } from "lucide-react";
import styles from "./CartPage.module.css";
function CartPage({ cartItems, onUpdateQty, onRemoveItem, onNavigate }) {
  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0.2);
  const [promoSuccess, setPromoSuccess] = useState(false);
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0,
  );
  const discountAmt = parseFloat((subtotal * appliedDiscount).toFixed(2));
  const deliveryFee = subtotal > 300 || subtotal === 0 ? 0 : 15;
  const totalPrice = parseFloat(
    (subtotal - discountAmt + deliveryFee).toFixed(2),
  );
  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === "SHOP20") {
      setAppliedDiscount(0.2);
      setPromoSuccess(true);
      alert("Promo code SHOP20 applied: 20% discount added successfully!");
    } else {
      alert('Invalid code! Try "SHOP20" for a 20% launch discount.');
    }
  };
  const getColorName = (hex) => {
    switch (hex.toLowerCase()) {
      case "#1c1d21":
      case "#111111":
      case "#111827":
      case "#000000":
        return "Black";
      case "#2b4c7e":
      case "#4f709c":
      case "#0284c7":
        return "Blue";
      case "#a31d1d":
      case "#ff0000":
        return "Red";
      case "#e05315":
      case "#d97706":
        return "Orange";
      case "#2e5a44":
        return "Green";
      case "#f8fafc":
      case "#ffffff":
        return "White";
      default:
        return "Custom";
    }
  };
  return (
    <div className={styles.container}>
      <nav className={styles.breadcrumb}>
        <span style={{ cursor: "pointer" }} onClick={() => onNavigate("home")}>
          Home
        </span>
        <ChevronRight size={14} />
        <span className={styles.breadcrumbActive}>Cart</span>
      </nav>

      <h1 className={styles.title}>YOUR CART</h1>

      <div className={styles.layout}>
        {cartItems.length > 0 ? (
          <>
            {}
            <div className={styles.itemsListCard}>
              {cartItems.map((item, idx) => {
                const colorLabel = getColorName(item.selectedColor);
                return (
                  <div key={idx} className={styles.cartItem}>
                    <div className={styles.itemImgWrapper}>
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className={styles.itemImg}
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className={styles.itemDetails}>
                      <div className={styles.detailsHeader}>
                        <h2 className={styles.itemName}>{item.product.name}</h2>
                        <button
                          className={styles.removeBtn}
                          onClick={() => onRemoveItem(idx)}
                          aria-label="Remove item"
                        >
                          <Trash2 size={22} />
                        </button>
                      </div>

                      <div className={styles.specs}>
                        <span className={styles.specLabel}>
                          Size:{" "}
                          <span className={styles.specValue}>
                            {item.selectedSize}
                          </span>
                        </span>
                        <span className={styles.specLabel}>
                          Color:{" "}
                          <span className={styles.specValue}>{colorLabel}</span>
                          <span
                            className={styles.colorIndicator}
                            style={{ backgroundColor: item.selectedColor }}
                          />
                        </span>
                      </div>

                      <div className={styles.detailsPriceRow}>
                        <span className={styles.itemPrice}>
                          ${item.product.price}
                        </span>

                        <div className={styles.qtySelector}>
                          <button
                            className={styles.qtyBtn}
                            onClick={() => onUpdateQty(idx, item.quantity - 1)}
                            aria-label="Decrease"
                          >
                            -
                          </button>
                          <span className={styles.qtyVal}>{item.quantity}</span>
                          <button
                            className={styles.qtyBtn}
                            onClick={() => onUpdateQty(idx, item.quantity + 1)}
                            aria-label="Increase"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {}
            <div className={styles.summaryCard}>
              <h2 className={styles.summaryTitle}>Order Summary</h2>

              <div className={styles.summaryRow}>
                <span className={styles.rowLabel}>Subtotal</span>
                <span className={styles.rowValue}>${subtotal.toFixed(2)}</span>
              </div>

              <div className={styles.summaryRow}>
                <span className={styles.rowLabel}>
                  Discount (-{(appliedDiscount * 100).toFixed(0)}%)
                </span>
                <span className={`${styles.rowValue} ${styles.discountValue}`}>
                  -${discountAmt.toFixed(2)}
                </span>
              </div>

              <div className={styles.summaryRow}>
                <span className={styles.rowLabel}>Delivery Fee</span>
                <span className={styles.rowValue}>
                  {deliveryFee === 0 ? "Free" : `$${deliveryFee.toFixed(2)}`}
                </span>
              </div>

              <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>

              {}
              <form
                onSubmit={handleApplyPromo}
                className={styles.promoContainer}
              >
                <div className={styles.promoInputWrapper}>
                  <Tag size={20} className={styles.promoIcon} />
                  <input
                    type="text"
                    placeholder="Add promo code"
                    className={styles.promoInput}
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                  />
                </div>
                <button type="submit" className={styles.applyBtn}>
                  Apply
                </button>
              </form>

              <button
                className={styles.checkoutBtn}
                onClick={() =>
                  alert(
                    `Proceeding to checkout with $${totalPrice.toFixed(2)} under secure SSL channel.`,
                  )
                }
              >
                Go to Checkout <ArrowRight size={20} />
              </button>
            </div>
          </>
        ) : (
          <div className={styles.emptyCart}>
            <h2>You haven't added anything to your cart.</h2>
            <p style={{ color: "gray", marginTop: "12px", fontSize: "16px" }}>
              Let's explore our premium catalog to build your signature look!
            </p>
            <button
              className={styles.shopNowBtn}
              onClick={() => onNavigate("category")}
            >
              Shop Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
export { CartPage as default };
