# NOCTURNE — Independent Cinema Festival (Portfolio Concept)

A premium, multi-page website-development portfolio concept for a **fictional**
independent cinema / film festival focused on **discovery, not ticketing**.
There is no ticket sales, checkout or payment anywhere in the site.

**Honest labelling:** NOCTURNE, every film, filmmaker, juror, screening, award
category and article is invented demo content, labelled as such on every page.
No testimonials, ratings, results, client names or prize figures are presented.
Imagery is stock photography via Unsplash (every URL verified HTTP 200 at build
time); a production site would use licensed key art and cleared stills.

## Pages (12)

1. `index.html` — long editorial homepage (hero with timecode + rotating word,
   marquee, manifesto, opening-night feature, four strands, film-strip carousel,
   how discovery works, programme highlights, filmmaker spotlight, jury teaser,
   journal teaser, submission CTA, FAQ, newsletter)
2. `films.html` — catalogue: search + genre/country/strand/runtime filters + sort,
   watchlist stars, empty state, URL-param pre-filtering (e.g. `?section=New%20Voices`)
3. `film.html?id=…` — film detail with simulated trailer player (play/pause/seek/
   mute/fullscreen, clearly labelled demo, no footage), screenings, related films
4. `programme.html` — schedule by day tabs + venue filter, add-to-programme
5. `my-programme.html` — personal programme builder with overlap conflict warnings,
   total runtime, print, clear, suggestions, empty state
6. `jury.html` — six fictional jurors with biography dialogs
7. `awards.html` — demo award categories + labelled fictional shortlist (no winners)
8. `submit.html` — four-step validated filmmaker submission with live summary,
   review step and instant submission reference
9. `filmmaker-dashboard.html` — submission read-back, withdraw, delete, clear, empty state
10. `organiser.html` — organiser dashboard: screenings CRUD (add/edit/remove),
    search, venue-clash warning, reset to demo schedule
11. `journal.html?article=…` — journal article reader with reading progress + more articles
12. `contact.html` — validated contact form with reference + saved-message read-back/delete

## Data & persistence

All state persists **only in the visitor's browser** via `localStorage`:

- `nocturne_my_programme_v1` — chosen screening IDs
- `nocturne_watchlist_v1` — starred film IDs
- `nocturne_screenings_v1` — organiser-edited schedule (overrides the demo seed;
  reset removes it). Edits appear immediately on programme/film/builder pages.
- `nocturne_submissions_v1` — demo film submissions
- `nocturne_messages_v1`, `nocturne_newsletter_v1` — contact/newsletter demo records

A production version would connect a CMS for films/screenings, a submissions
backend with screener hosting and reviewer access, staff-authenticated organiser
tools, email delivery, and venue box-office links for ticketing (kept external).

## Tech

Static HTML/CSS/JS, relative internal links only (works under any subpath).
`assets/data.js` (fictional catalogue/schedule/jury/articles),
`assets/logic.js` (pure filter/sort/conflict/validation logic, unit-tested in Node),
`assets/app.js` (page behaviour), `assets/style.css` (cinematic dark marquee
editorial system: Fraunces + Space Grotesk + IBM Plex Mono, film-perforation
motifs, grain, marquee, scroll reveals). Sticky compacting header, mobile drawer
navigation, responsive layouts, `prefers-reduced-motion` support, skip link,
labelled controls, focus states and aria states throughout.

## Run locally

Serve the folder with any static server, e.g. `python3 -m http.server`, and open
`index.html`. Opening files directly also works, but localStorage is per-origin,
so use one consistent origin when testing flows end to end.
