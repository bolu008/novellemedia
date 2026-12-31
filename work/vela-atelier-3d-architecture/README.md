# Vela Atelier — 3D Architecture Portfolio Concept

A premium multi-page portfolio **concept** website for a fictional spatial
architecture / interior studio. Built for preview only — not published.

## Honest labelling

- Vela Atelier is a **fictional studio**. Every project is a **concept study**;
  there are no clients, testimonials, ratings, awards or business results.
- Fee guidance, timings, areas, statuses and availability are **demo data**,
  labelled as such wherever they appear.
- A concept ribbon on every page states this plainly.

## Pages (12)

`index.html` (long editorial homepage with live 3D hero) · `projects.html`
(filter/search catalogue) · `project.html?id=…` · `studio-3d.html` ·
`services.html` · `process.html` · `materials.html` · `journal.html` ·
`article.html?id=…` · `consultation.html` (3-step validated booking) ·
`dashboard.html` · `contact.html`

## Interactive 3D (Three.js, pinned CDN 0.160.0)

Procedural interior built from geometry only — no external model files:
window wall with three glazed openings, columns, ceiling beams, staircase +
mezzanine, sofa/armchairs/coffee table, dining set, kitchen island, lamps,
bookshelf with generated books, plants, artwork (canvas texture), sculpture,
plus exterior pavilion volumes and trees.

- Orbit by drag, zoom by scroll/pinch; preset Entry / Aerial / Detail views
  with eased camera moves; optional slow auto-orbit.
- Restyle: 5 wall finishes, 4 floor materials (procedural canvas textures),
  4 furniture palettes, 4 toggleable furniture layers.
- Lighting: Day / Sunset / Night relight sun, sky, fog and lamp glow.
- Save a named configuration → `localStorage` → dashboard → reopen in studio
  via `studio-3d.html?config=<id>`.
- Graceful fallback: if WebGL or the CDN fails, a still image + explanation
  replaces the canvas and the rest of the site stays usable.
- `prefers-reduced-motion` disables auto-orbit and reveal animation.

## Data & persistence

Bookings (`vela_bookings`), saved configurations (`vela_configs`) and contact
messages (`vela_messages`) persist **only in the visitor's browser**
(localStorage). No email is sent; no real appointment exists. A production
version would wire forms to a real backend/CRM/booking engine, replace stock
imagery with licensed or commissioned photography, and use verified project
information.

## Imagery

Stock photography via Unsplash (`images.unsplash.com`), each URL verified to
return HTTP 200 at build time. License/replace before any commercial use.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Note: localStorage is per-origin, so saved data from a `file://` preview will
not carry to a served/deployed origin. Internet access is required for Google
Fonts, Unsplash imagery and the Three.js CDN.
