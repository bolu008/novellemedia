# TERRAFAUNA — Wildlife Conservation Platform (Portfolio Concept)

A premium multi-page website-development portfolio concept by Novelle Media.
**Preview only — not published.** It is not a real conservation organisation.

## Honest labelling
- Every page carries a "Portfolio concept · Demo" bar and a footer disclosure.
- Species conservation statuses, tracker routes, project funding bars and habitat
  pressures are **illustrative demo data** — not real population statistics,
  telemetry, assessments or fundraising. No testimonials, ratings or results
  are claimed anywhere.
- The ranger "demo sample queue" records are explicitly labelled demo records,
  loaded only when the visitor clicks the button.

## Pages (12)
1. `index.html` — long editorial homepage (hero, marquee, idea, featured species,
   scroll-driven migration map strip, habitat mosaic, tracker teaser, how
   reporting works, projects, journal teaser, sighting CTA, FAQ, newsletter)
2. `species.html` — catalogue: search + class/habitat/status filters + sort, save species
3. `species-detail.html?id=…` — profile, facts, related species, report deep-link
4. `tracker.html` — SVG demo tracker: 4 selectable animals, animated playback,
   scrub slider, stop readouts
5. `habitats.html` — six habitat profiles
6. `habitat-detail.html?id=…` — habitat detail + linked species
7. `projects.html` — project explorer with search + focus/status/habitat filters
8. `project-detail.html?id=…` — project detail, illustrative progress
9. `report.html` — 3-step validated sighting flow, live summary, confirmation reference
10. `my-sightings.html` — read-back of reports + saved species, cancel, clear-all, empty states
11. `ranger.html` — verification queue (pending → verified/rejected, reopen) +
    full project CRUD flowing into the explorer, reset-to-defaults
12. `journal.html` — demo field-journal article + validated contact form

## Identity / motion
Warm savanna editorial: sand/bone, deep forest green, ochre/clay; Fraunces serif
+ Archivo grotesque; fixed left vertical rail navigation with section numbers
(compacts on scroll; slide-in drawer + top bar on mobile); topographic contour
motifs; signature moment = scroll-driven migration path drawing across a map
strip with a moving marker and progress readout. Scroll reveals, marquee,
hover lifts, `prefers-reduced-motion` respected, skip links, labels, focus
states, aria-pressed/expanded/live regions.

## Data & persistence
All state persists **only in the visitor's browser via localStorage**
(`tf_sightings`, `tf_saved_species`, `tf_projects`, `tf_newsletter`,
`tf_messages`) and is stated in the UI. Nothing is sent to a server. A
production build would wire sightings to a real database with ranger accounts,
verified telemetry feeds, and a CRM/inbox for contact and newsletter.

## Imagery & licensing
Photography is hot-linked from Unsplash (`images.unsplash.com`), each URL
verified HTTP 200 at build time. Unsplash images are free to use under the
Unsplash License, but for a commercial client launch, replace with licensed or
client-owned photography and keep attribution records. Fonts: Google Fonts
(Fraunces, Archivo).

## Run locally
Serve the folder over HTTP (localStorage is per-origin):
`python3 -m http.server 8000` then open `http://localhost:8000/`.
Internal links are relative, so the site also works under a subpath.
