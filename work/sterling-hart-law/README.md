# Sterling Hart LLP — Portfolio Concept Website

A premium multi-page law firm concept website created by **Novelle Media** for portfolio demonstration. It is not a real law firm, and the footer of every page states this. Website content is general legal information, not legal advice, and using the demo forms does not create an attorney-client relationship.

## Pages

| Page | Purpose |
|---|---|
| `index.html` | Hero, practice/attorney/insight previews, approach, FAQ, consultation CTA |
| `practice-areas.html` | Searchable/filterable practice areas with detail modal and consultation preselection |
| `attorneys.html` | 8 attorney profiles with practice/office filters, profile modal, booking preselection |
| `about.html` | Firm story, values, process and offices |
| `insights.html` | Searchable/filterable legal insight articles |
| `article.html?slug=...` | Dynamic article reader with related articles and copy-link button |
| `consultation.html` | 5-step consultation booking (practice → attorney → date/time → details → review) |
| `contact.html` | Offices, validated enquiry form, FAQ |
| `dashboard.html` | Demo client portal: saved consultations/enquiries, document checklist, cancel/clear |

## Development features

- Vanilla HTML/CSS/JavaScript — no build step, deployable anywhere
- Shared `assets/css/styles.css`, content in `assets/js/data.js`, behaviour in `assets/js/app.js`
- Live search and filters (practice areas, attorneys, insights)
- Detail/profile modals, dynamic article rendering from data
- Multi-step booking with weekday/time-slot availability, validation, live summary and confirmation reference
- localStorage persistence for consultations, enquiries and checklist progress
- Responsive layout, mobile drawer, sticky header, reveal animations with `prefers-reduced-motion` support
- Accessible labels, focus states, skip link, ARIA pressed states, alt text
- SEO meta and Open Graph tags per page, SVG favicon

## Demo data

Consultation requests, contact enquiries and checklist progress are stored only in the visitor's browser under `shl_` localStorage keys. Nothing is sent to a server. The dashboard can cancel consultations and clear all demo data. For a live client, replace the `store` helper in `app.js` with calls to a booking/CRM backend and add secure client authentication for the portal.

## Deploy

Upload the folder contents to any static host:

- **Netlify:** drag the folder into Netlify Drop, or connect a repo with publish directory set to this folder
- **Vercel:** import the folder as a static project (no build command)
- **GitHub Pages:** push the folder and enable Pages on the branch

## Imagery

Photography is loaded from stable `images.unsplash.com` URLs (verified at build time). Replace with licensed client photography for commercial use.
