# NEONCLASH ARENA — portfolio concept (preview only, not published)

An esports/gaming tournament platform concept for Emmy / Novelle Media.
**Every team, player, coach, prize, date, score and result is fictional demo data.**
No real league, event, payment or registration exists.

## Pages (12)
index (long homepage, scroll-driven bracket) · tournaments (search/filter/sort) ·
tournament (?id= detail) · bracket (viewer) · teams (filter) · team (?id= profile) ·
schedule (status/event/team filters) · join (3-step validated entry, ARENA-XXXXXX ref) ·
dashboard (player HQ: read-back / withdraw / clear / empty state) ·
organiser (enter/edit results, winners advance) · rules (rulebook + demo journal) · contact.

## Data & persistence
All state persists **only in the visitor's browser via localStorage**
(keys: neonclash_entries_v1, neonclash_bracket_v1, neonclash_contact_v1, newsletter).
Nothing is sent to a server. A production build would wire authenticated accounts,
a database, payment processing, match-server APIs, streaming and moderation.

## Tech
Static HTML/CSS/JS, relative internal links, Google Fonts (Oswald / Space Grotesk /
JetBrains Mono), Unsplash stock imagery (verified HTTP 200 at build time; replace with
licensed media for commercial use). Sticky compacting HUD header, live-match demo ticker,
mobile nav, responsive layouts, prefers-reduced-motion support, skip link, labels,
focus states and aria attributes.

## Run locally
`python3 -m http.server 8000` in this folder, then open http://localhost:8000
(localStorage is per-origin, so use one origin for join → dashboard testing).
