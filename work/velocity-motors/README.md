# VELOCITY Motors — Portfolio Concept Website

Premium multi-page luxury car rental concept created by Novelle Media for portfolio demonstration. Not a real rental company; no real bookings or payments are processed.

## Pages
- `index.html` — cinematic hero with split-headline reveal, quick booking search, marquee, featured-fleet carousel, class cards, parallax experience split with animated SVG route, animated counters, FAQ accordion
- `fleet.html` — searchable/filterable/sortable fleet (class, seats, transmission), favourites, quick-view modal
- `car.html?slug=…` — dynamic car detail with specs, features, related cars
- `experiences.html` — chauffeur/tour/wedding/airport experiences, animated route map
- `pricing.html` — live rental calculator (duration discounts, extras, tax, deposit) with animated total
- `booking.html` — 4-step booking wizard (dates/locations → car → extras → driver), validation, live price summary, confirmation reference, saved to localStorage
- `locations.html` — four pickup locations with book-from-here preselection
- `journal.html` + `article.html?slug=…` — searchable/filterable articles with dynamic reader
- `contact.html` — validated enquiry form saved to localStorage
- `dashboard.html` — saved bookings (cancel), favourites, enquiries, stats, clear demo data

## Animation system
Staggered hero entrance, line-mask headline reveal, parallax hero/section imagery, scrolling marquee, scroll-reveal (fade/slide/scale/clip) with staggered grids, image-zoom hovers, magnetic CTAs (desktop), animated page-transition overlay, auto-advancing carousel with dots, smooth modal/drawer/accordion, animated counters and pricing total, cursor glow (desktop), SVG route draw-on-scroll. All respect `prefers-reduced-motion`.

## Tech
Vanilla HTML/CSS/JS, no build step. Shared `assets/css/styles.css`, `assets/js/data.js`, `assets/js/app.js`. SEO/Open Graph meta per page, SVG favicon, accessible labels/focus/ARIA, responsive with mobile drawer.

## Deploy
Upload the `velocity-motors/` folder to Netlify, Vercel, GitHub Pages or any static host. Or unzip and open `index.html` locally (internet needed for Google Fonts + Unsplash imagery).

## Demo data
Bookings, favourites and enquiries persist only in the visitor's browser localStorage (`vm_bookings`, `vm_favs`, `vm_enquiries`). A production version would connect the booking form to a rental backend/CRM, payment provider for deposit holds, and an authenticated customer portal. Photography is Unsplash CDN imagery; replace with licensed photos for commercial use.
