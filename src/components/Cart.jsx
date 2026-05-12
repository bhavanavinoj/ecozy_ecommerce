// src/components/Cart.jsx
import { X, Plus, Minus, ShoppingBag } from "lucide-react";
import "./Cart.css";

export default function Cart({ cart, onClose, onUpdate, onRemove }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <div className="cart-title">
            <ShoppingBag size={20} />
            <span>Cart <em>({count})</em></span>
          </div>
          <button className="cart-close" onClick={onClose}><X size={20} /></button>
        </div>

        <div className="cart-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <span>🛒</span>
              <p>Your cart is empty</p>
              <button className="btn-primary" onClick={onClose}>Start Shopping</button>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item-emoji" style={{ background: item.color }}>
                    {item.emoji}
                  </div>
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <p className="cart-item-price">₹{item.price}</p>
                    <div className="qty-controls">
                      <button onClick={() => onUpdate(item.id, item.qty - 1)}>
                        <Minus size={12} />
                      </button>
                      <span>{item.qty}</span>
                      <button onClick={() => onUpdate(item.id, item.qty + 1)}>
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                  <div className="cart-item-right">
                    <button className="remove-btn" onClick={() => onRemove(item.id)}>
                      <X size={14} />
                    </button>
                    <strong>₹{item.price * item.qty}</strong>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-totals">
              <div className="total-row"><span>Subtotal</span><span>₹{total}</span></div>
              <div className="total-row"><span>Shipping</span><span className="free-ship">FREE</span></div>
              <div className="total-row grand"><span>Total</span><strong>₹{total}</strong></div>
            </div>
            <button
              className="btn-primary checkout-btn"
              onClick={() => alert("Checkout coming soon! 🌿\n\nFor now, WhatsApp us or use coupon EARTH2026 for 15% off.")}
            >
              Proceed to Checkout
            </button>
            <p className="cart-note">🔒 Secure checkout powered by Razorpay</p>
          </div>
        )}
      </div>
    </div>
  );
}
