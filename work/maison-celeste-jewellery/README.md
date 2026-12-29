# Maison Céleste — Luxury Jewellery E-commerce (Portfolio Concept)

Concept website created by Novelle Media for portfolio demonstration. Not a real client commission; no fabricated testimonials, ratings or sales results.

## Pages
`index.html` (animated hero, marquee, featured pieces, carousel) · `shop.html` (search/filter/sort, favourites, quick view, animated ring-size guide) · `product.html?slug=…` (gallery, metal/size selectors with live price, quantity, related pieces) · `collections.html` · `bespoke.html` (design-your-piece configurator with live estimate + engraving preview) · `journal.html` + `article.html?slug=…` · `checkout.html` (promo `CELESTE10` = 10% off, free insured shipping ≥ $500 after discount, otherwise $35, 8% tax, demo checkout — no card collection) · `contact.html` (boutique appointment booking, closed Sundays + enquiry form) · `dashboard.html` (orders/favourites/bespoke/appointments, cancel, clear demo data)

## Animations
Sparkle particle canvas, cursor glow (desktop), line-mask staggered hero, parallax, marquee, scroll reveals, product hover zoom + shine sweep, auto carousel, magnetic CTAs, page transitions, cart drawer/modal animation, animated ring-size guide, smooth accordions. All respect `prefers-reduced-motion`.

## Tech / deploy
Vanilla HTML/CSS/JS, no build step. Deploy the folder to Netlify, Vercel or GitHub Pages, or open `index.html` locally. Demo data (cart, favourites, orders, enquiries, appointments) lives in browser `localStorage` only; a live version would connect checkout to Stripe and enquiries to a CRM. Photography: Unsplash CDN (replace with licensed client photography for commercial use); fonts: Google Fonts.
