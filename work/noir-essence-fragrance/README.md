# NOIR ESSENCE — Luxury Fragrance House (Portfolio Concept)

A premium multi-page portfolio concept website created for **Novelle Media**
(AI Video Creation & Production · Website Design & Development).

Noir Essence is a **fictional** luxury fragrance house. It is not a real
business: no real orders, payments, deliveries or enquiries take place.
Every page is labelled as a Novelle Media portfolio concept, and all prices
and checkout are labelled demo. No testimonials, ratings, awards, client
logos or business results are claimed anywhere on the site.

## Pages (10)

| File | Purpose |
|---|---|
| `index.html` | Editorial hero with drifting mist, marquee, signature four, fragrance carousel, notes-pyramid section, atelier split, parallax banner, house signatures |
| `shop.html` | Search + family/notes filters + sort over 8 fragrances, favourites, add to bag |
| `product.html?id=…` | Query-param product detail: size selection changes price, quantity, interactive notes pyramid, related scents |
| `collections.html` | Three mood collections linking into the pre-filtered shop |
| `scent-finder.html` | 4-question quiz → scored fragrance recommendation |
| `journal.html` | Article index |
| `article.html?id=…` | Article reader |
| `checkout.html` | Validated 3-step demo checkout, live summary (subtotal, promo `NOIR10` = 10% off, delivery incl. free-over-£150 standard, VAT-included estimate), confirmation reference |
| `contact.html` | Validated enquiry form |
| `dashboard.html` | Reads back demo orders (cancel/clear), enquiries (delete/clear), favourites and quiz result, with empty states |

Shared assets: `assets/style.css`, `assets/data.js` (product/article data),
`assets/app.js` (all interaction logic). All internal links are relative, so
the site works under a subpath such as
`novellemedia.vercel.app/work/noir-essence-fragrance/`.

## Design & motion

Editorial black / ivory / gold identity, Cormorant Garamond serif display
type with Jost, generous whitespace, thin rules and numbered sections.
Signature motion: canvas drifting-mist ambience in the hero, bottle
tilt + shine-sweep hovers, tappable notes-pyramid layers, auto/manual
fragrance carousel (pauses on hover/focus), magnetic buttons, page
transitions, scroll reveals, parallax banners and an animated cart drawer.
`prefers-reduced-motion` is respected throughout.

## Data & demo behaviour

- Persistence is **localStorage only**, in the visitor's browser:
  `noir_cart`, `noir_favs`, `noir_orders`, `noir_enquiries`, `noir_quiz`.
  Nothing is sent to a server. This is stated in the UI on every relevant page.
- Demo checkout never processes payment and warns visitors not to enter real
  card details. A production version would wire checkout to a real payment
  provider (e.g. Stripe), orders/enquiries to a backend/CRM, and accounts to
  real authentication.

## Imagery

Stock photography is loaded from stable `images.unsplash.com` URLs with
meaningful alt text. **Commercial use requires licensed replacements** (or
confirmation of licence terms) for all imagery, plus real product photography.

## Accessibility

Skip link, labelled form fields with inline errors, focus-visible states,
`aria-expanded`/`aria-pressed`/`aria-current` on interactive controls,
page titles, meta descriptions and Open Graph tags on every page, responsive
layouts with a working mobile nav.

## Run locally

```bash
cd noir-essence-fragrance
python3 -m http.server 8000
# open http://localhost:8000/
```
