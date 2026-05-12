// src/components/Hero.jsx
import { ArrowRight, Leaf, Shield, Truck } from "lucide-react";
import "./Hero.css";

export default function Hero({ onShopClick }) {
  return (
    <section id="home" className="hero texture-bg">
      {/* Decorative bamboo stalks */}
      <div className="bamboo-deco left" aria-hidden="true">
        <span>╽</span><span>╽</span><span>╽</span>
      </div>
      <div className="bamboo-deco right" aria-hidden="true">
        <span>╽</span><span>╽</span>
      </div>

      <div className="container hero-inner">
        <div className="hero-content">
          <div className="hero-tag">
            <Leaf size={12} />
            100% Natural · Sustainably Sourced
          </div>

          <h1 className="hero-title">
            Live Well,<br />
            <em>Live Bamboo</em>
          </h1>

          <p className="hero-desc">
            Premium bamboo products crafted for everyday living. From your morning routine to your dinner table — make every moment eco-conscious.
          </p>

          <div className="hero-actions">
            <button className="btn-primary" onClick={onShopClick}>
              Shop Now <ArrowRight size={16} />
            </button>
            <a href="#about" className="btn-outline">Our Story</a>
          </div>

          <div className="hero-badges">
            <div className="hero-badge">
              <Shield size={14} />
              <span>Chemical-free</span>
            </div>
            <div className="hero-badge">
              <Truck size={14} />
              <span>Fast delivery</span>
            </div>
            <div className="hero-badge">
              <Leaf size={14} />
              <span>Biodegradable</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card main-card">
            <div className="product-emoji-display">🌿</div>
            <div className="hero-card-label">
              <span className="hero-card-tag">New Arrival</span>
              <p>Bamboo Cutlery Travel Set</p>
              <strong>₹399</strong>
            </div>
          </div>

          <div className="hero-card side-card top-right">
            <div className="product-emoji-sm">🪥</div>
            <div>
              <p className="side-card-name">Toothbrush Set</p>
              <p className="side-card-price">₹249</p>
            </div>
          </div>

          <div className="hero-card side-card bottom-left">
            <div className="product-emoji-sm">🧘</div>
            <div>
              <p className="side-card-name">Yoga Block</p>
              <p className="side-card-price">₹799</p>
            </div>
          </div>

          <div className="floating-tag">
            <span className="star">★</span> 4.8 · 1,200+ Happy Customers
          </div>
        </div>
      </div>

      {/* Feature bar */}
      <div className="hero-feature-bar">
        <div className="container feature-bar-inner">
          {[
            { icon: "🌱", text: "Made from Moso Bamboo" },
            { icon: "📦", text: "Plastic-Free Packaging" },
            { icon: "🚚", text: "Pan-India Delivery" },
            { icon: "♻️", text: "100% Biodegradable" },
          ].map((f) => (
            <div className="feature-item" key={f.text}>
              <span className="feature-icon">{f.icon}</span>
              <span>{f.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
