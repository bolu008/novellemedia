# STAGEPASS — Event Ticketing Platform (Portfolio Concept)

A premium website-development portfolio concept by **Novelle Media**. STAGEPASS is a
demonstration website, not a real ticketing service: **no real tickets are sold and no
payment is taken.**

## Demo data & localStorage

- All events, artists, venues, prices, availability and sales figures are **demo data**,
  labelled as such throughout the interface.
- Basket, favourites, demo orders/tickets, organiser-created events and form submissions
  persist **only in the visitor's browser via localStorage** (`sp_basket`, `sp_favs`,
  `sp_orders`, `sp_custom_events`, `sp_messages`). Clearing browser storage removes them.
- QR-style codes are decorative patterns generated from the ticket reference — they are
  **not scannable tickets**.
- A production version would wire this front end to a real inventory/booking engine,
  a payment provider, transactional email, and server-side accounts.

## Pages (12)

`index.html` (hero, carousel, pinned poster-wall scroll, discovery grid) ·
`events.html` (search/filter/sort/favourites) · `event.html?id=` (gallery, line-up,
tier + quantity, basket drawer) · `checkout.html` (3-step demo checkout, promo,
fees/tax, confirmation with order + per-ticket references) · `tickets.html` (wallet,
transfer/cancel/clear) · `dashboard.html` (organiser stats, animated demo chart,
event CRUD table, orders) · `create-event.html` (create/edit, appears in discovery) ·
`venues.html` (categories & venues) · `journal.html` · `article.html?id=` ·
`sell.html` (demo fees + calculator + form) · `contact.html` (validated form).

Shared: `assets/style.css`, `assets/core.js` (pure logic, Node-testable),
`assets/app.js` (UI + localStorage state).

## Imagery & licensing

Photography is hot-linked from Unsplash for demonstration. Before any commercial use,
replace with properly licensed imagery or confirm the applicable Unsplash licence terms.

## Running locally

Serve the folder with any static server, e.g. `python3 -m http.server`, and open
`index.html`. Relative links only, so it can sit under any subpath.
