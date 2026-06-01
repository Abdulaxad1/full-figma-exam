import { useState, useRef, useEffect } from "react";
import { Search, ShoppingCart, User, Menu, X, ChevronDown } from "lucide-react";
import styles from "./Header.module.css";
function Header({ onNavigate, cartCount, products, onSearch }) {
  const [showPromo, setShowPromo] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef(null);
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    setShowDropdown(value.length > 0);
  };
  const handleSelectProduct = (productId) => {
    setSearchQuery("");
    setShowDropdown(false);
    onNavigate("detail", productId);
  };
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      onSearch(searchQuery);
      setShowDropdown(false);
    }
  };
  const filteredSuggestions = searchQuery.trim() ? products.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase())) : [];
  return <div id="app-header" className={styles.headerContainer}>
      {showPromo && <div className={styles.promoBar}>
          <span>Sign up and get 20% off to your first order. <a href="#" onClick={(e) => {
    e.preventDefault();
    onNavigate("category");
  }}>Sign Up Now</a></span>
          <button className={styles.closePromo} onClick={() => setShowPromo(false)} aria-label="Close Promo">
            <X size={16} />
          </button>
        </div>}

      <header className={styles.header}>
        <div className={styles.mobileMenuBtn} onClick={() => setIsMenuOpen(true)}>
          <Menu size={24} />
        </div>

        <div className={styles.logo} onClick={() => onNavigate("home")}>
          SHOP.CO
        </div>

        <nav className={styles.nav}>
          <span className={styles.navLink} onClick={() => onNavigate("category")}>
            Shop <ChevronDown size={14} />
          </span>
          <span className={styles.navLink} onClick={() => onNavigate("category")}>On Sale</span>
          <span className={styles.navLink} onClick={() => onNavigate("category")}>New Arrivals</span>
          <span className={styles.navLink} onClick={() => onNavigate("category")}>Brands</span>
        </nav>

        <div ref={searchRef} className={styles.searchContainer}>
          <div className={styles.searchWrapper}>
            <Search size={20} className={styles.searchIcon} />
            <input
    type="text"
    placeholder="Search for products..."
    className={styles.searchInput}
    value={searchQuery}
    onChange={handleSearchChange}
    onKeyDown={handleKeyPress}
    onFocus={() => searchQuery.length > 0 && setShowDropdown(true)}
  />
          </div>

          {showDropdown && filteredSuggestions.length > 0 && <div className={styles.searchResultsDropdown}>
              {filteredSuggestions.map((product) => <div
    key={product.id}
    className={styles.searchResultItem}
    onClick={() => handleSelectProduct(product.id)}
  >
                  <img src={product.image} alt={product.name} className={styles.searchResultImg} referrerPolicy="no-referrer" />
                  <div className={styles.searchResultInfo}>
                    <span className={styles.searchResultTitle}>{product.name}</span>
                    <span className={styles.searchResultPrice}>${product.price}</span>
                  </div>
                </div>)}
            </div>}
        </div>

        <div className={styles.actions}>
          <button className={styles.actionBtn} onClick={() => onNavigate("cart")} aria-label="Cart">
            <ShoppingCart size={24} />
            {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
          </button>
          <button className={styles.actionBtn} aria-label="Account">
            <User size={24} />
          </button>
        </div>
      </header>

      {
    /* Mobile Drawer Navigation */
  }
      {isMenuOpen && <>
          <div className={styles.mobileDrawerOverlay} onClick={() => setIsMenuOpen(false)} />
          <div className={`${styles.mobileDrawer} ${isMenuOpen ? styles.mobileDrawerActive : ""}`}>
            <div className={styles.drawerHeader}>
              <div className={styles.logo} onClick={() => {
    onNavigate("home");
    setIsMenuOpen(false);
  }}>
                SHOP.CO
              </div>
              <button className={styles.drawerCloseBtn} onClick={() => setIsMenuOpen(false)}>
                <X size={24} />
              </button>
            </div>
            <div className={styles.drawerNav}>
              <span className={styles.drawerLink} onClick={() => {
    onNavigate("category");
    setIsMenuOpen(false);
  }}>Shop</span>
              <span className={styles.drawerLink} onClick={() => {
    onNavigate("category");
    setIsMenuOpen(false);
  }}>On Sale</span>
              <span className={styles.drawerLink} onClick={() => {
    onNavigate("category");
    setIsMenuOpen(false);
  }}>New Arrivals</span>
              <span className={styles.drawerLink} onClick={() => {
    onNavigate("category");
    setIsMenuOpen(false);
  }}>Brands</span>
            </div>
          </div>
        </>}
    </div>;
}
export {
  Header as default
};
