// src/components/Offers.jsx
import { Clock, Tag, Zap } from "lucide-react";
import { useState, useEffect } from "react";
import "./Offers.css";

function Countdown({ endTime }) {
  const calc = () => {
    const diff = endTime - Date.now();
    if (diff <= 0) return { h: "00", m: "00", s: "00" };
    const h = String(Math.floor(diff / 3600000)).padStart(2, "0");
    const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
    return { h, m, s };
  };

  const [time, setTime] = useState(calc);
  useEffect(() => {
    const interval = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="countdown">
      {[time.h, time.m, time.s].map((v, i) => (
        <span key={i} className="count-block">
          <strong>{v}</strong>
          <em>{["hrs", "min", "sec"][i]}</em>
        </span>
      ))}
    </div>
  );
}

export default function Offers() {
  const endTime = Date.now() + 18 * 3600000;

  const deals = [
    { emoji: "🪥", name: "Buy 2 Toothbrush Sets", discount: "Get 1 FREE", code: "BAMBOO3", color: "#e8f0e0" },
    { emoji: "🍽️", name: "Cutlery + Soap Dish Combo", discount: "Save 30%", code: "ECO30", color: "#f0e8d8" },
    { emoji: "🎁", name: "Starter Eco Kit (5 items)", discount: "Flat ₹200 off", code: "KIT200", color: "#dce8d8" },
  ];

  return (
    <section id="offers" className="offers-section">
      <div className="container">
        <div className="offers-header">
          <div>
            <span className="section-tag">
              <Tag size={12} /> Limited Time
            </span>
            <h2 className="section-title">Exclusive Eco Offers</h2>
            <p className="section-subtitle">
              Go green for less. These deals are as short-lived as a bamboo shoot's growth spurt.
            </p>
          </div>
          <div className="countdown-wrap">
            <div className="countdown-label">
              <Clock size={14} /> Ends in
            </div>
            <Countdown endTime={endTime} />
          </div>
        </div>

        {/* Flash sale banner */}
        <div className="flash-banner">
          <Zap size={20} />
          <span>FLASH SALE — Use code <strong>EARTH2026</strong> for 15% off your entire order!</span>
          <Zap size={20} />
        </div>

        {/* Deal cards */}
        <div className="deals-grid">
          {deals.map((d, i) => (
            <div className="deal-card eco-card" key={i}>
              <div className="deal-emoji-wrap" style={{ background: d.color }}>
                <span>{d.emoji}</span>
              </div>
              <div className="deal-info">
                <h3>{d.name}</h3>
                <div className="deal-discount">{d.discount}</div>
                <div className="deal-code-row">
                  <span className="deal-code-label">Code:</span>
                  <code className="deal-code">{d.code}</code>
                  <button
                    className="copy-btn"
                    onClick={() => navigator.clipboard?.writeText(d.code)}
                  >
                    Copy
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter offer */}
        <div className="newsletter-band">
          <div className="newsletter-text">
            <h3>Get 10% off your first order</h3>
            <p>Subscribe for eco tips, new arrivals, and exclusive subscriber-only deals.</p>
          </div>
          <form
            className="newsletter-form"
            onSubmit={(e) => { e.preventDefault(); alert("Thanks! Check your inbox for your 10% code. 🌿"); }}
          >
            <input type="email" placeholder="your@email.com" required />
            <button type="submit" className="btn-primary">Subscribe</button>
          </form>
        </div>
      </div>
    </section>
  );
}
