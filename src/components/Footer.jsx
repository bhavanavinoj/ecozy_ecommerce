// src/components/Footer.jsx
import { MapPin, Phone, Mail, Instagram, Facebook, Heart } from "lucide-react";
import "./Footer.css";

function PinterestIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
    </svg>
  );
}

export default function Footer() {
  const socialLinks = [
    { name: "Instagram", icon: <Instagram size={20} />, href: "https://instagram.com", handle: "@bambookerala" },
    { name: "Facebook", icon: <Facebook size={20} />, href: "https://facebook.com", handle: "BambooKerala" },
    { name: "Pinterest", icon: <PinterestIcon />, href: "https://pinterest.com", handle: "@bambookerala" },
  ];

  return (
    <>
      {/* Follow us section */}
      <section id="social" className="social-section">
        <div className="container">
          <div className="social-header">
            <span className="section-tag">Community</span>
            <h2 className="section-title">Follow Our Journey</h2>
            <p className="section-subtitle">
              Join our growing eco-community. Tag us in your bamboo moments — we feature our favourite posts every week.
            </p>
          </div>

          <div className="social-cards">
            {socialLinks.map((s) => (
              <a
                key={s.name}
                href={s.href}
                className="social-card eco-card"
                target="_blank"
                rel="noreferrer"
              >
                <div className="social-icon">{s.icon}</div>
                <div className="social-info">
                  <h3>{s.name}</h3>
                  <p>{s.handle}</p>
                </div>
                <span className="social-follow-btn">Follow →</span>
              </a>
            ))}
          </div>

          {/* Insta-style grid preview */}
          <div className="insta-grid">
            {["🪥", "🍽️", "🌿", "🎋", "🛁", "🧘"].map((e, i) => (
              <div className="insta-tile" key={i}>
                <span>{e}</span>
                <div className="insta-overlay">View</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact + Footer */}
      <footer id="contact" className="site-footer">
        <div className="container footer-inner">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <span>🎋</span>
              <span>BambooKerala</span>
            </div>
            <p className="footer-tagline">
              Nature gave us bamboo as a gift. We give it back to you — shaped with care, free of harm.
            </p>
            <div className="footer-socials">
              {socialLinks.map((s) => (
                <a key={s.name} href={s.href} className="footer-social-icon" target="_blank" rel="noreferrer" aria-label={s.name}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="footer-links">
            <h4>Shop</h4>
            <ul>
              {["All Products", "Kitchen", "Personal Care", "Bathroom", "Stationery", "Gift Sets"].map((l) => (
                <li key={l}><a href="#products">{l}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-links">
            <h4>Company</h4>
            <ul>
              {["About Us", "Our Story", "Sustainability", "Blog", "Careers"].map((l) => (
                <li key={l}><a href="#about">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-contact">
            <h4>Get In Touch</h4>
            <div className="contact-item">
              <MapPin size={14} />
              <div>
                <strong>BambooKerala</strong>
                <p>MG Road, Thiruvananthapuram</p>
                <p>Kerala, India – 695001</p>
              </div>
            </div>
            <div className="contact-item">
              <Phone size={14} />
              <a href="tel:+919876543210">+91 98765 43210</a>
            </div>
            <div className="contact-item">
              <Mail size={14} />
              <a href="mailto:hello@bambookerala.in">hello@bambookerala.in</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <p>© 2026 BambooKerala. All rights reserved.</p>
            <p>Made with <Heart size={12} fill="currentColor" /> for the Earth · Thiruvananthapuram, Kerala</p>
          </div>
        </div>
      </footer>
    </>
  );
}
