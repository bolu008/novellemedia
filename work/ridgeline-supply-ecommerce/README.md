# RIDGELINE SUPPLY — E-commerce Portfolio Concept

Novelle Media portfolio concept — demo store, demo prices, data saved in your browser (localStorage), no real payment.

A premium multi-page e-commerce concept built for Emmy's Novelle Media portfolio.
Preview only — not published. Nothing here is a real store: no real products,
prices, stock, orders or payments.

## Pages (9)
- `index.html` — home with signature feature, featured products, image carousel
- `shop.html` — catalogue with live search, category + activity filters, sorting
- `product.html?id=…` — product detail with size variants and quantity
- `cart.html` — cart with quantities, remove, promo code (`RIDGE10` = 10% demo discount), totals
- `checkout.html` — 3-step demo checkout with validation, live summary, confirmation reference
- `account.html` — demo orders read back from localStorage; cancel / clear; empty states
- `about.html`, `faq.html`, `contact.html` — story, FAQ/shipping, demo contact form

Plus a slide-in cart drawer on every page with a persistent header cart button.

## Signature feature
Scroll-driven elevation/route line with a live altitude counter, plus a gear finder by activity and weather.

## Data & production notes
Cart, promo, demo orders and contact messages persist only in the visitor's
browser via localStorage (keys prefixed `ridgeline-supply-ecommerce-`). A production version
would wire this to real inventory, a database/CRM, shipping and tax rules, and
a payment provider such as Stripe. Never enter real card details in the demo
checkout.

## Imagery & licensing
Photography is loaded from Unsplash (images.unsplash.com) for concept purposes.
Unsplash photos are free to use under the Unsplash License, but a commercial
launch should re-verify each image's licence/attribution requirements or
replace imagery with licensed/owned photography.

## Run locally
Serve the folder over HTTP (localStorage behaves per-origin):
`python3 -m http.server 8000` then open `http://localhost:8000/`.
All internal links are relative, so the folder can sit under any subpath.
