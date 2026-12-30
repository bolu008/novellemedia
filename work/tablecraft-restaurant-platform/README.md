# TABLECRAFT — Restaurant Reservation & Table Management Platform

**A Novelle Media portfolio concept.** Not a real restaurant. No real bookings,
testimonials, ratings, awards or business results are claimed anywhere in this site.

## Pages (11)
- `index.html` — hero, quick availability check, signature-dish carousel, zones, booking explainer
- `menu.html` — menu explorer: search, course filter, dietary filters (vegetarian / vegan / gluten-free / spicy), sort by price/name
- `dish.html?id=…` — dish detail: ingredients, allergens, demo price/kcal, related dishes
- `availability.html` — live demo table map by zone (Window / Terrace / Chef's Bar / Private Room)
- `reservations.html` — 4-step booking flow with live summary, validation, confirmation reference (`TC-XXXXXX`), waitlist when full
- `private-dining.html` — spaces + validated event enquiry form
- `journal.html` / `article.html?id=…` — demo editorial with search/category filters and article reader
- `contact.html` — validated demo contact form
- `dashboard.html` — guest dashboard: reads saved reservations/waitlist back, modify (with availability re-check), cancel, clear all, empty state
- `insights.html` — manager-style animated charts from clearly-labelled demo data

## How the demo works
- **Availability is deterministic**: a hash of date + time + table decides demo
  occupancy (peak slots fill first), so the map, slot counts, booking flow and
  dashboard always agree. Your own saved reservations also block their tables.
- **Persistence is localStorage only** (`tablecraft:bookings`, `tablecraft:waitlist`,
  `tablecraft:events`, `tablecraft:enquiries`). Nothing is sent anywhere; no email
  or SMS is dispatched. The dashboard starts empty — no seeded records.
- All prices, dishes, calories, allergens, covers and occupancy figures are demo data.

## What production would wire up
- A real booking engine/backend: table holds, deposits, no-show policy, multi-device host stand
- Transactional email/SMS confirmations, reminders and waitlist alerts
- Payments (deposits/pre-authorisation) via a payment provider
- CRM/POS integration for guest history and spend per cover
- Kitchen-maintained menu/allergen data and licensed photography

## Imagery
Stock photography via Unsplash (`images.unsplash.com`) for concept purposes.
**Replace with licensed/owned imagery before any commercial use.**

## Tech
Static HTML/CSS/JS, relative internal links only — works at a domain root or
under a subpath such as `/work/tablecraft-restaurant-platform/`.
Fonts: Fraunces + Manrope (Google Fonts). Respects `prefers-reduced-motion`.
Serve locally with any static server, e.g. `python3 -m http.server`.
