# ASTRAEUM — Observatory & Planetarium (Portfolio Concept)

A premium, fully functional website-development portfolio concept for a fictional
space observatory / planetarium, built for Novelle Media. **Preview only — not
published.** Astraeum is not a real venue: every listing, price, show, article
and dataset is honestly labelled demo content on every page. No testimonials,
ratings, client names or business results are invented anywhere.

## Identity

Deep-space navy/black + starlight gold + ion cyan; Cormorant Garamond serif
display with IBM Plex Mono data labels; circular/orbital motifs throughout.
Top data strip carries a **live UTC clock** and a **computed moon-phase widget**
(real synodic maths in the browser). Signature moment: a **scroll-driven
constellation drawing** on the homepage (lines draw as you scroll; switchable
constellations), plus a twinkling starfield canvas, rotating orbital rings
around the hero Earth, and an interactive orbit-map planet selector.

## Pages (12)

| Page | What it does |
| --- | --- |
| `index.html` | Long homepage, 14 sections: orbital hero, tonight strip, experiences, scroll-drawn constellation, show rail, orbit-map planet lab, star-map band, story, instruments, planner steps, live upcoming events, journal, demo pricing, FAQ + newsletter |
| `star-map.html` | Interactive SVG star map: 6 clickable/keyboard-selectable constellations, info panel with mythology, label/grid/line toggles, search, save + plan actions |
| `calendar.html` | Sky-events month calendar: prev/next/today, type filter chips, search, month list, empty states |
| `event.html?id=` | Event detail with computed moon phase for that night, save + plan actions, not-found state |
| `planets.html` | Planet explorer: search + sort (distance/name/moons), demo-data cards, save buttons |
| `planet.html?id=` | Planet detail: demo spec sheet, facts, save, plan-an-observation, related planets |
| `planner.html` | 4-step validated observation planner (date/target/equipment/conditions), live summary, conditions score incl. moonlight, confirmation reference |
| `saved.html` | Read-back of plans + saved targets/events; cancel/delete plans, remove items, clear all, empty states |
| `journal.html` | Searchable demo-article index |
| `article.html?id=` | Article reader with related articles |
| `dashboard.html` | Astronomer dashboard: event CRUD flowing to calendar + homepage, plan read-back/cancel, stats, reset/clear demo data |
| `contact.html` | About/visit (demo info) + validated contact form with local reference |

## Data & persistence

- All state persists **only in the visitor's browser** via `localStorage`
  (keys prefixed `astraeum_`). This is stated in the UI on every relevant page.
- Demo events are seeded relative to *today* on first visit so the calendar is
  always populated, then are fully editable/deletable in the dashboard.
  "Reset demo data" re-seeds; "Clear everything" wipes local state.
- Planet figures are rounded public-domain approximations, labelled a demo
  dataset. Constellation chart positions are stylised for demonstration.
- No booking, email or payment is made anywhere. A production version would
  wire the dashboard to a real CMS, the planner/calendar to a booking engine
  and payments, and conditions to computed ephemeris + a weather feed.

## Accessibility & motion

Skip links, labelled form controls, `aria-pressed`/`aria-expanded` states,
keyboard-selectable constellations, focus-visible rings, alt text on imagery,
sticky compacting header, mobile navigation, responsive layouts, and
`prefers-reduced-motion` support (animations collapse, reveals show instantly).

## Imagery & licensing

Photography is hot-linked from Unsplash (`images.unsplash.com`); every URL was
verified to return HTTP 200 at build time (2026-12-31). Unsplash imagery is
free to use under the Unsplash licence, but for a commercial client launch it
should be reviewed/replaced with licensed or commissioned photography of the
real venue, telescopes and sky. Planet/constellation visuals are artistic
stock, not scientific imagery, and are captioned as such.

## Run locally

```bash
cd astraeum-observatory
python3 -m http.server 8000
# open http://localhost:8000
```

All internal links are relative, so the folder can be dropped under any
subpath (e.g. a portfolio `/astraeum/` route) without changes. Browser storage
does not carry between origins (file preview vs served site), so plans saved
in one place will not appear in the other.

## QA performed at build

- All 12 pages + CSS/JS assets served locally and checked HTTP 200.
- Internal link audit (every relative `href`/`src` resolves to a real file).
- `node --check` on both JS files.
- Node logic tests: event filtering (type/query/month/upcoming), planner
  step validation (valid + invalid), event-form validation, CRUD round-trips
  (add → update → delete event; add → cancel → delete plan; save toggle),
  moon-phase sanity.
- No rendered visual check was available in the build environment; layout was
  verified structurally (markup/CSS audit), not by screenshot.
