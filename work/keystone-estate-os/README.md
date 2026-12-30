# KEYSTONE ESTATE OS — Novelle Media Portfolio Concept

A premium multi-page **website development portfolio concept** for a property
management / real-estate operations platform, built by **Novelle Media**
(AI Video Creation & Production + Website Design & Development).

**Honesty:** This is a portfolio concept, not a trading agency. All listings,
prices, availability and charts are **demo data** — invented properties, not
real available homes. There are no testimonials, ratings, awards, client logos
or business results anywhere on the site.

## Pages (11)
`index.html` · `properties.html` (search/filters/sort/favourites) ·
`property.html?id=` (gallery carousel, specs, floor-plan-style drawing, similar) ·
`book-viewing.html` (4-step booking, slot picker, validation, live summary,
`KE-XXXXXX` reference) · `maintenance.html` (request tracker with
Submitted → In review → Scheduled → Resolved workflow) ·
`calculator.html` (affordability gauge/bars) · `dashboard.html` (listing CRUD,
viewing + maintenance queues, animated demo charts) · `journal.html` ·
`article.html?id=` · `services.html` · `contact.html` (validated demo enquiry).

## Development functionality
- Property search: text + type/beds/price/area/furnished filters + 4 sorts.
- Favourites drawer, persisted in `localStorage` (`ke_favs`).
- Viewing bookings saved (`ke_viewings`), cancellable/clearable in dashboard.
- Maintenance CRUD + status advance/back/filter/delete (`ke_maintenance`).
- Affordability maths: ratio, bills-inclusive total, deposit, upfront, max rent.
- Dashboard listing add/edit/delete (`ke_my_listings`) — your listings appear in
  search, favourites and detail pages. Enquiries saved (`ke_enquiries`).
- No fake user records are seeded; demo inventory/charts are labelled demo.

## Persistence & production wiring
Everything persists **only in the visitor's browser (localStorage)**. Nothing is
sent to a server. A production version would wire up: a real listings feed/CRM,
authenticated landlord/tenant/agent accounts, agent diary sync for viewing
slots, a repairs backend with contractor dispatch, email/SMS confirmations,
payments/deposit handling, and licensed photography.

## Imagery
Stock photography via Unsplash (`images.unsplash.com` photo IDs) with alt text.
Replace with licensed/owned photography before any commercial use.

## Run it
Open `index.html`, or serve the folder: `python3 -m http.server 8000`.
All links are relative, so it works under a subpath such as
`novellemedia.vercel.app/work/keystone-estate-os/`.
