# SOLENNE — Premium Skincare Brand (Novelle Media Portfolio Concept)

Concept website created by **Novelle Media** for portfolio demonstration. SOLENNE is a
fictional brand — not a real client commission. No invented testimonials, ratings,
awards, logos, customer counts or business results appear anywhere on the site.

## Pages (10)
`index.html` (ken-burns arch hero with floating droplet/leaf particles, shop-by-feeling,
auto ritual carousel, featured products) · `shop.html` (search + feeling/step filters +
sort, favourites, add to bag) · `product.html?slug=…` (gallery, size options that change
price, quantity, how-to-use steps, ingredient highlights, related products) ·
`ingredients.html?ingredient=…` (ingredient explorer — select an ingredient, animated
detail panel, "found in" product links) · `routine.html` (4-step routine-builder quiz —
skin feel, goals, time, finish → AM/PM routine suggestion with linked products, save
routine, add routine to bag) · `journal.html` + `article.html?slug=…` (6 articles,
category filter) · `checkout.html` (validated 3-step demo checkout, live totals,
promo `SOLENNE10` = 10% off, standard delivery $6 / free ≥ $75 after discount,
express $14, 8% demo tax, confirmation reference) · `contact.html` (validated enquiry
form) · `dashboard.html` (demo orders with cancel, saved routine, favourites, enquiries,
clear-all, empty states).

## Claims discipline
Cosmetic language only ("helps skin feel hydrated", "for a fresher-looking glow").
No medical, cure or treatment claims, no before/after, no clinical percentages, no
dermatologist endorsement. Quiz output is labelled a routine suggestion, not a
diagnosis, with patch-test guidance throughout.

## Design & animation
Soft botanical porcelain / sage / clay palette, Fraunces serif + Manrope sans, organic
arch and blob shapes, airy spacing. Signature motion: canvas floating droplet/leaf
particles, slow ken-burns hero, ritual image carousel, animated ingredient detail
panel, page-transition veil, scroll reveals, soft parallax, hover glow/lift + image
zoom, animated cart drawer with free-delivery progress, word marquee. All animation
respects `prefers-reduced-motion`; content stays reachable without it.

## Tech / deploy
Vanilla HTML/CSS/JS, no build step, relative links only — deploy the folder to any
static host or subpath (e.g. `novellemedia.vercel.app/work/solenne-skincare/`), or open
`index.html` locally. **Demo data (bag, favourites, orders, enquiries, saved routine)
lives in browser `localStorage` only** and is labelled as demo in the UI; no payment is
taken and nothing is shipped. A production version would wire checkout to a real
payment provider (e.g. Stripe), accounts/orders to a backend, and enquiries to a CRM
or inbox.

## Imagery & licensing
Photography is stock imagery served from the Unsplash CDN (`images.unsplash.com`)
with descriptive alt text. For commercial use, replace with licensed brand photography
or confirm licence terms for each image. Fonts: Google Fonts (Fraunces, Manrope).
