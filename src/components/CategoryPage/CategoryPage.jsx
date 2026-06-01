import { useState, useEffect } from "react";
import { ChevronRight, Sliders, X, Check } from "lucide-react";
import ProductCard from "../ProductCard/ProductCard";
import styles from "./CategoryPage.module.css";
function CategoryPage({
  products,
  onProductClick,
  onNavigate,
  initialStyleFilter = "All",
  initialSearchQuery = ""
}) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedStyle, setSelectedStyle] = useState(initialStyleFilter);
  const [maxPrice, setMaxPrice] = useState(200);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [sortBy, setSortBy] = useState("Most Popular");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  useEffect(() => {
    if (initialStyleFilter) {
      setSelectedStyle(initialStyleFilter);
    }
  }, [initialStyleFilter]);
  const colorOptions = [
    { name: "Green", hex: "#01c437" },
    { name: "Red", hex: "#ff0000" },
    { name: "Yellow", hex: "#ffea00" },
    { name: "Orange", hex: "#ff7e00" },
    { name: "Light Blue", hex: "#00d4ff" },
    { name: "Blue", hex: "#0012ff" },
    { name: "Purple", hex: "#9a00ff" },
    { name: "Pink", hex: "#ff00b1" },
    { name: "White", hex: "#ffffff" },
    { name: "Black", hex: "#000000" }
  ];
  const sizeOptions = ["XS-Small", "X-Small", "Small", "Medium", "Large", "X-Large", "XX-Large", "3X-Large", "4X-Large"];
  const categoryOptions = ["All", "T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"];
  const styleOptions = ["All", "Casual", "Formal", "Party", "Gym"];
  const filteredProducts = products.filter((product) => {
    if (selectedCategory !== "All" && product.category.toLowerCase() !== selectedCategory.toLowerCase().replace("s", "")) {
      const singularCat = selectedCategory.replace(/s$/i, "").toLowerCase();
      if (product.category.toLowerCase() !== singularCat) return false;
    }
    if (selectedStyle !== "All" && product.dressStyle !== selectedStyle) {
      return false;
    }
    if (product.price > maxPrice) {
      return false;
    }
    if (selectedColor) {
      const hexLower = selectedColor.toLowerCase();
      const match = product.colors.some((c) => c.toLowerCase() === hexLower);
      if (!match) return false;
    }
    if (selectedSize) {
      const match = product.sizes.some((s) => s.toLowerCase().includes(selectedSize.split("-")[0].toLowerCase()));
      if (!match) return false;
    }
    if (initialSearchQuery) {
      const q = initialSearchQuery.toLowerCase();
      const matchesSearch = product.name.toLowerCase().includes(q) || product.category.toLowerCase().includes(q) || product.description.toLowerCase().includes(q);
      if (!matchesSearch) return false;
    }
    return true;
  });
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "Price: Low to High") {
      return a.price - b.price;
    } else if (sortBy === "Price: High to Low") {
      return b.price - a.price;
    } else if (sortBy === "Top Rated") {
      return b.rating - a.rating;
    }
    return b.rating - a.rating;
  });
  const itemsPerPage = 9;
  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / itemsPerPage));
  const currentProducts = sortedProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const resetAllFilters = () => {
    setSelectedCategory("All");
    setSelectedStyle("All");
    setMaxPrice(200);
    setSelectedColor("");
    setSelectedSize("");
    setCurrentPage(1);
  };
  const renderFilterSidebar = (isMobile = false) => {
    return <div className={`${styles.sidebar} ${isMobile && isMobileFilterOpen ? styles.sidebarMobileOpen : ""}`}>
        <div className={styles.sidebarHeader}>
          <span className={styles.sidebarTitle}>Filters</span>
          {isMobile ? <button onClick={() => setIsMobileFilterOpen(false)}>
              <X size={24} />
            </button> : <Sliders size={20} style={{ opacity: 0.7 }} />}
        </div>

        {
    }
        <div className={styles.filterSection}>
          <ul className={styles.optionsList}>
            {categoryOptions.map((cat) => <li
      key={cat}
      className={`${styles.optionItem} ${selectedCategory === cat ? styles.optionItemActive : ""}`}
      onClick={() => {
        setSelectedCategory(cat);
        setCurrentPage(1);
      }}
    >
                {cat}
                <ChevronRight size={16} style={{ opacity: 0.5 }} />
              </li>)}
          </ul>
        </div>

        {
    }
        <div className={styles.filterSection}>
          <h4 className={styles.sectionTitle}>Price</h4>
          <div className={styles.sliderContainer}>
            <div className={styles.rangeTrack}>
              {
    }
              <div
      className={styles.rangeBar}
      style={{ left: "0%", width: `${maxPrice / 200 * 100}%` }}
    />
            </div>
            <input
      type="range"
      min="50"
      max="200"
      value={maxPrice}
      onChange={(e) => {
        setMaxPrice(parseInt(e.target.value));
        setCurrentPage(1);
      }}
      className={styles.sliderInput}
    />
            <div className={styles.rangeValue}>
              <span>$50</span>
              <span>${maxPrice}</span>
            </div>
          </div>
        </div>

        {
      /* Colors Section */
    }
        <div className={styles.filterSection}>
          <h4 className={styles.sectionTitle}>Colors</h4>
          <div className={styles.colorsGrid}>
            {colorOptions.map((color) => {
      const isActive = selectedColor === color.hex;
      const isWhite = color.hex === "#ffffff";
      return <div
        key={color.name}
        className={`${styles.colorDot} ${isActive ? styles.colorDotActive : ""}`}
        style={{ backgroundColor: color.hex, borderColor: isWhite ? "#00000030" : color.hex }}
        onClick={() => {
          setSelectedColor(isActive ? "" : color.hex);
          setCurrentPage(1);
        }}
        title={color.name}
      >
                  {isActive && <Check size={14} color={isWhite ? "#000000" : "#ffffff"} strokeWidth={4} />}
                </div>;
    })}
          </div>
        </div>

        {
      /* Sizes Section */
    }
        <div className={styles.filterSection}>
          <h4 className={styles.sectionTitle}>Size</h4>
          <div className={styles.sizesGrid}>
            {sizeOptions.map((size) => {
      const isActive = selectedSize === size;
      return <button
        key={size}
        className={`${styles.sizeBtn} ${isActive ? styles.sizeBtnActive : ""}`}
        onClick={() => {
          setSelectedSize(isActive ? "" : size);
          setCurrentPage(1);
        }}
      >
                  {size.replace("-Small", "").replace("X-L", "XL")}
                </button>;
    })}
          </div>
        </div>

        {
      /* Dress Style Section */
    }
        <div className={styles.filterSection}>
          <h4 className={styles.sectionTitle}>Dress Style</h4>
          <ul className={styles.optionsList}>
            {styleOptions.map((style) => <li
      key={style}
      className={`${styles.optionItem} ${selectedStyle === style ? styles.optionItemActive : ""}`}
      onClick={() => {
        setSelectedStyle(style);
        setCurrentPage(1);
      }}
    >
                {style}
                <ChevronRight size={16} style={{ opacity: 0.5 }} />
              </li>)}
          </ul>
        </div>

        <button
      className={styles.applyBtn}
      onClick={() => {
        resetAllFilters();
        setIsMobileFilterOpen(false);
      }}
    >
          Reset All Filters
        </button>
      </div>;
  };
  return <div className={styles.container}>
      {
    /* Dynamic Breadcrumbs */
  }
      <nav className={styles.breadcrumb}>
        <span style={{ cursor: "pointer" }} onClick={() => onNavigate("home")}>Home</span>
        <ChevronRight size={14} />
        <span style={{ cursor: "pointer" }} onClick={() => onNavigate("category")}>Shop</span>
        <ChevronRight size={14} />
        <span className={styles.breadcrumbActive}>{selectedStyle === "All" ? "Casual" : selectedStyle}</span>
      </nav>

      <div className={styles.layout}>
        {
    /* Desktop Sidebar Filters */
  }
        {renderFilterSidebar(false)}

        {
    /* Mobile slide-up filters drawer */
  }
        {isMobileFilterOpen && renderFilterSidebar(true)}

        {
    /* Catalog Main Body */
  }
        <div>
          <div className={styles.catalogHeader}>
            <h2 className={styles.catalogTitle}>
              {selectedStyle === "All" ? "All Fashion" : selectedStyle}
              {initialSearchQuery && <span style={{ fontSize: "18px", fontWeight: "normal", color: "gray" }}> (Searching: "{initialSearchQuery}")</span>}
            </h2>
            
            <div className={styles.catalogMeta}>
              <span>Showing {currentProducts.length === 0 ? 0 : 1}-{currentProducts.length} of {filteredProducts.length} Products</span>
              
              <div className={styles.sortDropdown}>
                <span>Sort by:</span>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option>Most Popular</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Top Rated</option>
                </select>
              </div>

              {
    /* Collapsible Mobile button */
  }
              <button
    className={styles.mobileFilterToggle}
    onClick={() => setIsMobileFilterOpen(true)}
    aria-label="Filter"
  >
                <Sliders size={20} />
              </button>
            </div>
          </div>

          {
    /* Grid Layout of Cards */
  }
          <div className={styles.productsGrid}>
            {currentProducts.length > 0 ? currentProducts.map((product) => <ProductCard
    key={product.id}
    product={product}
    onClick={onProductClick}
  />) : <div className={styles.noProducts}>
                <h3>No clothing items match your filters.</h3>
                <p style={{ marginTop: "12px", fontSize: "14px" }}>Try resetting or easing the slider prices.</p>
              </div>}
          </div>

          {
    /* Catalog Pagination Footer */
  }
          {totalPages > 1 && <div className={styles.pagination}>
              <button
    disabled={currentPage === 1}
    onClick={() => setCurrentPage((p) => p - 1)}
    className={styles.pagBtn}
  >
                Previous
              </button>

              <div className={styles.pageNumbers}>
                {Array.from({ length: totalPages }).map((_, idx) => {
    const pagNum = idx + 1;
    return <button
      key={pagNum}
      className={`${styles.pageNum} ${currentPage === pagNum ? styles.pageNumActive : ""}`}
      onClick={() => setCurrentPage(pagNum)}
    >
                      {pagNum}
                    </button>;
  })}
              </div>

              <button
    disabled={currentPage === totalPages}
    onClick={() => setCurrentPage((p) => p + 1)}
    className={styles.pagBtn}
  >
                Next
              </button>
            </div>}
        </div>
      </div>
    </div>;
}
export {
  CategoryPage as default
};
