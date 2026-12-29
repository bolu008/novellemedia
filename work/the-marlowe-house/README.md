# The Marlowe House — Boutique Coastal Hotel Website

A premium multi-page portfolio concept website created by **Novelle Media**.
It is a demonstration project, not a real hotel or client commission; every page
carries a discreet footer note saying so.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Hero with live booking search bar, rooms/dining/experiences previews, gallery, offers, FAQ |
| `rooms.html` | Six rooms & suites with search, guest-capacity filter, price/size sort and a detail modal |
| `dining.html` | The Salt Room restaurant, tabbed menus (breakfast/lunch/dinner/drinks), private dining, table enquiry form |
| `experiences.html` | Filterable experiences with an add-to-itinerary feature |
| `gallery.html` | Filterable photo gallery with keyboard-navigable lightbox |
| `offers.html` | Four direct-booking offers with terms and one-tap apply into checkout |
| `book.html` | Four-step reservation flow: dates/guests → room → extras → guest details → confirmation |
| `contact.html` | Contact details, location, FAQ and a validated enquiry form |
| `dashboard.html` | Guest dashboard reading saved reservations, enquiries and itinerary |

Shared assets: `assets/css/styles.css`, `assets/js/app.js`, `assets/favicon.svg`.
Vanilla HTML/CSS/JS only — no build step, no framework.

## Interactive features

- Sticky header that solidifies on scroll, mobile drawer navigation, scroll-reveal animations (respecting `prefers-reduced-motion`)
- Booking search bar that deep-links into checkout with dates/guests pre-filled
- Rooms search + capacity filter + sorting; Reserve buttons preselect the room in checkout
- Offer codes (`LONGER`, `COASTAL`, `MIDWEEK`, `ROMANCE`) applied in checkout with minimum-stay and weekday rules
- Live price summary: room subtotal, offer discount, extras, $28/night resort fee, 12% taxes, total
- Date validation (no past check-in, checkout after check-in), night calculation, room-capacity check
- Confirmation screen with a generated reservation reference (e.g. `MH-AB12CD`)
- Dining/contact enquiry forms with validation
- Experiences itinerary, gallery filters + lightbox (arrow-key navigation)
- Accessible markup: labels, focus states, alt text, ARIA on nav/tabs/dialogs, skip link

## How the demo data works

There is no backend. Reservations, enquiries and itinerary items are stored in
the visitor's browser via `localStorage` under the keys `marlowe.reservations`,
`marlowe.enquiries` and `marlowe.itinerary`. The guest dashboard
(`dashboard.html`) reads those keys, lets you cancel a reservation or remove
itinerary items, and can clear all demo data. Nothing is sent anywhere, and no
payment is taken. To go live for a real client, point the booking/enquiry
submissions at a booking engine, CRM or form service (e.g. Formspree) and swap
the dashboard for an authenticated account area.

## Deploy

Any static host works — drag-and-drop the folder, or:

- **Netlify:** drag the folder (or the ZIP) onto app.netlify.com/drop
- **Vercel:** `vercel deploy` from inside the folder, framework preset "Other"
- **GitHub Pages:** push the folder to a repo and enable Pages on the branch root

Open `index.html` directly in a browser to preview locally; note that
`localStorage` demo data is per-browser (and per origin), so bookings made from
`file://` won't appear on the deployed site, and vice versa.

## Imagery

Photography is served from Unsplash's image CDN (`images.unsplash.com`) with
sizing parameters; each URL was verified to return HTTP 200 at build time.
Replace with licensed client photography before any commercial use.
