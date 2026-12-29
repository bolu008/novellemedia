# Everline Weddings — Portfolio Concept Website

A premium multi-page luxury wedding planning studio concept created by **Novelle Media** for portfolio demonstration. Not a real client commission; no fabricated testimonials, ratings, awards or results.

## Pages
`index.html` (animated hero with petals canvas, marquee, carousel, timeline) · `weddings.html` (style filter + search) · `wedding.html?slug=…` (detail reader + lightbox gallery) · `venues.html` (search, capacity, sort, favourites) · `services.html` (packages + FAQ) · `tools.html` (budget builder with category allocation) · `journal.html` + `article.html?slug=…` · `consultation.html` (5-step booking with date availability) · `contact.html` · `dashboard.html` (consultation, budget plan, checklist progress, favourites, enquiries)

## Animations
Staggered line-mask hero headline, Ken Burns + parallax imagery, floating petals canvas, marquee, scroll reveals with stagger, animated counters, magnetic CTAs, page-transition veil, carousel with swipe/dots, timeline draw, gallery hover zoom + lightbox, smooth modal/drawer/accordion, animated budget bars. All respect `prefers-reduced-motion`.

## Tech
Vanilla HTML/CSS/JS, no build step. Shared `assets/css/styles.css`, `assets/js/data.js`, `assets/js/app.js`. Demo data (consultation, budget plan, checklist, favourites, enquiries) is stored in browser `localStorage` only — wire the `store` helper in `app.js` to a CRM/booking backend for a live client.

## Deploy
Drag the `everline-weddings` folder (or this ZIP) into Netlify Drop, or deploy the folder to Vercel / GitHub Pages / any static host. Open `index.html` locally to preview; keep files together. Photography is Unsplash CDN imagery — replace with licensed photos for commercial use. Fonts load from Google Fonts.
