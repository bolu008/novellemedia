# KOFFA RESERVE — Premium Specialty Coffee (Portfolio Concept)

A premium multi-page brand portfolio concept website created for **Novelle Media**
(AI Video Creation & Production · Website Design & Development).

**This is a concept, not a real shop.** KOFFA RESERVE is a fictional brand. Prices,
checkout, subscriptions and orders are demos. Origin stories are brand fiction written
for demonstration — deliberately generic, with no invented farm certifications, awards,
ratings, testimonials, logos or business results.

## Pages (11)
- `index.html` — hero with steam accents, marquee, featured roasts, roast-journey
  horizontal-scroll storytelling, origin carousel
- `shop.html` — search + roast/origin filters + sort over 8 concept coffees
- `product.html?id=…` — detail page; size/grind options change price live
- `origins.html` — story + origin image carousel
- `subscription.html` — 4-step builder (beans, frequency, grind/size, quantity)
  with live price summary and confirmation reference
- `brew-guide.html` — coffee/water ratio calculator with strength guidance
- `journal.html` / `article.html?id=…` — article list with category filter + reader
- `checkout.html` — validated 3-step demo checkout, live totals (delivery, 8% demo
  tax, promo `KOFFA10` for 10% off), confirmation reference
- `contact.html` — validated enquiry form
- `dashboard.html` — reads orders, subscription, favourites and enquiries back;
  cancel/clear actions and empty states

## Data & production notes
All state (cart, favourites, orders, subscription, enquiries) persists **only in the
visitor's browser via localStorage**. No data leaves the device and no payment is taken.
A production build would wire this to a real backend: product catalogue/CMS, payment
provider (e.g. Stripe), order fulfilment, subscription billing, customer accounts and
a CRM for enquiries.

## Design
Warm cream / espresso / copper, paper-grain texture, chunky rounded cards, dashed
stamp/badge motifs. Signature motion: roast-journey horizontal scroll with progress,
origin carousel, steam shimmer, marquee, magnetic buttons, page transitions, scroll
reveals, animated cart drawer. `prefers-reduced-motion` is respected.

## Imagery & licensing
Photography is hot-linked from Unsplash (`images.unsplash.com`) for concept purposes.
Before any commercial use, replace with properly licensed imagery and verify each
photo's licence terms.

## Running locally
Serve the folder with any static server, e.g. `python3 -m http.server`, and open
`index.html`. All internal links are relative, so it works under a subpath such as
`/work/koffa-reserve-coffee/`.
