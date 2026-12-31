# KYNETIC — 3D Sneaker Lab (Portfolio Concept)

A fictional sneaker brand/store built as a **portfolio concept** to demonstrate a real
interactive 3D product configurator plus a fully working demo e-commerce flow.
KYNETIC is not a real brand, no shoes exist, prices are demo prices, and checkout
never takes payment. Every page carries a concept/demo banner.

## Run it

Serve the folder over HTTP (ES modules + import maps need http(s), not `file://`):

```bash
cd kynetic-3d-sneakers
python3 -m http.server 8000
# open http://localhost:8000
```

Internet is required for Google Fonts, Unsplash imagery and the Three.js CDN.
If WebGL or the CDN is unavailable, the 3D stage falls back to a product photo
with an explanatory message and the configurator/pricing/cart keep working.

## Pages (12)

| Page | What it does |
| --- | --- |
| `index.html` | Long homepage (10 sections): live 3D hero configurator, marquee, featured drops, collections, bestsellers, tech story, studio how-it-works, lookbook strip, size teaser, journal, FAQ, newsletter |
| `shop.html` | Search + category chips + colour/size filters + sort, deep-linkable via `?cat=Runner` etc. |
| `product.html?id=…` | Gallery, size selection with validation, quantity, wishlist, related products |
| `studio.html` | Full 3D configurator: colourway, finish, laces, size, qty, live price breakdown, snapshot PNG |
| `collections.html` | Runner / Court / Street / Trail lanes deep-linking into filtered shop |
| `lookbook.html` | Lookbook + journal with working filter tabs |
| `article.html` | Long-form design story |
| `size-guide.html` | US/UK/EU/cm converter + full chart + fit notes |
| `checkout.html` | 3-step demo checkout: validation, shipping options, promo codes (`VOLT10`, `STUDIO15`), live summary, confirmation reference |
| `orders.html` | Orders dashboard: read back, cancel, clear, empty state |
| `wishlist.html` | Saved shoes with size picker, move-to-bag, remove |
| `contact.html` | Validated contact form with demo reference + FAQ accordion |

Cart drawer (animated, quantity controls, free-shipping progress note), wishlist
counts and sticky compacting header are shared across all pages. Mobile nav included.

## The 3D shoe

`assets/viewer.js` builds the VOLT-01 **procedurally** with Three.js
(pinned `three@0.160.0` via jsDelivr import map) — no external model files:

- Outsole, midsole stripe, upper, toe cap and heel counter: extruded side profiles with bevels
- Signature blade side panels on both flanks; ankle collar, tongue, pull tab, heel air units
- Laces as crossed tubes between eyelets
- OrbitControls: drag rotate, scroll/pinch zoom, damping, auto-rotate toggle, reset view
- 6 colourways, 3 finishes (matte / gloss clearcoat / metallic), 5 lace options — materials and demo price update live
- `prefers-reduced-motion`: auto-rotate and idle float stay off
- Graceful fallback photo + message if WebGL/CDN fails; snapshot export (PNG) in the studio

## Data & demo honesty

- Cart, wishlist and orders persist only in the visitor's browser (`localStorage`
  keys `kynetic_cart`, `kynetic_wishlist`, `kynetic_orders`). Nothing is sent to a server.
- Demo prices and demo checkout are labelled as such throughout. Card fields are
  demo-only — never enter a real card number.
- No invented testimonials, ratings, client names or results anywhere.
- A production version would wire this to a real catalogue/backend, payments
  provider, order management and email service.

## Imagery & licensing

Photography is stock imagery from Unsplash (URLs verified HTTP 200 at build time),
used as concept presentation. Before any commercial use, confirm each image's
licence on Unsplash or replace with licensed/owned product photography.
Fonts: Anton, Archivo, Space Mono via Google Fonts.

## QA performed at build

- All 12 pages + assets served locally, HTTP 200; internal link audit clean
- HTML tag-balance check on every page; concept label present on every page
- `node --check` on `app.js`, `config.js`, `viewer.js` (as ESM) and all inline scripts
- Node logic tests: catalogue filters/search/sort, cart merge/quantity/subtotal,
  wishlist toggle, configurator pricing, checkout promo/shipping totals (23/24 pass;
  one float-representation expectation in the test itself, totals display correctly)
- No rendered visual/screenshot check was possible on the build VM (no browser
  tooling) — visual QA in a real browser is still recommended before publishing.
