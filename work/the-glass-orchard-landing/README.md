# The Glass Orchard — Book-Launch Pre-Order Landing Page

**Novelle Media portfolio concept — demo data saved in your browser (localStorage).**

A premium literary landing page for a fictional concept novel, built to demonstrate
Novelle Media's website design & development work. The book, its author
("E. M. Hartley", a clearly fictional byline), the editions and all prices are
invented for this concept. There are no reviews, ratings, testimonials, sales
figures or bestseller claims anywhere in the site — deliberately.

Preview-first: this folder is a standalone concept. It is not published, and it
does not touch any live site.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Landing page: hero with a CSS 3D book visual, about-the-story section, scroll-driven chapter page-turn, edition selector, validated pre-order form with live order summary, FAQ teaser |
| `thank-you.html` | Confirmation page that reads the saved demo pre-order back from localStorage (by `?ref=` code, or the most recent) and shows the chosen edition, quantity and demo total |
| `faq.html` | FAQ accordion (native `<details>`) covering formats, delivery concept, returns concept, data handling and production wiring |
| `dashboard.html` | Demo pre-orders dashboard: stats, table of saved pre-orders, delete-one and clear-all, empty state |
| `styles.css` | Literary editorial design system (cream paper, botanical green ink, one brass action colour) |
| `app.js` | Header compaction, mobile nav, scroll reveals, chapter page-turn, edition/summary logic, form validation, localStorage read/write, confirmation and dashboard rendering |

## Signature features

- **Scroll-driven chapter reveal** — a tall scroll track with a sticky stage;
  scroll progress flips chapter pages with `rotateY` around the left spine
  (`requestAnimationFrame`-throttled), with a chapter label and progress dots.
  With `prefers-reduced-motion`, or without JavaScript, the chapters degrade to
  a calm stacked read — content is never hidden behind animation.
- **Edition selector** — Paperback / Hardback / Collector's Edition radio cards
  (demo prices $18 / $32 / $64) that update the order summary live, including
  quantity stepper, delivery and demo total.
- **Validated pre-order form** — name, email format, edition, quantity (1–10)
  and consent are validated with inline errors, `aria-invalid`, described-by
  messages and focus moved to the first problem.
- **Honest demo data flow** — a successful submit saves the pre-order to
  localStorage under the key `glass_orchard_preorders`, generates a reference
  code (e.g. `GO-XXXXXX`) and redirects to `thank-you.html?ref=…`. The dashboard
  reads, deletes and clears the same key.
- **Design system** — one claim / visual / CTA per viewport, ~4 type sizes,
  hairline rules, sticky header that compacts on scroll with a persistent
  "Pre-order" CTA, uniform cards, `clamp()` fluid type, auto-fit grids,
  skip link, labels, focus states, alt text, title/meta/Open Graph on every page.
- **Typography** — Cormorant Garamond (serif display) + Inter via Google Fonts,
  with Georgia / system fallbacks if fonts cannot load.

## Run locally

No build step and no dependencies. From this folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000/index.html
```

Serving over HTTP (rather than `file://`) is recommended so localStorage
behaves consistently across pages on one origin. All internal links are
relative, so the folder can also be dropped under any subpath of a static host.

## Data & honesty notes

- Every page is visibly labelled: *"Novelle Media portfolio concept — demo data
  saved in your browser (localStorage)."*
- Prices are labelled "demo" wherever they appear. No payment is taken, no
  email is sent, and nothing leaves the browser.
- Imagery is stock photography from Unsplash (`images.unsplash.com` URLs) with
  descriptive alt text. Unsplash photos are free to use under the Unsplash
  licence, but a commercial production launch should use properly licensed
  cover art and campaign photography, and confirm licences for any stock used.

## What production would wire up

- **Commerce** — a real store/catalogue (e.g. Shopify, WooCommerce or a
  publisher's direct store) holding real editions, ISBNs, stock and prices.
- **Payment** — a hosted checkout from a payment provider (e.g. Stripe
  Checkout) so card details never touch the landing page.
- **Orders & dashboard** — the store's order database and admin, replacing the
  localStorage demo dashboard; the confirmation page would render from the
  real order record.
- **Email** — transactional confirmation and launch-day emails via an email
  provider, plus optional mailing-list capture with proper consent records.
- **Fulfilment** — printer/distributor integration for dispatch, tracking and
  a real returns policy.
- **Analytics & SEO** — privacy-respecting analytics, structured data for the
  book product, and social cards using the final cover art.
