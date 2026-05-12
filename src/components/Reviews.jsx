// src/components/Reviews.jsx
import { Star } from "lucide-react";
import { reviews } from "../data/products";
import "./Reviews.css";

function StarRow({ count }) {
  return (
    <div className="star-row">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={14}
          fill={i <= count ? "var(--gold)" : "none"}
          stroke={i <= count ? "var(--gold)" : "var(--sand)"}
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  const overallRating = 4.75;
  const totalReviews = 619;

  return (
    <section id="reviews" className="reviews-section">
      <div className="container">
        <div className="reviews-intro">
          <div>
            <span className="section-tag">Customer Stories</span>
            <h2 className="section-title">Loved by Real People</h2>
            <p className="section-subtitle">
              Over 600 verified purchases across India. Here's what our customers are saying.
            </p>
          </div>

          <div className="rating-summary">
            <div className="rating-big">
              <span className="rating-number-big">{overallRating}</span>
              <StarRow count={5} />
              <p>{totalReviews} verified reviews</p>
            </div>
            <div className="rating-bars">
              {[
                { stars: 5, pct: 78 },
                { stars: 4, pct: 15 },
                { stars: 3, pct: 5 },
                { stars: 2, pct: 1 },
                { stars: 1, pct: 1 },
              ].map(({ stars, pct }) => (
                <div className="rating-bar-row" key={stars}>
                  <span>{stars}★</span>
                  <div className="rating-bar-track">
                    <div className="rating-bar-fill" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="bar-pct">{pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="reviews-grid">
          {reviews.map((r) => (
            <div className="review-card eco-card" key={r.id}>
              <div className="review-top">
                <div className="reviewer-avatar">{r.avatar}</div>
                <div>
                  <p className="reviewer-name">{r.name}</p>
                  <p className="reviewer-location">📍 {r.location}</p>
                </div>
                <div className="review-date">{r.date}</div>
              </div>
              <StarRow count={r.rating} />
              <p className="review-product">Purchased: {r.product}</p>
              <p className="review-text">{r.text}</p>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="trust-row">
          {[
            { emoji: "✅", text: "All reviews are verified purchases" },
            { emoji: "🔒", text: "Secure & encrypted checkout" },
            { emoji: "🔄", text: "Hassle-free 10-day returns" },
            { emoji: "💚", text: "1% of sales to tree planting" },
          ].map((t) => (
            <div className="trust-item" key={t.text}>
              <span>{t.emoji}</span>
              <p>{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
