// src/components/Products.jsx
import { useState } from "react";
import { Heart, ShoppingCart, Star, Search } from "lucide-react";
import { products, categories } from "../data/products";
import "./Products.css";

export default function Products({ onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlist, setWishlist] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const filtered = products.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <section id="products" className="products-section">
      <div className="container">
        {/* Header */}
        <div className="products-header">
          <div>
            <span className="section-tag">Our Collection</span>
            <h2 className="section-title">Shop Bamboo Essentials</h2>
            <p className="section-subtitle">
              Ten handpicked products to replace plastic from your daily life — beautifully crafted, long-lasting, and kind to the Earth.
            </p>
          </div>

          {/* Search */}
          <div className="product-search-wrap">
            <Search size={16} className="search-icon-input" />
            <input
              className="product-search"
              type="text"
              placeholder="Search products…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Category tabs */}
        <div className="category-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`cat-tab ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products grid */}
        {filtered.length === 0 ? (
          <div className="no-results">
            <span>🌿</span>
            <p>No products found. Try a different search.</p>
          </div>
        ) : (
          <div className="products-grid">
            {filtered.map((product, i) => (
              <div
                key={product.id}
                className="product-card eco-card"
                style={{ animationDelay: `${i * 0.07}s` }}
              >
                {/* Badge */}
                {product.badge && (
                  <div className={`product-badge badge-${product.badge.toLowerCase()}`}>
                    {product.badge}
                  </div>
                )}

                {/* Wishlist */}
                <button
                  className={`wishlist-btn ${wishlist.includes(product.id) ? "active" : ""}`}
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Wishlist"
                >
                  <Heart size={15} fill={wishlist.includes(product.id) ? "currentColor" : "none"} />
                </button>

                {/* Image area */}
                <div
                  className="product-image-area"
                  style={{ background: product.color }}
                  onClick={() => setSelectedProduct(product)}
                >
                  <div className="product-emoji">{product.emoji}</div>
                </div>

                {/* Info */}
                <div className="product-info">
                  <p className="product-category">{product.category}</p>
                  <h3 className="product-name" onClick={() => setSelectedProduct(product)}>
                    {product.name}
                  </h3>

                  <div className="product-rating">
                    <Star size={12} fill="var(--gold)" stroke="none" />
                    <span className="rating-num">{product.rating}</span>
                    <span className="rating-count">({product.reviews})</span>
                  </div>

                  <div className="product-footer">
                    <div className="product-price">
                      <span className="price-main">₹{product.price}</span>
                      {product.originalPrice && (
                        <span className="price-original">₹{product.originalPrice}</span>
                      )}
                    </div>
                    <button
                      className={`add-cart-btn ${!product.inStock ? "out-of-stock" : ""}`}
                      onClick={() => product.inStock && onAddToCart(product)}
                      disabled={!product.inStock}
                    >
                      {product.inStock ? (
                        <>
                          <ShoppingCart size={13} /> Add
                        </>
                      ) : (
                        "Sold Out"
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProduct(null)}>✕</button>
            <div className="modal-image" style={{ background: selectedProduct.color }}>
              <span className="modal-emoji">{selectedProduct.emoji}</span>
            </div>
            <div className="modal-content">
              <span className="section-tag">{selectedProduct.category}</span>
              <h2 className="modal-title">{selectedProduct.name}</h2>
              <div className="product-rating" style={{ marginBottom: 12 }}>
                <Star size={14} fill="var(--gold)" stroke="none" />
                <span className="rating-num">{selectedProduct.rating}</span>
                <span className="rating-count">({selectedProduct.reviews} reviews)</span>
              </div>
              <p className="modal-desc">{selectedProduct.description}</p>
              <h4 className="specs-title">Specifications</h4>
              <ul className="specs-list">
                {selectedProduct.specs.map((s) => (
                  <li key={s}>✓ {s}</li>
                ))}
              </ul>
              <div className="modal-footer">
                <div className="product-price">
                  <span className="price-main" style={{ fontSize: "1.5rem" }}>₹{selectedProduct.price}</span>
                  {selectedProduct.originalPrice && (
                    <span className="price-original">₹{selectedProduct.originalPrice}</span>
                  )}
                </div>
                <button
                  className="btn-primary"
                  onClick={() => {
                    if (selectedProduct.inStock) {
                      onAddToCart(selectedProduct);
                      setSelectedProduct(null);
                    }
                  }}
                  disabled={!selectedProduct.inStock}
                >
                  <ShoppingCart size={16} />
                  {selectedProduct.inStock ? "Add to Cart" : "Out of Stock"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
