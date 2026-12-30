# Halo Home — Smart Living (Novelle Media Portfolio Concept)

Premium smart-home brand concept website for Emmy's Novelle Media portfolio.
Slug: `halo-home-smart-living` · Intended route: `novellemedia.vercel.app/work/halo-home-smart-living/`

## Honest labelling
- Halo Home is a fictional demonstration brand. Every page carries a portfolio-concept banner and footer note.
- All prices, bundle savings, delivery/tax figures, promo code (HALO10) and energy readouts are **demo** values, labelled as such in the UI.
- Checkout is a validated demo flow — no real payment is taken and card details are never stored.
- No testimonials, ratings, awards, client logos, counts, business results or compatibility certifications are claimed. Copy only says the concept is designed to work with popular voice assistants.
- Data (cart, demo orders, bundle, room state, enquiries) persists **only in the visitor's browser via localStorage**. A production build would connect a real backend, payment provider, CRM and device cloud.

## Pages (11)
`index.html` (hero carousel + live room), `shop.html` (search/filter/sort), `product.html?id=` (finish/quantity/specs),
`demo.html` (interactive room), `bundle.html` (bundle builder), `support.html` (FAQ accordion + guides),
`journal.html`, `article.html?id=`, `checkout.html` (multi-step demo checkout), `contact.html`, `dashboard.html`.
Shared `style.css` + `app.js`. All internal links are relative.

## Signature design & motion
Dark glassmorphism with neon cyan/violet glow, ambient gradient mesh + grid, rounded glass panels.
Interactive room scene: light switch + brightness slider visibly change glow/dim, temperature slider,
security arm/disarm switch, Morning/Movie/Night/Away scene presets, live demo energy estimate.
Plus product carousel, scroll reveals, marquee, magnetic/glow buttons, animated cart drawer, toast.
`prefers-reduced-motion` is respected.

## Imagery
Stock photography via stable `images.unsplash.com` URLs with alt text. Replace with licensed
photography before any commercial use.

## Run locally
`python3 -m http.server 8000` in this folder, then open `http://localhost:8000/`.
