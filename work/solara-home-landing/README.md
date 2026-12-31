# SOLARA HOME — Residential Solar Quote Landing Page

**Novelle Media portfolio concept — demo data saved in your browser (localStorage).**

A premium landing-page concept for a residential solar quote journey. It is a
portfolio demonstration, not a real solar company: there are no testimonials,
ratings, client names, install counts or business results, and every price,
saving and payback figure is labelled a **demo estimate**.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Landing page: animated sun-path hero, savings calculator, how it works, what's included, 3-step quote form with live summary, FAQ teaser |
| `thank-you.html` | Confirmation page reading the saved lead from localStorage, with reference code and next steps |
| `faq.html` | FAQ accordion page |
| `dashboard.html` | Demo leads dashboard: lists saved quote requests, delete one, clear all, export JSON, empty state |
| `styles.css` | Design system and responsive styles |
| `app.js` | Calculator, form validation/steps, localStorage, dashboard logic |

All internal links are relative, so the folder works from any static host or
subpath.

## Run locally

```bash
cd solara-home-landing
python3 -m http.server 8000
# open http://localhost:8000
```

Use a local server (rather than opening files directly) so localStorage is
shared across pages on one origin.

## Features

- **Signature animation:** an animated sun-path arc with a travelling sun dot
  across the hero, plus scroll reveals, animated calculator numbers and hover
  states — all respecting `prefers-reduced-motion`.
- **Savings calculator:** sliders for monthly bill, roof size / panels and sun
  hours, with a live demo estimate (monthly/annual saving, generation, install
  estimate, payback). Demo model: panels × 0.43 kWp, 85% efficiency, 65% self-use
  at 24p/kWh, 35% export at 15p/kWh, capped at 92% of the annual bill.
- **Multi-step quote form (3 steps):** progress indicator, back/next,
  per-step validation (name, email format, postcode/area, bill range, consent
  checkbox), and a live summary that includes the calculator settings.
- **Lead storage:** valid submissions are appended to the `solara_leads` key in
  localStorage with a generated reference code (e.g. `SOL-XXXXXX`), then the
  visitor is sent to `thank-you.html`, which reads the lead back.
- **Dashboard:** reads the same `solara_leads` key; delete one lead, clear all,
  export JSON, with an empty state when there are no leads.
- **Design system:** warm off-white base, deep green-ink text, one action colour
  (solar amber), ~4 type sizes, hairline grids, sticky header that compacts on
  scroll with a persistent CTA, uniform cards, fluid `clamp()` type and
  auto-fit grids, mobile navigation, skip link, labels, focus states, ARIA
  attributes, and title/meta/Open Graph tags on every page.

## Honesty / demo labelling

Every page carries a visible banner: "Novelle Media portfolio concept — demo
data saved in your browser (localStorage)." No data leaves the browser.

## Imagery & licensing

Photography is loaded from Unsplash (`images.unsplash.com`) for concept purposes.
**Before any commercial use, replace the imagery or verify the licence for each
image** and keep attribution records as required.

## What production would wire to

- A CRM / lead-management backend (instead of localStorage) with server-side
  validation, spam protection and consent records
- Email/SMS notifications to the visitor and the sales team
- Address/postcode lookup and roof/satellite data for surveyed quotes
- Live tariff and export-rate data feeding the calculator
- Analytics and A/B testing on headline, calculator and form steps
- A real dashboard with authentication, lead status pipeline and reporting
