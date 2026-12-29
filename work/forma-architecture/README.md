# FORMA Architecture — Portfolio Concept Website

A premium multi-page architecture studio website created by **Novelle Media** for portfolio demonstration. FORMA Architecture, its team and its projects are fictional concept content — not a real client commission. No testimonials, awards, press or results are claimed.

## Pages (11)
- `index.html` — line-mask hero, parallax imagery, marquee, horizontal-scroll featured projects, studio band with animated counters, journal highlights
- `projects.html` — search + sector/status/year filters, sorting, favourites-only toggle
- `project.html?slug=…` — dynamic project detail: specs, gallery lightbox (keyboard navigable), prev/next navigation
- `studio.html` — studio story, filterable team grid, image carousel
- `services.html` — six services with hover states, fee approach
- `process.html` — sticky storytelling process with active-stage highlighting, FAQ accordion
- `journal.html` + `article.html?slug=…` — searchable/filterable articles with dynamic reader and copy-link
- `consultation.html` — 5-step booking: project type → site/budget → date/time slots (Sundays closed, some slots booked) → details → review → confirmation reference
- `contact.html` — validated enquiry form, FAQ
- `dashboard.html` — saved consultations (cancellable), favourite projects, enquiries, demo project-stage tracker, clear demo data

## Animation
Line-mask headline reveals, clip-path image reveals, scroll reveals, parallax, marquee, horizontal scroll with buttons/keyboard focus, grayscale-to-colour hover zoom, magnetic CTAs, page-transition veil, animated SVG blueprint line drawing, sticky process highlighting, smooth drawer/modal/lightbox/accordion, animated counters. All motion respects `prefers-reduced-motion`.

## Tech
Vanilla HTML/CSS/JS. Shared `assets/css/styles.css`, `assets/js/data.js` (projects/team/articles), `assets/js/app.js`. No build step. Fonts: Google Fonts (Fraunces, Inter, Space Grotesk). Photography: Unsplash CDN (replace with licensed photography for commercial use).

## Demo data
Consultations, enquiries, favourites and tracker stage are stored only in the visitor's browser `localStorage` (`forma_*` keys). Nothing is sent anywhere. For a live client, wire the `store` helper in `app.js` to a booking backend/CRM and add authenticated client access for the dashboard.

## Deploy
Drag the `forma-architecture/` folder onto Netlify Drop, or deploy to Vercel / GitHub Pages / any static host. To preview locally, open `index.html` in a browser (keep the folder structure intact), or run `python3 -m http.server` inside the folder.
