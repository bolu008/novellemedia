# LUMIÈRE Dental Studio — Portfolio Concept Website

A premium, multi-page concept website for a luxury dental clinic, created by
**Novelle Media** for portfolio demonstration. It is not a real client
commission; all names, prices (USD) and imagery are concept content. No
testimonials, ratings or patient results are claimed.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Hero, treatment/doctor/gallery/pricing previews, why-us, FAQ, CTA |
| `treatments.html` | Search + category filter, 12 treatment cards, detail modal, Book buttons that preselect the treatment |
| `smile-gallery.html` | Filterable gallery with lightbox |
| `doctors.html` | Six doctor profiles, filterable by specialty, direct booking links |
| `pricing.html` | Full price table, membership plans, interactive cost estimator |
| `book.html` | Multi-step booking: treatment → doctor → date → time slots (some unavailable) → patient details → review → confirmation with booking reference |
| `contact.html` | Contact details, opening hours, FAQ, validated enquiry form |
| `dashboard.html` | Patient dashboard: saved bookings/enquiries, cancel booking, clear demo data, empty states |

## Tech

- Vanilla HTML/CSS/JS — no build step, no framework.
- `assets/css/styles.css` — shared design system (ivory / deep teal / champagne gold,
  Fraunces serif + Inter sans, responsive, focus states, reduced-motion support).
- `assets/js/data.js` — treatments, doctors, gallery and plans content.
- `assets/js/app.js` — navigation/drawer, reveal animations, filters, search,
  modal/lightbox, estimator, booking flow, forms and dashboard.
- Imagery: stable `images.unsplash.com` URLs (verified HTTP 200 at build time).

## Booking & dashboard demo data

Bookings and enquiries are stored **only in the visitor's browser**
(`localStorage` keys `lumiere_bookings` and `lumiere_enquiries`). Nothing is
sent to a server. The dashboard reads that data, lets you cancel a booking,
and can clear all demo data. Deep links such as
`book.html?treatment=whitening` or `book.html?doctor=dr-ellison` preselect
options in the booking flow. To make this production-ready, replace the
`store` helper in `app.js` with API calls to your booking backend / CRM and
point the contact form at a form service.

## Deploy

This is a plain static folder — deploy anywhere:

- **Netlify:** drag the folder into Netlify Drop, or `netlify deploy --dir=.`
- **Vercel:** `vercel --prod` in this folder (framework preset: Other)
- **GitHub Pages:** push the folder contents to a repo and enable Pages
- **Any web host:** upload the folder contents to the web root

No server configuration is required; all links are relative.

---
Concept website created by Novelle Media for portfolio demonstration.
