# AERION — Private Aviation (Portfolio Concept)

A premium multi-page brand portfolio concept website for **AERION**, a fictional
private aviation brand, created for Emmy's **Novelle Media** portfolio
(AI Video Creation & Production · Website Design & Development).

**Honest labelling:** AERION is not a real operator. Aircraft profiles, routes,
membership tiers, prices and charter estimates are demo data, labelled as demo
in the interface. There are no testimonials, ratings, awards, client logos,
safety certifications or fleet-size claims presented as real. No booking is
made and **no payment is taken** anywhere on the site.

## Pages (10)

| File | Purpose |
|---|---|
| `index.html` | Parallax sky hero, animated SVG route map, counters, fleet carousel |
| `fleet.html` | 8 demo aircraft profiles — search, class/seat filters, sort, quick-view modal |
| `aircraft.html?id=a1…a8` | Aircraft detail — gallery carousel, demo spec table, estimator link |
| `routes.html` | Animated route map + 10 demo cities with coordinates/distances |
| `charter.html` | Live demo cost estimator + validated 4-step charter request flow |
| `membership.html` | 3 demo tiers, monthly/annual toggle, comparison table |
| `journal.html` | Demo article index |
| `article.html?id=…` | Article reader |
| `contact.html` | Validated contact form (demo) |
| `dashboard.html` | Reads saved requests/routes/enquiries back; cancel/remove/clear |

Shared: `style.css`, `app.js`. All internal links are relative, so the site
works under a subpath such as `novellemedia.vercel.app/work/aerion-private-aviation/`.

## Functionality & data

- **Estimator:** great-circle (haversine) distance between demo cities ×
  illustrative class hourly rates → live estimate *range*, labelled
  "demo estimate only, not a quote/booking".
- **Request flow:** route → dates → contact → review, with per-step validation,
  live summary, confirmation reference (e.g. `AER-XXXXXX`).
- **Persistence:** browser **localStorage only**
  (`aerion_requests`, `aerion_enquiries`, `aerion_saved_routes`). Nothing is
  sent to a server. A production version would wire this to a real quoting
  engine, CRM/booking backend, email service and payment provider.
- **Dashboard:** counts, request table with cancel, saved-route cards,
  enquiry cards, clear-all, and helpful empty states. No seeded fake records.

## Design & motion

Deep navy / sky / silver precision-instrument identity: fine hairlines,
coordinate tickers, monospace instrument panels, wide cinematic imagery.
Signature motion: animated SVG route map (arcs draw in, airport pins pulse),
fleet image carousel, altitude/range counters, parallax hero, page transitions,
scroll reveals, hover shine/zoom, magnetic buttons, animated drawer + modal.
`prefers-reduced-motion` is respected throughout.

## Accessibility

Skip link, labelled form controls with inline errors, `aria-expanded` /
`aria-pressed` states, focus-visible outlines, alt text, page titles/meta/OG,
and a text alternative listing the routes shown on the decorative map.

## Imagery & licensing

Stock photography is hot-linked from `images.unsplash.com` (Unsplash). Before
any commercial use, confirm each image's licence or replace with licensed
originals; aircraft shown are stock photographs, not the fictional AERION fleet.

## Run locally

```bash
cd aerion-private-aviation
python3 -m http.server 8000
# open http://localhost:8000
```
