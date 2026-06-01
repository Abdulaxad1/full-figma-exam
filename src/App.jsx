import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Brands from "./components/Brands/Brands";
import ProductsList from "./components/Products/ProductsList";
import Categories from "./components/Categories/Categories";
import Reviews from "./components/Reviews/Reviews";
import Footer from "./components/Footer/Footer";
import CategoryPage from "./components/CategoryPage/CategoryPage";
import ProductDetailPage from "./components/ProductDetailPage/ProductDetailPage";
import CartPage from "./components/CartPage/CartPage";
function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [styleFilter, setStyleFilter] = useState("All");
  const [cart, setCart] = useState([]);
  useEffect(() => {
    fetch("/products.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch catalog dataset");
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching backend products:", err);
        setLoading(false);
      });
  }, []);
  const handleNavigate = (view, extra) => {
    if (view === "detail" && typeof extra === "number") {
      setSelectedProductId(extra);
    }
    if (view === "category" && typeof extra === "string") {
      setStyleFilter(extra);
    } else if (view === "category" && !extra) {
      setStyleFilter("All");
    }
    if (view !== "category") {
      setSearchQuery("");
    }
    setCurrentPage(view);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const handleSearchTrigger = (query) => {
    setSearchQuery(query);
    setStyleFilter("All");
    setCurrentPage("category");
  };
  const handleStyleSelectTrigger = (style) => {
    setStyleFilter(style);
    setCurrentPage("category");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleAddToCart = (newItem) => {
    setCart((prevCart) => {
      const duplicateIdx = prevCart.findIndex(
        (item) =>
          item.product.id === newItem.product.id &&
          item.selectedColor === newItem.selectedColor &&
          item.selectedSize === newItem.selectedSize,
      );
      if (duplicateIdx > -1) {
        const updated = [...prevCart];
        updated[duplicateIdx].quantity += newItem.quantity;
        return updated;
      }
      return [...prevCart, newItem];
    });
  };
  const handleUpdateCartQty = (index, newQty) => {
    if (newQty <= 0) {
      handleRemoveCartItem(index);
      return;
    }
    setCart((prevCart) => {
      const updated = [...prevCart];
      updated[index].quantity = newQty;
      return updated;
    });
  };
  const handleRemoveCartItem = (index) => {
    const itemToRemove = cart[index];
    if (
      itemToRemove &&
      window.confirm(
        `Are you sure you want to remove ${itemToRemove.product.name} from your cart?`,
      )
    ) {
      setCart((prevCart) => prevCart.filter((_, i) => i !== index));
    }
  };
  const newArrivals = products.slice(0, 4);
  const topSelling = products.slice(4, 8);
  const activeProduct = selectedProductId
    ? products.find((p) => p.id === selectedProductId)
    : null;
  const currentRecommendations = activeProduct
    ? products
        .filter(
          (p) =>
            p.category === activeProduct.category && p.id !== activeProduct.id,
        )
        .slice(0, 4)
    : products.slice(0, 4);
  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  return (
    <div
      style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
    >
      <Header
        onNavigate={handleNavigate}
        cartCount={cartItemsCount}
        products={products}
        onSearch={handleSearchTrigger}
      />

      <main style={{ flex: 1, position: "relative" }}>
        {loading ? (
          <div
            style={{
              padding: "120px 0",
              textAlignment: "center",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 800 }}>
              LOADING THE SHOP...
            </h2>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {currentPage === "home" && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <Hero onShopClick={() => handleNavigate("category")} />
                <Brands />

                <ProductsList
                  title="NEW ARRIVALS"
                  products={newArrivals}
                  onProductClick={(id) => handleNavigate("detail", id)}
                  onViewAllClick={() => handleNavigate("category")}
                />
                <ProductsList
                  title="TOP SELLING"
                  products={topSelling}
                  onProductClick={(id) => handleNavigate("detail", id)}
                  onViewAllClick={() => handleNavigate("category")}
                  showDivider={false}
                />

                <Categories onStyleSelect={handleStyleSelectTrigger} />
                <Reviews />
              </motion.div>
            )}

            {currentPage === "category" && (
              <motion.div
                key="category"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <CategoryPage
                  products={products}
                  onProductClick={(id) => handleNavigate("detail", id)}
                  onNavigate={handleNavigate}
                  initialStyleFilter={styleFilter}
                  initialSearchQuery={searchQuery}
                />
              </motion.div>
            )}

            {currentPage === "detail" && activeProduct && (
              <motion.div
                key="detail"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <ProductDetailPage
                  product={activeProduct}
                  recommendations={currentRecommendations}
                  onProductClick={(id) => handleNavigate("detail", id)}
                  onNavigate={handleNavigate}
                  onAddToCart={handleAddToCart}
                />
              </motion.div>
            )}

            {currentPage === "cart" && (
              <motion.div
                key="cart"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <CartPage
                  cartItems={cart}
                  onUpdateQty={handleUpdateCartQty}
                  onRemoveItem={handleRemoveCartItem}
                  onNavigate={handleNavigate}
                />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </main>

      <Footer />
    </div>
  );
}
export { App as default };
