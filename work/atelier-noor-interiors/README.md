# Atelier Noor Interiors — Portfolio Concept Website

A premium multi-page interior design studio website with e-commerce, built by
Novelle Media as a portfolio concept. It is **not** a real client commission;
every page carries the footer note “Concept website created by Novelle Media
for portfolio demonstration.” No testimonials, ratings, awards or results are
fabricated.

## Pages (12 separate HTML files)

| Page | What it does |
|---|---|
| `index.html` | Hero, selected projects, studio intro, process, shop preview, journal preview, CTA |
| `projects.html` | Searchable/filterable projects (sector, room, style), save to favourites |
| `project.html?slug=…` | Dynamic case-study reader: gallery + lightbox, scope, palette, prev/next |
| `services.html` | Service packages + live project budget estimator |
| `process.html` | Five-stage process timeline + FAQ accordion |
| `shop.html` | 12-piece shop: search, category filter, price sort, quick-view modal, favourites, add to cart |
| `checkout.html` | Cart review, delivery options, promo code `NOOR10` (10% off), tax/shipping math, validated demo checkout, order reference |
| `journal.html` | Searchable/filterable articles |
| `article.html?slug=…` | Dynamic article reader + related articles |
| `consultation.html` | 5-step consultation booking (type → rooms/budget → date/time → details → review) with validation and reference |
| `contact.html` | Studio details + validated enquiry form + FAQ |
| `dashboard.html` | Client dashboard: consultation, orders, favourites, enquiries, project-stage tracker, clear demo data |

## Development

- Vanilla HTML/CSS/JS, no build step. Shared `assets/css/styles.css`,
  content in `assets/js/data.js`, behaviour in `assets/js/app.js`.
- Cart drawer on every page with quantities and free-delivery threshold.
- Checkout math: subtotal − 10% promo (NOOR10) + delivery
  (standard $149 / free ≥ $1,500 after discount, express $299,
  white-glove $499) + 8% tax on the discounted subtotal.
- Accessible: skip link, labels, focus states, aria-pressed/expanded,
  alt text, `prefers-reduced-motion` respected. Responsive with mobile drawer.
- SEO + Open Graph meta per page, `assets/favicon.svg`.
- Photography: stable `images.unsplash.com` URLs (verified HTTP 200 at build
  time). Replace with licensed client photography for commercial use.
- Fonts: Fraunces + Inter via Google Fonts.

## Demo data (localStorage)

Bookings, cart, favourites, orders and enquiries persist only in the
visitor's browser under `noor_*` keys, per origin — data saved while
previewing via `file://` will not carry to the deployed site. The dashboard
reads this data and can clear it. For a live client, swap the `store`
helper in `app.js` for a booking/CRM backend and a real payment provider
(e.g. Stripe); the checkout deliberately collects no card details.

## Deploy

Upload the whole `atelier-noor-interiors/` folder to any static host —
Netlify (drag-and-drop), Vercel, GitHub Pages or classic web hosting.
No server configuration or build command is required; `index.html` is the
entry point.
