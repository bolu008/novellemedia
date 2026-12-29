# APEX Performance Club — Portfolio Concept Website

A premium multi-page fitness / performance club website created by **Novelle Media**
for portfolio demonstration. APEX Performance Club is a concept brand, not a real
client commission. No testimonials, ratings or transformation results are claimed.

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Hero, program/coach/schedule/membership previews, quick BMI check, FAQ, CTA |
| `programs.html` | 8 programs with live search, goal + level filters, detail modal |
| `coaches.html` | 6 coach profiles with specialty filter; booking preselects the coach |
| `schedule.html` | Weekly schedule (23 classes), day + type filters, spots remaining, book/cancel |
| `membership.html` | 3 plans, monthly/annual toggle with live pricing, comparison table |
| `tools.html` | BMI calculator (metric/imperial), calorie/TDEE estimator, 1RM calculator |
| `join.html` | 4-step signup: plan → details → goals → review → confirmation with member reference |
| `contact.html` | Contact details, hours, FAQ, validated enquiry form |
| `dashboard.html` | Member dashboard reading saved membership, bookings and enquiries |

## Tech

- Vanilla HTML / CSS / JavaScript — no build step, no framework.
- Shared `assets/css/styles.css` and `assets/js/app.js`, `assets/favicon.svg`.
- Responsive layout, sticky header, mobile drawer, reveal animations with
  `prefers-reduced-motion` support, labelled forms, focus states, ARIA where needed.
- SEO meta + Open Graph tags on every page.
- Imagery: stable `images.unsplash.com` URLs (verified HTTP 200 at build time).

## Demo data (localStorage)

This concept has no backend. Interactive flows save to the visitor's browser:

- `apex_membership` — completed join flow (plan, billing, goals, member reference)
- `apex_bookings` — class bookings from `schedule.html`
- `apex_enquiries` — messages from `contact.html`

`dashboard.html` reads all three, lets you cancel bookings, and can clear all
demo data. The join flow is a **demo checkout**: no payment is collected and no
card details are requested. To go live for a real client, connect the forms to a
backend/CRM and a payment provider (e.g. Stripe Checkout).

## Deploy

Any static host works — drag the folder into Netlify, or:

- **Netlify / Vercel:** import the folder as a static site, no build command.
- **GitHub Pages:** push the folder contents to a repo and enable Pages.
- **Local preview:** `python3 -m http.server 8000` inside this folder, then open
  `http://localhost:8000`.

Prices are in USD. Annual billing = 10 × monthly (two months free).
