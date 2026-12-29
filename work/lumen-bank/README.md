# Lumen Bank — Concept Portfolio Website

A premium multi-page fintech / digital-bank **concept** website and working demo web app,
created by **Novelle Media** for portfolio demonstration.

> **Important:** Lumen Bank is not a real bank. There are no real accounts, balances,
> cards, rates or transactions. Nothing on this site collects passwords, card details,
> identity documents or real money. All demo data lives in the visitor's browser
> (`localStorage`) and can be reset from the dashboard.

## Pages (12)

| File | What it does |
| --- | --- |
| `index.html` | Animated hero with floating phone dashboard, marquee, feature cards, card showcase, guides |
| `accounts.html` | Search/filter 8 accounts, compare up to 3 side-by-side |
| `cards.html` | Card studio: live name preview, 6 finishes, freeze toggle, spending limit |
| `pricing.html` | Plans, live monthly-fee calculator, full fee table |
| `tools.html` | Currency converter (static demo rates, labelled), loan calculator, savings-goal planner |
| `security.html` | Security features, fraud habits, FAQ accordion |
| `resources.html` | Searchable/filterable money guides |
| `article.html?slug=…` | Dynamic article reader with related guides + copy-link |
| `signup.html` | 4-step demo account opening (no password / ID collection) with reference code |
| `dashboard.html` | Working demo workspace: balances, spending chart (7/30/90d), transfers, budgets CRUD, savings goals, transactions search, settings, reset |
| `contact.html` | Validated demo contact form + FAQ |

Shared assets: `assets/css/styles.css`, `assets/js/data.js` (content + demo seed data),
`assets/js/app.js` (all interactions), `assets/favicon.svg`.

## Animation system

- Animated gradient-mesh background + film grain + cursor glow (desktop)
- Line-mask headline reveal, staggered scroll reveals, animated counters
- Floating phone with parallax tilt, orbiting ring, floating glass chips
- SVG chart draw-in animations (hero + dashboard), animated progress bars
- Magnetic CTAs, 3D card tilt with rotating shine, card spotlight hover
- Marquee ticker, page-transition fade, animated drawer/modal/toast/tabs/accordion
- `prefers-reduced-motion` fully respected

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
# or
python3 -m http.server 8000
```

Fonts load from Google Fonts; everything else is self-contained vanilla HTML/CSS/JS.
No build step, no framework, no external images.

## Deploy

Drag the `lumen-bank` folder (or this ZIP's contents) into **Netlify Drop**, or deploy
to Vercel / GitHub Pages / any static host. All links are relative.

Note: demo data is stored per-origin in `localStorage`, so data created while previewing
via `file://` won't carry over to the deployed site — that's expected.

## Taking it to production (real client)

A live version would need, at minimum:

1. A banking licence or a licensed banking-as-a-service partner
2. Regulated KYC/AML onboarding and identity verification
3. Secure backend APIs, authentication (e.g. WebAuthn/passkeys), and audit logging
4. Payment-scheme membership / card issuing partner
5. Deposit-protection arrangements and regulatory disclosures
6. Replace the `store` helper in `app.js` with authenticated API calls,
   and the static demo FX rates with a licensed live-rates provider

The front-end structure (pages, components, calculators, dashboard) is designed to
carry over to that build.

## Honesty notes

- No fabricated testimonials, logos, ratings, customer counts or financial results.
- Every rate, fee, balance and transaction is labelled demo/illustrative in the UI.
- Footer on every page: “Concept website created by Novelle Media for portfolio demonstration.”
