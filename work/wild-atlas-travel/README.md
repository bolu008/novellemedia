# Wild Atlas — Luxury Travel & Safari Concept Website

Premium multi-page portfolio concept created for Novelle Media. Clearly labelled in every footer as a portfolio demonstration; no fabricated testimonials, ratings, awards or traveller counts.

## Pages
- `index.html` — cinematic ken-burns/parallax hero, line-mask headline, marquee, horizontal destination rail, animated SVG route, experience carousel, counters
- `destinations.html` / `destination.html?slug=…` — search, region/terrain filters, detail reader, gallery lightbox, favourites
- `tours.html` / `tour.html?slug=…` — duration/group filters, price sorting, day-by-day itinerary accordion
- `experiences.html` — category filters and itinerary builder
- `journal.html` / `article.html?slug=…` — searchable stories and article reader
- `booking.html` — 4-step booking with live pricing (journey, extras, park fees, 8% tax), validation and confirmation reference
- `contact.html` — validated enquiry form and FAQ
- `dashboard.html` — saved bookings, itinerary total, favourites, enquiries, cancel/clear demo data

## Animation system
Ken-burns + pointer parallax hero, staggered line-mask headlines, marquee, scroll reveals, image clip reveals and hover zoom, draggable horizontal cards, animated SVG route drawing, auto carousel, magnetic CTAs, page transitions, animated modal/drawer/accordion/lightbox. `prefers-reduced-motion` is respected.

## Tech / deployment
Vanilla HTML/CSS/JS, no build step. Deploy the folder to Netlify, Vercel, GitHub Pages or any static host. Fonts load from Google Fonts; photography from stable Unsplash CDN URLs (replace with licensed client photography for commercial use).

## Demo data
Bookings, enquiries, favourites and itinerary items persist in browser `localStorage` only. No payment is taken and no real reservation is made. For a live client, wire the `store` helper in `assets/js/app.js` to a booking engine/CRM and payment provider.
