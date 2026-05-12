// src/components/Services.jsx
import { Truck, RefreshCw, Headphones, Gift, Shield, Leaf } from "lucide-react";
import "./Services.css";

export default function Services() {
  const services = [
    {
      icon: <Truck size={28} />,
      title: "Free Shipping",
      desc: "Free delivery on all orders above ₹499. Express 1-2 day delivery for Thiruvananthapuram.",
      color: "#e8f0e0",
    },
    {
      icon: <RefreshCw size={28} />,
      title: "Easy Returns",
      desc: "10-day hassle-free return policy. No questions asked for damaged or defective items.",
      color: "#f0e8d8",
    },
    {
      icon: <Headphones size={28} />,
      title: "24/7 Support",
      desc: "Chat with us on WhatsApp anytime. Our team responds within 2 hours on average.",
      color: "#dce8d8",
    },
    {
      icon: <Gift size={28} />,
      title: "Gift Wrapping",
      desc: "Complimentary eco-friendly gift wrapping in jute and recycled paper for all orders.",
      color: "#ede0cc",
    },
    {
      icon: <Shield size={28} />,
      title: "Quality Promise",
      desc: "Every product passes our 15-point quality check before it ships. We guarantee satisfaction.",
      color: "#e0dcd0",
    },
    {
      icon: <Leaf size={28} />,
      title: "1% for the Earth",
      desc: "1% of every purchase goes to Vrukshamitra — our partner for Kerala reforestation.",
      color: "#d8e8d0",
    },
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="services-header">
          <span className="section-tag">Why Choose Us</span>
          <h2 className="section-title">More Than Just Products</h2>
          <p className="section-subtitle">
            We believe in building relationships with our customers — and with the planet.
          </p>
        </div>

        <div className="services-grid">
          {services.map((s) => (
            <div className="service-card eco-card" key={s.title}>
              <div className="service-icon" style={{ background: s.color }}>
                <span style={{ color: "var(--green-deep)" }}>{s.icon}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
