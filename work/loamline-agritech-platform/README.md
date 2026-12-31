# LOAMLINE — Smart Farm / Agritech Platform (Portfolio Concept)

An invented-brand, website-development portfolio concept for Emmy / Novelle Media. **Preview only — not published.** Every page is labelled a portfolio concept with demo data.

## Pages (12)
`index.html` (long homepage, 13+ sections) · `dashboard.html` (demo sensor charts + saved-record read-back/cancel/clear) · `crops.html` (search + season/water filters + sort) · `crop.html` (detail) · `irrigation.html` (scheduler with live summary + reference, create/edit/cancel) · `harvest.html` (task timeline planner) · `weather.html` (labelled demo forecast, °C/°F) · `field.html` (demo field detail) · `manager.html` (CRUD for fields/tasks) · `insights.html` (journal, category filter) · `article.html` (reading progress + bookmark) · `contact.html` (validated contact + persistent settings)

## Honesty / demo data
- LOAMLINE, its fields, sensor readings, weather forecast and crop guide values are invented sample data, labelled demo in the UI. No testimonials, ratings, client names or business results are claimed.
- Imagery is Unsplash stock (URLs verified HTTP 200 at build time); license/replace for commercial use.

## Persistence
Schedules, harvest tasks, fields, settings, bookmarks, newsletter and contact messages persist **only in the visitor's browser via localStorage** (`loamline_*` keys). Nothing is sent to a server; no irrigation hardware is controlled. A production version would wire in sensor/weather APIs, accounts, a database and alerting.

## Tech
Static HTML/CSS/JS, relative internal links only, canvas charts, sticky compacting header, mobile nav, `prefers-reduced-motion` support, skip links, labels and focus states. Open `index.html` via any static server (localStorage is per-origin).
