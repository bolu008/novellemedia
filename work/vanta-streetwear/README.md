# VANTA — Premium Streetwear (Portfolio Concept)

A premium multi-page brand portfolio concept website for **Novelle Media**.
VANTA is a fictional streetwear label; this is a demonstration storefront, not a real shop.

**Slug:** `vanta-streetwear` · Intended route: `novellemedia.vercel.app/work/vanta-streetwear/` (all internal links are relative)

## Identity & signature motion

- Brutalist monochrome (`#0a0a0a` / `#f2f2ec`) + acid lime (`#c8ff00`), oversized condensed display type (Anton), Space Grotesk body, Space Mono labels.
- Hard edges everywhere (no border radius), sticker/tag motifs, index numbers (`VT-001`…), raw 72px grid lines, outlined display type.
- Signature motion: glitch hover/focus effect on headlines, fast marquee tickers, **draggable lookbook carousel** (pointer drag + buttons + keyboard arrows + progress bar + thumbnails), live drop countdown, image mask/clip reveals, scroll reveals, product hover image-swap + zoom, animated cart/mobile drawers, page transitions.
- `prefers-reduced-motion` disables glitch, marquee, reveal and transition motion.

## Pages (10)

| File | Purpose |
|---|---|
| `index.html` | Hero, featured styles, categories, design system, drop countdown, journal teaser |
| `shop.html` | Search + category pills + size filter + sort, sold-out states |
| `product.html?id=…` | Product detail: size selection (required/validated), quantity, wishlist, size-guide modal, related styles |
| `lookbook.html` | Draggable carousel with captions + thumbnail index |
| `drops.html` | Countdown (date computed in JS) + validated notify-me form |
| `journal.html` | Article index with category filters |
| `article.html?id=…` | Article reader |
| `checkout.html` | 3-step validated demo checkout, live totals, promo `VANTA10`, confirmation reference |
| `contact.html` | Validated enquiry form |
| `dashboard.html` | Reads orders / notify signups / enquiries / wishlist back; cancel orders, clear data, empty states |

Shared assets: `assets/styles.css`, `assets/app.js` (catalogue of 12 demo products, 6 journal articles, 7 looks, all store logic).

## Functionality & demo data

- Cart drawer with quantity controls; wishlist hearts; header counts stay in sync.
- Checkout totals: subtotal, `VANTA10` = 10% off, delivery (standard $6 / free ≥ $150 after promo, express $14), 8% demo tax. Confirmation reference like `VT-XXXXXX`.
- **All data persists only in the visitor's browser via `localStorage`** (`vanta_cart`, `vanta_orders`, `vanta_notify`, `vanta_enquiries`, `vanta_wishlist`). This is stated in the UI on every page. No payment is taken, nothing is shipped, no email is sent.
- A production version would wire the catalogue to real inventory, checkout to a payment provider (e.g. Stripe), notify/contact forms to an email/CRM service, and the dashboard to authenticated accounts.
- No testimonials, ratings, awards, client logos, sales figures or other invented proof are used anywhere. Prices are labelled demo prices.

## Imagery & licensing

Photography is hot-linked from Unsplash (`images.unsplash.com`) for concept purposes.
Before any commercial use, replace with properly licensed or original photography and confirm each image's licence terms.

## Accessibility

Skip link, labelled form fields with inline errors, visible focus states, `aria-expanded`/`aria-pressed` on drawers, pills, size and wishlist controls, alt text, page titles/meta/OG tags. The countdown is `aria-hidden` with a polite text summary (no aria-live spam). Mobile navigation is a full drawer menu.

## Run locally

```bash
cd vanta-streetwear
python3 -m http.server 8000
# open http://localhost:8000
```
