# WAVELENGTH — Podcast Network (portfolio concept)

**Preview only — not published.** A fictional podcast-network platform built as a
website-development portfolio concept for Novelle Media. Shows, hosts, episodes,
chart positions and analytics are invented demo content and are labelled as such
on every page. No real downloads, ratings, testimonials or listener figures are
claimed anywhere.

## Pages (12)

| File | Purpose |
| --- | --- |
| `index.html` | Long homepage: hero + scroll-driven waveform, ticker, broadcast schedule, featured shows, sliding latest-episodes rail, genre tiles, show spotlight, how-listening-works, hosts, demo chart, creator studio, accessibility, FAQ, newsletter |
| `shows.html` | Catalogue with search + genre/format filters + sort |
| `show.html?id=…` | Show detail, episode list, follow, queue-all |
| `episode.html?id=…` | Episode detail, chapters (click-to-seek), save/queue, related episodes |
| `transcript.html?id=…` | Transcript reader: in-page search with highlighting, match navigation, click-to-seek timestamps, active-line follow |
| `hosts.html` | Host directory with search |
| `host.html?id=…` | Host profile, their shows and episodes |
| `playlists.html` | Playback queue (reorder/remove/clear/play), saved listener library, named playlist builder |
| `discover.html` | Labelled demo chart, fresh episodes, mood filters, genre explorer |
| `dashboard.html` | Creator dashboard: labelled demo analytics chart, uploads read-back/delete, library/queue/follow counts, clear-all |
| `upload.html` | 3-step validated episode upload with live summary and reference number |
| `contact.html` | About + validated contact/pitch form with reference number |

## How it works

- **Player:** persistent bottom bar on every page. Play/pause, seek, ±15s,
  next/previous (through your queue), volume and playback speed. Audio is a
  **demo tone loop generated in the browser with WebAudio** — no real recordings
  and no copyrighted audio. Now-playing episode, position, speed and volume
  persist between pages.
- **Persistence:** queue, saved library, follows, playlists, uploads, enquiries
  and newsletter sign-ups are stored **only in the visitor's browser via
  localStorage** (keys prefixed `wl_`). This is stated in the UI wherever it
  applies. A production version would wire accounts, real audio hosting, RSS
  feeds, a CMS and real analytics to a backend.
- **Code:** `assets/data.js` (shows/episodes/hosts/transcript seed),
  `assets/logic.js` (pure, Node-testable: filtering, sorting, queue order,
  transcript search/highlighting, upload validation, references, demo
  analytics), `assets/app.js` (player + page rendering), `assets/style.css`.
- **Design:** warm off-white, ink black, vivid coral + violet; condensed
  grotesque display type (Oswald) with Archivo body; waveform motifs,
  ticker/marquee, ON AIR pill; signature scroll-driven waveform bars and a
  sliding broadcast-schedule episode rail. Sticky compacting header, mobile
  nav, responsive layouts, `prefers-reduced-motion` support, skip links,
  labels, focus states and aria states on interactive controls.

## Imagery & licensing

Photography is hot-linked from Unsplash (`images.unsplash.com`), each URL
verified HTTP 200 at build time (2026-12-31). Unsplash photos are free to use
under the Unsplash License, but for commercial/client use they should be
replaced with licensed or commissioned artwork, and host portraits replaced
with real photography of real people. Cover art and portraits depict stock
subjects, not the fictional hosts.

## Running locally

Serve the folder with any static server, e.g. `python3 -m http.server`, and
open `index.html`. Internal links are relative, so the site also works under a
shared portfolio subpath. Note: localStorage does not carry between origins
(file preview vs. served site), so saved queues/uploads appear per origin.
