# AURA REST — Sleep-Tech Waitlist Landing Page (Portfolio Concept)

A premium landing-page concept for **Novelle Media's portfolio**. AURA REST is a
concept bedside sleep companion (guided breathing light + fading sound +
sunrise wake window). It is **not a real product, shop or medical device**, and
nothing on the page makes medical, clinical or business-result claims.

> **Honesty label on every page:** "Novelle Media portfolio concept — demo data
> saved in your browser (localStorage)."

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Landing page: hero with guided breathing orb, how-it-works, sleep-cycle visualiser, concept features, validated waitlist form, FAQ teaser |
| `thank-you.html` | Confirmation that reads the saved entry back from localStorage and shows the demo position + reference |
| `faq.html` | Concept-framed FAQ accordion (one open at a time) |
| `dashboard.html` | Demo waitlist dashboard: stats, entry list with positions, delete-one, clear-all, empty state |
| `styles.css` | Design system: deep-navy night palette, one action colour (soft violet), sticky compacting header, scroll reveals, reduced-motion support |
| `app.js` | Breathing guide, cycle visualiser, form validation, localStorage waitlist, confirmation + dashboard rendering |

## Signature interactions

- **Breathing circle** — guided 4s inhale → 4s hold → 6s exhale → 2s rest,
  with start/pause/resume/reset, phase label, countdown and progress bar.
  Respects `prefers-reduced-motion` (orb stays still; label/count still guide).
- **Sleep-cycle visualiser** — bedtime input + wake-window selector (15–60 min)
  + cycle-count chips (4/5/6 illustrated 90-minute cycles, 15-minute
  falling-asleep allowance). Animated cycle bars/wave across the night update
  the demo suggested wake time. While breathing runs, the bars glow in time
  with the orb. Clearly labelled a demo illustration, not medical advice.
- **Waitlist form** — validates name, email format, interest selection and
  consent; blocks duplicate emails within this browser; saves to localStorage
  key **`aura_rest_waitlist`** and redirects to `thank-you.html?ref=…`.
- **Demo position** — the entry's order within *this browser's local list
  only*, labelled as such everywhere. There is no invented global queue number
  or member count.

## Run locally

No build step. Either open `index.html` directly, or serve the folder (best,
so all pages share one origin and the same localStorage):

```bash
cd aura-rest-landing
python3 -m http.server 8000
# then visit http://localhost:8000
```

Note: browser storage does not carry between origins — entries saved from a
`file://` preview won't appear on the `localhost` origin, and vice versa.

## Demo data & pricing

- All entries live only in the visitor's browser (localStorage). No email is
  sent; no server receives anything.
- The `$129` concept price on the homepage is labelled **demo**; no payment is
  taken.
- No testimonials, ratings, client names, logos, awards, user counts or
  health/business results appear anywhere — by design.

## Imagery & licensing

Photography is hot-linked from Unsplash (`images.unsplash.com`) with descriptive
alt text, used as concept mood imagery. Before any commercial use, replace with
properly licensed or original photography and confirm the licence terms for the
intended use; do not present stock imagery as the actual product.

## What production would wire up

- Waitlist form → email platform / CRM (e.g. Mailchimp, ConvertKit, HubSpot)
  with double opt-in, consent records and unsubscribe handling.
- Entries → backend database/API, so positions are a real global queue and the
  confirmation email carries a genuine reference.
- Dashboard → authenticated admin view over the real database (export,
  segmentation by interest, duplicate/bot protection such as CAPTCHA and
  rate limiting).
- Analytics + privacy/cookie consent, and legal review before any
  sleep-health-adjacent marketing copy is used commercially.

## Accessibility

Skip link, labelled form controls with inline errors, focus-visible states,
`aria-pressed`/`aria-expanded` on interactive controls, alt text on imagery,
mobile navigation, fluid `clamp()` type, auto-fit grids, and
`prefers-reduced-motion` support throughout.
