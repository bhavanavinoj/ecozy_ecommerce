// src/components/Payment.jsx
import { Shield, CreditCard, Smartphone, Banknote, RefreshCw } from "lucide-react";
import "./Payment.css";

export default function Payment() {
  const methods = [
    { icon: <Smartphone size={28} />, name: "UPI", desc: "PhonePe, GPay, Paytm", color: "#dce8d8" },
    { icon: <CreditCard size={28} />, name: "Cards", desc: "Visa, Mastercard, Rupay", color: "#e8f0e0" },
    { icon: <Banknote size={28} />, name: "Net Banking", desc: "All major banks", color: "#f0e8d8" },
    { icon: <RefreshCw size={28} />, name: "EMI", desc: "0% EMI via Razorpay", color: "#ede0cc" },
    { icon: <span style={{ fontSize: 28 }}>💵</span>, name: "Cash on Delivery", desc: "Orders under ₹1,500", color: "#e0dcd0" },
  ];

  return (
    <section id="payment" className="payment-section">
      <div className="container">
        <div className="payment-header">
          <span className="section-tag">
            <Shield size={12} /> Safe Payments
          </span>
          <h2 className="section-title">Flexible Payment Options</h2>
          <p className="section-subtitle">
            All transactions are secured by Razorpay with 256-bit SSL encryption. Pay your way.
          </p>
        </div>

        <div className="payment-methods">
          {methods.map((m) => (
            <div className="payment-method-card eco-card" key={m.name}>
              <div className="payment-icon-wrap" style={{ background: m.color }}>
                <span className="payment-icon">{m.icon}</span>
              </div>
              <div className="payment-method-text">
                <h3>{m.name}</h3>
                <p>{m.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="payment-security">
          <div className="security-badge">
            <Shield size={24} />
            <div>
              <strong>100% Secure Checkout</strong>
              <p>Powered by Razorpay · PCI-DSS Compliant</p>
            </div>
          </div>
          <div className="payment-logos">
            {["UPI", "Visa", "MC", "Rupay", "Razorpay"].map((l) => (
              <div className="payment-logo-pill" key={l}>{l}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
