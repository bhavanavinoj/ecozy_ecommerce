// src/components/FAQ.jsx
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "../data/products";
import "./FAQ.css";

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section id="faq" className="faq-section">
      <div className="container faq-inner">
        <div className="faq-left">
          <span className="section-tag">Got Questions?</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Everything you need to know before making the switch to bamboo.
          </p>
          <div className="faq-leaf-art" aria-hidden="true">🎋</div>
          <p className="faq-cta-text">Still have questions?</p>
          <a href="#contact" className="btn-primary" style={{ display: "inline-flex", marginTop: 8 }}>
            Contact Us
          </a>
        </div>

        <div className="faq-list">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`faq-item ${open === i ? "open" : ""}`}
            >
              <button
                className="faq-question"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span>{faq.q}</span>
                <ChevronDown
                  size={18}
                  className="faq-chevron"
                />
              </button>
              <div className="faq-answer">
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
