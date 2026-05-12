# 🎋 BambooKerala — Eco Ecommerce Website

## File Structure

```
bamboo-store/
├── public/
│   └── index.html
├── src/
│   ├── data/
│   │   └── products.js          ← All product data, reviews, FAQs
│   ├── components/
│   │   ├── Navbar.jsx / .css    ← Fixed nav, cart icon, mobile menu
│   │   ├── Hero.jsx / .css      ← Landing section with animated cards
│   │   ├── Products.jsx / .css  ← Product grid + search + category filter + modal
│   │   ├── About.jsx / .css     ← Company story, location, motto, stats
│   │   ├── Offers.jsx / .css    ← Countdown timer, discount codes, newsletter
│   │   ├── Services.jsx / .css  ← 6 service highlight cards
│   │   ├── Reviews.jsx / .css   ← Customer reviews + star ratings
│   │   ├── Payment.jsx / .css   ← UPI, cards, COD, Razorpay security badge
│   │   ├── FAQ.jsx / .css       ← Accordion FAQ
│   │   ├── Footer.jsx / .css    ← Social follow section + footer + contact
│   │   ├── Cart.jsx / .css      ← Slide-in cart drawer with qty controls
│   │   └── SearchOverlay.jsx / .css  ← Full-screen product search
│   ├── App.jsx                  ← Root component, state management
│   ├── index.js                 ← React entry point
│   └── index.css                ← Global design tokens + utility classes
└── package.json
```

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## Features Implemented

- ✅ **Home** — Minimalist hero with animated product cards
- ✅ **Products** — 10 bamboo products with category filter + live search
- ✅ **Product Modal** — Click any product for full specs view
- ✅ **About** — Company story, location (Thiruvananthapuram), motto
- ✅ **Offers** — Live countdown timer, discount codes, newsletter signup
- ✅ **Services** — Free shipping, returns, gifting, 1% for Earth pledge
- ✅ **Reviews** — Customer reviews with star rating breakdown
- ✅ **Payment** — UPI, Cards, COD, EMI, Razorpay integration info
- ✅ **FAQ** — Animated accordion with 6 common questions
- ✅ **Follow Us** — Instagram, Facebook, Pinterest links + grid preview
- ✅ **Cart** — Slide-in drawer with qty control and Razorpay checkout CTA
- ✅ **Search** — Full-screen overlay search across all products
- ✅ **Wishlist** — Heart button on every product card
- ✅ **Responsive** — Mobile-first, works on all screen sizes
- ✅ **Toasts** — "Added to cart" notifications

## Design System

All design tokens are in `src/index.css` as CSS variables:
- Colors: warm earth tones (cream, sand, tan) + bamboo greens
- Fonts: Playfair Display (display) + DM Sans (body) + Cormorant Garamond (accent)
- Shadows, radii, spacing all consistent across components

## Adding Razorpay Payment

In `Cart.jsx`, replace the `alert()` in the checkout button with:

```js
const options = {
  key: "YOUR_RAZORPAY_KEY",
  amount: total * 100, // in paise
  currency: "INR",
  name: "BambooKerala",
  description: "Eco Bamboo Products",
  handler: function(response) {
    alert("Payment successful! " + response.razorpay_payment_id);
  },
};
const rzp = new window.Razorpay(options);
rzp.open();
```

Also add Razorpay script to `public/index.html`:
```html
<script src="https://checkout.razorpay.com/v1/checkout.js"></script>
```
