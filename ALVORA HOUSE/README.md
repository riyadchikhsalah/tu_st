# ALVORA House - Luxury E-Commerce Web Application

> **Fashion • Home • Decor** | **أزياء راقية • أثاث فاخر • ديكور حصري**

An interactive, responsive luxury e-commerce web application designed for **ALVORA House**, specializing in high-end **Furniture (أثاث فاخر)**, **Women's Haute Couture (أزياء نسائية)**, and **Girls' Princess Dresses (فساتين بنات)**.

---

## ✨ Key Features & Design Highlights

### 1. High-End Motion & UI/UX Design System
* **Refined Color Palette**:
  * **Imperial Emerald Green** (`#032b20`, `#064e3b`, `#0a5c45`): Symbolizes prestige, timeless luxury, and heritage.
  * **Metallic & Radiant Gold** (`#d4af37`, `#b89136`, `#fcf6ba`): Delicate borders, badges, buttons, and shimmer accents.
  * **Soft Warm Cream & Marble** (`#fcfbf7`, `#f7f4ec`, `#ece7db`): Welcoming background contrast.
  * **Pure White** (`#ffffff`): Crisp cards and modals.
* **Luxury Typography**:
  * Headers: `Amiri` & `Cairo` (Arabic) paired with `Cinzel` & `Playfair Display` (Latin).
  * Body: `Cairo` & `Plus Jakarta Sans` for clean, modern readability.
* **Interactive Micro-Interactions**:
  * Smooth card hovers with secondary image preview and subtle zoom.
  * Gold shimmer ripple effects on primary CTA buttons.
  * Animated toast notifications for shopping actions.

### 2. Comprehensive Authentic Catalog (42 Real Photos)
All products feature high-resolution real photography from the store:
* **Official Brand Identity**: Embossed emerald green and gold 3D emblem (`photo_2026-11-11_19-55-49.jpg`).
* **Luxury Furniture Collection**:
  * *Royal Emerald Velvet Living Suite* & *Accent Wingback Armchairs*
  * *Nordic Cream L-Shape Sectional Corner Sofas*
  * *Vogue Charcoal & Oatmeal Sectional with Smoked Glass Coffee Table*
  * *Palais Royal Traditional Algerian Hand-Carved Living Salon with Gilded Tables*
  * *Sérénité Dual-Tone Curved Designer Sofas (Teal & Ivory)*
  * *L'Impérial Damask Living Sets with Scroll Arms*
  * *Solid Beechwood Coffee Tables with Smoked Glass*
  * *Duo & Trio Nesting Coffee Tables*
  * *Geometric 3D Waffle Bedside Nightstands* (Terracotta, Mink Grey, Sage Green)
* **Women's Fashion (Haute Couture & Lounge)**:
  * *Rouge Passion Royal Mermaid Evening Gowns*
  * *Bordeaux Velvet & Sheer Lace Haute Couture Gowns*
  * *Noir Ébène Velvet Haute Couture Evening Gowns*
  * *Ensemble Velours de Luxe 2-Piece Lounge & Reception Sets with Bell Lace Sleeves*
  * *Geometric Monogram Canvas & Leather Tote Bag + Pouch Sets*
* **Girls' Princess Dresses**:
  * *Princess Clémence Burgundy Collared Dresses with Pearl Buttons*
  * *Mademoiselle Sauge Sage Green Dresses*
  * *Élégance Parisienne Black & White Pleated Hem Dresses*
  * *Royale Vert Forest Pleated Dresses*
  * *Rose Poudré Sweet Pleated Hem Dresses*
  * *Chocolat Doux Heritage Dresses*
  * *Ballerine Pastel Rose Dresses*

### 3. Interactive Slide-Over Checkout Drawer & Direct WhatsApp Engine
Every product card, quick-view modal, and cart item features an interactive **"Order Now" (اطلب الآن)** button:
* **Slide-over Checkout Drawer**:
  * Slides smoothly from the side with frosted glass backdrop blur.
  * Live selected item preview with photo, title, SKU, option pills, color swatch, and quantity counter.
  * Full support for all **58 Algerian Wilayas** (01 Adrar to 58 El Menia) with localized shipping rates:
    * **Home Delivery (توصيل إلى البيت)**
    * **Nearest Delivery Hub (توصيل إلى أقرب مركز توصيل / Stop Desk)**
  * Dynamic pricing recalculation and Free Delivery eligibility calculation (free shipping over 60,000 DZD).
* **Required Form Fields**:
  1. First Name (الإسم)
  2. Last Name (اللقب)
  3. Phone Number (رقم الهاتف) with Algerian format validation (05, 06, 07)
  4. State/Province (الولاية)
  5. House Address & Neighborhood (عنوان البيت والحي)
  6. Delivery Type (طريقة التوصيل)
* **"Confirm Order" (تأكيد الطلبية) Action**:
  * Validates fields with clear inline error messages.
  * Formats the order summary into a clean WhatsApp message with emojis, SKU, prices, and customer delivery coordinates.
  * Automatically redirects to WhatsApp targeting **`+213776679431`**.
  * Shows an **Order Placed Successfully** modal with order reference code (e.g., `ALV-2026-8942`), printable receipt, and fallback WhatsApp reopen button.

### 4. Additional Store Features
* **Hero Slider**: Auto-advancing slides featuring luxury furniture and haute couture with navigation dots and prev/next controls.
* **Quick-View Modal**: Instant preview of high-res image thumbnails, specs, dimensions, stock status, and direct order actions.
* **Slide-Over Shopping Cart**: Multiple item checkout via WhatsApp.
* **Slide-Over Wishlist**: Heart toggle on any product.
* **Floating VIP Concierge Widget**: Fixed pulsing WhatsApp button at bottom left with instant chat link.
* **Verified Customer Reviews**: Testimonials from customers across Algerian Wilayas (Algiers, Oran, Constantine, Setif).
* **FAQ Accordion**: Answers regarding delivery time, payment on delivery (Cash on Delivery), and custom salon orders.

---

## 🚀 How to Run Locally

### Option A: Open directly in your browser (No installation required)
Simply double-click `index.html` in Windows Explorer or open it in any browser (Chrome, Edge, Firefox, Safari). The app is pre-bundled with zero CORS restrictions.

### Option B: Using Node.js Built-in Server
Run:
```bash
npm start
```
or:
```bash
node server.js
```
Then visit:
```
http://localhost:3000
```

---

## 📂 Project Structure

```
ALVORA HOUSE/
├── index.html            # Main responsive single-page luxury storefront
├── server.js             # Zero-dependency local Node.js preview server
├── build.js              # Bundle generator for offline/file:// support
├── package.json          # Project metadata & NPM scripts
├── css/
│   ├── style.css         # Theme variables, typography, layout, buttons, header & footer
│   ├── components.css    # Slider, product cards, checkout drawer, modals, cart, reviews
│   └── responsive.css    # Mobile-first adaptive breakpoints & touch tuning
├── js/
│   ├── data.js           # 24+ products catalog, 58 Wilayas shipping data, reviews, FAQs
│   ├── store.js          # Cart, wishlist, direct order state & filter management
│   ├── checkout.js       # Checkout drawer validation & WhatsApp order link generator
│   ├── app.js            # Main controller connecting UI, slider, search, modals & drawers
│   └── bundle.js         # Unified zero-CORS browser bundle
└── image/                # 42 authentic store photos + official brand emblem
```

---

## 📞 Store & Order Information
* **Brand Name**: ALVORA House
* **Store WhatsApp Hotline**: +213 776 67 94 31
* **Coverage**: All 58 Wilayas of Algeria
* **Payment**: Cash on Delivery (الدفع عند الاستلام)
* **Showroom**: Boulevard Sidi Yahia, Hydra, Algiers, Algeria

