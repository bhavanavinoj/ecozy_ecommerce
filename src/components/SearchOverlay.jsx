// src/components/SearchOverlay.jsx
import { useState } from "react";
import { Search, X } from "lucide-react";
import { products } from "../data/products";
import "./SearchOverlay.css";

export default function SearchOverlay({ onClose, onAddToCart }) {
  const [q, setQ] = useState("");

  const results = q.length >= 2
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(q.toLowerCase()) ||
          p.category.toLowerCase().includes(q.toLowerCase()) ||
          p.description.toLowerCase().includes(q.toLowerCase())
      )
    : [];

  return (
    <div className="search-overlay" onClick={onClose}>
      <div className="search-box" onClick={(e) => e.stopPropagation()}>
        <div className="search-input-row">
          <Search size={20} className="search-lead-icon" />
          <input
            className="search-main-input"
            type="text"
            placeholder="Search bamboo products…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            autoFocus
          />
          <button className="search-close-btn" onClick={onClose}><X size={18} /></button>
        </div>

        {q.length >= 2 && (
          <div className="search-results">
            {results.length === 0 ? (
              <p className="search-no-results">No products found for "{q}"</p>
            ) : (
              results.map((p) => (
                <div className="search-result-item" key={p.id}>
                  <div className="search-result-emoji" style={{ background: p.color }}>
                    {p.emoji}
                  </div>
                  <div className="search-result-info">
                    <h4>{p.name}</h4>
                    <p>{p.category} · ₹{p.price}</p>
                  </div>
                  <button
                    className="btn-primary"
                    style={{ padding: "8px 16px", fontSize: "12px" }}
                    onClick={() => {
                      if (p.inStock) { onAddToCart(p); onClose(); }
                    }}
                    disabled={!p.inStock}
                  >
                    {p.inStock ? "Add" : "Sold Out"}
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {q.length < 2 && (
          <div className="search-hints">
            <p className="search-hint-label">Popular Searches</p>
            <div className="search-hint-tags">
              {["Toothbrush", "Cutlery", "Kitchen", "Bathroom", "Gift"].map((h) => (
                <button key={h} className="hint-tag" onClick={() => setQ(h)}>{h}</button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
