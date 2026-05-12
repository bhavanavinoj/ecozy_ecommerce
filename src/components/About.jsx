// src/components/About.jsx
import { MapPin, Award, Leaf, Users } from "lucide-react";
import "./About.css";

export default function About() {
  const stats = [
    { value: "5+", label: "Years of Experience" },
    { value: "10K+", label: "Happy Customers" },
    { value: "10", label: "Eco Products" },
    { value: "100%", label: "Plastic-Free" },
  ];

  return (
    <section id="about" className="about-section texture-bg">
      <div className="container about-inner">
        {/* Visual side */}
        <div className="about-visual">
          <div className="about-main-card">
            <div className="about-emoji-big">🎋</div>
            <div className="about-card-text">
              <h3>Our Bamboo Forest</h3>
              <p>Sustainably harvested, zero deforestation</p>
            </div>
          </div>
          <div className="about-stat-card">
            {stats.map((s) => (
              <div className="about-stat" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          <div className="about-location-tag">
            <MapPin size={14} />
            <span>Thiruvananthapuram, Kerala</span>
          </div>
        </div>

        {/* Content side */}
        <div className="about-content">
          <span className="section-tag">Our Story</span>
          <h2 className="section-title">Rooted in Kerala,<br />Growing Naturally</h2>

          <p className="about-para">
            BambooKerala was born in 2019 from a simple belief: that everyday products shouldn't cost the Earth. Founded in Thiruvananthapuram by a small team of environmentalists, we set out to replace single-use plastics with beautiful, durable bamboo alternatives.
          </p>
          <p className="about-para">
            Every product we craft is made from sustainably harvested Moso bamboo — one of the fastest-growing plants on Earth, requiring no fertiliser or pesticides. We work directly with small-scale artisans across Kerala and Tamil Nadu, ensuring fair wages and traditional craftsmanship.
          </p>

          <div className="about-values">
            {[
              { icon: <Leaf size={18} />, title: "Eco-First Always", desc: "Every decision starts with: is this kind to the Earth?" },
              { icon: <Award size={18} />, title: "Quality Crafted", desc: "Handfinished products that last years, not months." },
              { icon: <Users size={18} />, title: "Community Roots", desc: "Supporting Kerala artisans and local livelihoods." },
            ].map((v) => (
              <div className="value-item" key={v.title}>
                <div className="value-icon">{v.icon}</div>
                <div>
                  <h4>{v.title}</h4>
                  <p>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Motto */}
          <div className="company-motto">
            <div className="motto-quote">"</div>
            <p className="motto-text">
              Nature gave us bamboo as a gift. We give it back to you — shaped with care, free of harm.
            </p>
          </div>

          <a href="#contact" className="btn-primary" style={{ display: "inline-flex", marginTop: 8 }}>
            <MapPin size={16} /> Visit Us
          </a>
        </div>
      </div>
    </section>
  );
}
