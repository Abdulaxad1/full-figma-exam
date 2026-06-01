import { useState } from "react";
import { Mail, Twitter, Facebook, Instagram, Github } from "lucide-react";
import styles from "./Footer.module.css";
function Footer() {
  const [email, setEmail] = useState("");
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      alert(`Thank you for subscribing! We'll send updates to ${email}`);
      setEmail("");
    }
  };
  return <footer className={styles.container}>
      {
    /* FLOATING TOP NEWSLETTER BLOCK */
  }
      <div className={styles.newsletterCard}>
        <h2 className={styles.newsletterHeading}>
          STAY UPTO DATE ABOUT OUR LATEST OFFERS
        </h2>
        <form className={styles.newsletterForm} onSubmit={handleSubscribe}>
          <div className={styles.inputWrapper}>
            <Mail size={20} className={styles.inputIcon} />
            <input
    type="email"
    placeholder="Enter your email address"
    className={styles.inputField}
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    required
  />
          </div>
          <button type="submit" className={styles.subscribeBtn}>
            Subscribe to Newsletter
          </button>
        </form>
      </div>

      <div className={styles.footerContent}>
        <div className={styles.linksGrid}>
          {
    /* Logo Column */
  }
          <div className={styles.brandCol}>
            <div className={styles.logo}>SHOP.CO</div>
            <p className={styles.brandDesc}>
              We have clothes that suits your style and which you're proud to wear. From
              women to men.
            </p>
            <div className={styles.socialRow}>
              <a href="#" className={styles.socialIcon} aria-label="Twitter">
                <Twitter size={16} />
              </a>
              <a href="#" className={styles.socialIcon} aria-label="Facebook">
                <Facebook size={16} />
              </a>
              <a href="#" className={styles.socialIcon} aria-label="Instagram">
                <Instagram size={16} />
              </a>
              <a href="#" className={styles.socialIcon} aria-label="Github">
                <Github size={16} />
              </a>
            </div>
          </div>

          {
    /* Directory Column 1: Company */
  }
          <div className={styles.linksCol}>
            <h4 className={styles.colHeading}>Company</h4>
            <ul className={styles.colList}>
              <li><a href="#" className={styles.linkItem}>About</a></li>
              <li><a href="#" className={styles.linkItem}>Features</a></li>
              <li><a href="#" className={styles.linkItem}>Works</a></li>
              <li><a href="#" className={styles.linkItem}>Career</a></li>
            </ul>
          </div>

          {
    /* Directory Column 2: Help */
  }
          <div className={styles.linksCol}>
            <h4 className={styles.colHeading}>Help</h4>
            <ul className={styles.colList}>
              <li><a href="#" className={styles.linkItem}>Customer Support</a></li>
              <li><a href="#" className={styles.linkItem}>Delivery Details</a></li>
              <li><a href="#" className={styles.linkItem}>Terms & Conditions</a></li>
              <li><a href="#" className={styles.linkItem}>Privacy Policy</a></li>
            </ul>
          </div>

          {
    /* Directory Column 3: FAQ */
  }
          <div className={styles.linksCol}>
            <h4 className={styles.colHeading}>FAQ</h4>
            <ul className={styles.colList}>
              <li><a href="#" className={styles.linkItem}>Account</a></li>
              <li><a href="#" className={styles.linkItem}>Manage Deliveries</a></li>
              <li><a href="#" className={styles.linkItem}>Orders</a></li>
              <li><a href="#" className={styles.linkItem}>Payments</a></li>
            </ul>
          </div>

          {
    /* Directory Column 4: Resources */
  }
          <div className={styles.linksCol}>
            <h4 className={styles.colHeading}>Resources</h4>
            <ul className={styles.colList}>
              <li><a href="#" className={styles.linkItem}>Free eBooks</a></li>
              <li><a href="#" className={styles.linkItem}>Development Tutorial</a></li>
              <li><a href="#" className={styles.linkItem}>How to - Blog</a></li>
              <li><a href="#" className={styles.linkItem}>Youtube Playlist</a></li>
            </ul>
          </div>
        </div>

        {
    /* BOTTOM SECTION */
  }
        <div className={styles.bottomRow}>
          <span className={styles.copyright}>
            Shop.co © 2000-2023, All Rights Reserved
          </span>
          <div className={styles.payments}>
            {
    /* Payment badges styled like Figma */
  }
            <div className={styles.payBadge}>
              <span style={{ fontFamily: "sans-serif", fontWeight: "bold", fontStyle: "italic", color: "#0A3188", fontSize: "14px" }}>VISA</span>
            </div>
            <div className={styles.payBadge}>
              <span style={{ fontFamily: "sans-serif", fontWeight: "800", color: "#EB001B", fontSize: "14px" }}>MC</span>
            </div>
            <div className={styles.payBadge}>
              <span style={{ fontFamily: "sans-serif", fontWeight: "bold", fontStyle: "italic", color: "#0079C1", fontSize: "14px" }}>PayPal</span>
            </div>
            <div className={styles.payBadge}>
              <span style={{ fontFamily: "sans-serif", fontWeight: "600", color: "#000", fontSize: "14px" }}> Pay</span>
            </div>
            <div className={styles.payBadge}>
              <span style={{ fontFamily: "sans-serif", fontWeight: "700", color: "#4285F4", fontSize: "14px" }}>G Pay</span>
            </div>
          </div>
        </div>
      </div>
    </footer>;
}
export {
  Footer as default
};
