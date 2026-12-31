# MEDCARE — Telehealth Appointment Platform (Portfolio Concept)

A premium multi-page website concept by **Novelle Media**. MEDCARE is a demo:
all doctors are fictional, fees/availability/plans are demo data, and no real
consultation, diagnosis, prescription or payment takes place.

## Pages
- `index.html` — home, carousel, scroll-scrubbed "care path" signature moment
- `doctors.html` — search + filters (specialty/language/availability/video-or-chat) + sort + favourites over 9 fictional demo doctors
- `doctor.html?id=…` — demo doctor detail, demo fee, next-available slots
- `booking.html?doctor=…` — multi-step booking: doctor → date/slot (deterministic demo availability, taken slots disabled) → validated patient details → live summary → confirmation reference (MC-XXXXXX)
- `intake.html` — guided symptom intake suggesting a specialty + urgency guidance. **Not a diagnosis**; emergencies are directed to urgent care
- `dashboard.html` — reads appointments from localStorage; reschedule (slot re-check) / cancel / clear; favourites; empty states
- `prescriptions.html` — booked-visit list (no prescriptions issued in demo) + clearly labelled demo examples
- `messages.html` — compose/save/delete demo messages locally
- `articles.html` / `article.html?id=…` — health journal with category filter and reader (general information, not medical advice)
- `plans.html` — demo plans with monthly/annual toggle
- `contact.html` — validated contact form saved locally

## Demo data & localStorage
State persists only in the visitor's browser:
`medcare_appointments`, `medcare_favourites`, `medcare_messages`,
`medcare_contact`, `medcare_plan`. Nothing is pre-seeded and nothing is sent
anywhere. A production version would wire this to verified clinician records,
a real booking engine, secure messaging, e-prescribing and a payment provider,
with appropriate clinical governance and privacy compliance.

## Imagery
Stock photography is loaded from Unsplash (images.unsplash.com) for concept
purposes. Before any commercial use, replace with properly licensed imagery
and verify each photo's licence and model/property releases for medical use.

## Accessibility & motion
Skip link, labelled controls, focus states, aria-pressed/current states,
titles/meta/OG per page, `prefers-reduced-motion` respected, skeleton loading
states, relative internal links throughout (safe under a portfolio subpath).
