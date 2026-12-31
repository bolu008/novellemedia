# PLINTH — Museum of Light & Material (portfolio concept)

Fictional interactive museum / digital exhibition platform. **Preview only — not published.**
All exhibitions, artworks, artists, curators, dates, prices and the address are demo/fictional and labelled as such on every page. No testimonials, ratings or results are claimed.

## Pages (12)
index (12-section home) · exhibitions (search + era/medium/status filters + sort) · exhibition (detail) · artwork (zoom/lightbox) · tour (5-room guided step-through with progress, resumes) · collection (artwork search) · visit-list (saved items) · planner (live summary + demo confirmation reference) · dashboard (curator CRUD add/edit/delete, booking read-back/cancel, clear/reset, empty states) · journal · article · contact (validated form).

## Persistence
localStorage only, stated in UI: `plinth_saved`, `plinth_visit`, `plinth_visit_draft`, `plinth_exhibitions`, `plinth_artworks`, `plinth_tour_step`, `plinth_newsletter`, `plinth_messages`. Production would wire ticketing/payment, an authenticated CMS/API, CRM/email and licensed imagery (current photos are Unsplash stock).

## Run
`python3 -m http.server` in this folder, open index.html. Relative internal links only.
