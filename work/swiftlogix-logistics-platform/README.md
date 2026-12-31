# SWIFTLOGIX — Logistics & Shipment Tracking Platform (Portfolio Concept)

A premium multi-page **portfolio concept website by Novelle Media**. SWIFTLOGIX is not a real
carrier: the hub network, cities, rates, transit bands, demo shipments and articles are
illustrative demo data. No testimonials, ratings, awards, client logos or business results
are claimed anywhere on the site.

## Pages (12)
- `index.html` — hero with animated SVG route map, tracking shortcut, drag/keyboard carousel
- `tracking.html` — track by code (demo codes provided + your own bookings), animated timeline
- `quote.html` — live itemised demo quote calculator (volumetric weight, distance, service, insurance)
- `book.html` — 4-step booking with validation, live summary, generated `SL-XXXXXXXX` tracking code
- `services.html` — filterable service catalogue
- `network.html` — interactive hub explorer (region filter + selectable SVG map)
- `shipment.html?code=…` — shipment detail with journey timeline and status workflow
- `dashboard.html` — operations dashboard: stats, charts, search/filter, advance/back,
  edit/delete CRUD for your bookings, clear-my-data, empty states
- `journal.html` / `article.html?id=…` — illustrative articles with category filter
- `pricing.html` — demo rate card + pricing rules + FAQ
- `contact.html` — validated demo contact form

## Demo data & localStorage
- Bookings: `swiftlogix_shipments_v1` — created in `book.html`, read by tracking/detail/dashboard.
- Demo status overrides: `swiftlogix_demo_status_v1` — advancing a demo record persists locally.
- Contact messages: `swiftlogix_messages_v1` — saved locally, never sent.
- Demo tracking codes are listed on `tracking.html` (e.g. `SL-8K2P4QX7`).
- Storage is per-browser/per-origin; clearing site data removes bookings. No payment is
  processed and no carrier is notified. A production build would wire this front end to a
  booking engine, carrier rate APIs, payments, a CRM/support inbox and real scan-event feeds.

## Imagery
Photography is stock from Unsplash (images.unsplash.com), used under the Unsplash License.
For commercial production use, replace with licensed/owned photography and re-check terms.

## Tech
Static HTML/CSS/JS, relative links only, no build step. Open `index.html` via any static
server (localStorage behaviour is most reliable over http://localhost or https).
Shared logic lives in `assets/app.js` (also loadable in Node for logic tests);
design system in `assets/style.css`.
