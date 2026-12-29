# Northloop — SaaS Portfolio Concept Website

A premium multi-page B2B SaaS website + working demo web app, created by **Novelle Media** as a portfolio concept. Northloop is a fictional operations/analytics platform; it is not a real client commission, and the site contains no fabricated testimonials, customer logos, ratings or results. Every page carries the footer note: “Concept website created by Novelle Media for portfolio demonstration.”

## Pages (11 separate HTML files)

| Page | What it does |
|---|---|
| `index.html` | Hero with HTML/CSS product dashboard mockup + live SVG chart, feature highlights, workflow, integrations preview, pricing preview, FAQ |
| `features.html` | Searchable/filterable library of 12 features with detail modals + comparison table |
| `product.html` | Interactive product tour — Analytics / Projects / Automations / Reports tabs with working charts and an automation-savings slider |
| `pricing.html` | Monthly/annual toggle, 3 plans, seat calculator with live totals, full comparison table, FAQ |
| `integrations.html` | Searchable/filterable directory of 14 integrations; connect/disconnect toggles persist in localStorage |
| `use-cases.html` | Generic scenarios by team with filters and detail modals (labelled illustrative, not customer stories) |
| `resources.html` | Searchable/filterable article library |
| `article.html?slug=…` | Dynamic article reader with full content + related resources (6 articles) |
| `signup.html` | 4-step workspace signup (plan/seats → account → workspace → review) with validation, live price summary, plan preselection via URL (`?plan=growth&billing=annual&seats=25`), confirmation + workspace reference. No password collected. |
| `dashboard.html` | Working demo workspace: KPI cards, revenue/task SVG charts with 7/30/90-day switching, task CRUD (add, change status, delete, search/filter), team capacity, activity feed generated from your actions, settings toggles, reset demo data |
| `contact.html` | Validated sales/support enquiry form (saved locally) + FAQ |

## Tech

- Vanilla HTML/CSS/JS — no build step, no framework, no chart CDN (charts are hand-rolled inline SVG)
- Shared `assets/css/styles.css`, `assets/js/data.js` (content), `assets/js/app.js` (logic)
- Product visuals are HTML/CSS mockups; no stock photography required
- Responsive, mobile drawer, sticky header, reveal animations with `prefers-reduced-motion` support, skip link, labels/focus states/ARIA, SEO + Open Graph meta per page, `assets/favicon.svg`
- Fonts: Inter via Google Fonts (falls back to system sans offline)

## Demo data

All state lives in the visitor's browser `localStorage` (keys prefixed `nl_`): connected integrations, signup workspace, dashboard tasks/activity/settings, and contact enquiries. The dashboard seeds clearly-labelled sample data on first visit; **Settings → Reset demo data** clears and reseeds it. Nothing is sent to a server.

For a live client version you would swap the `store` helper in `app.js` for API calls to a real backend (auth, billing via Stripe, email via a form service/CRM) — the UI flows are already structured for that.

## Deploy

Upload the `northloop-saas/` folder to any static host:

- **Netlify / Vercel:** drag-and-drop the folder, or connect a repo with no build command and publish directory set to this folder
- **GitHub Pages:** push the folder contents to a repo and enable Pages on the branch
- **Any web server:** copy the folder into the web root; `index.html` is the entry point

## Pricing logic (for reference)

Starter $12, Growth $24, Scale $49 per seat/month. Annual billing = 10 × monthly per seat (two months free); the calculator and signup summary share this logic from `data.js`.
