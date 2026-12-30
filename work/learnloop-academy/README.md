# LearnLoop — Online Learning Platform (Portfolio Concept)

A premium multi-page LMS concept website designed and built by **Novelle Media**
(AI Video Creation & Production · Website Design & Development) as a portfolio piece.

> **Honesty note:** LearnLoop is a fictional portfolio concept. All courses,
> instructors, prices, plans, articles, analytics and certificates are demo
> content. No real payment is processed, no account is created, and nothing is
> sent to a server.

## Pages (12)

| Page | Purpose |
| --- | --- |
| `index.html` | Hero, featured-course carousel, categories, how-it-works |
| `courses.html` | Catalogue with search, category/level/duration filters, sorting |
| `course.html?id=` | Course detail: outcomes, curriculum accordion, instructor, enrol |
| `lesson.html?course=` | Lesson player: sidebar, completion, progress ring, notes |
| `quiz.html?course=` | 5-question quiz with per-question feedback, pass mark, retake |
| `checkout.html` | 3-step simulated checkout: details → demo payment → review |
| `dashboard.html` | Enrolled courses, streak, certificates, orders, reset |
| `instructor.html` | Animated analytics charts (labelled demo data) |
| `journal.html` | Editorial index with topic filter |
| `article.html?id=` | Article reader |
| `pricing.html` | Plans with monthly/yearly toggle flowing into checkout |
| `contact.html` | Validated contact form with saved-message reference |

## Development functionality

- **Catalogue:** live search + category/level/duration filters + 6 sort orders.
- **Basket drawer:** add/remove courses and plans from anywhere; badge count.
- **Checkout:** validated multi-step flow, live order summary, promo codes
  (`LOOP20` = 20% off, `WELCOME10` = 10% off), 7.5% demo tax, confirmation
  reference (`LL-XXXXXX`).
- **Lesson player:** per-course completion tracking, animated progress ring/bar,
  prev/next navigation, per-lesson notes — all persisted.
- **Quiz:** instant per-question feedback with explanations, 70% pass mark,
  best score saved, retake.
- **Dashboard:** starts honestly empty (no seeded enrolments); reads back
  enrolments, progress rings, streak derived from saved activity, demo
  certificates (100% lessons + quiz pass), demo orders, and a full reset.
- **Instructor insights:** animated bar/line/donut canvas charts (demo data).
- **Motion:** page transitions, scroll reveals, floating blobs, marquee,
  draggable/keyboard carousel, magnetic buttons, animated counters/rings —
  all respecting `prefers-reduced-motion`.

## Persistence & production wiring

All state persists **only in the visitor's browser** via `localStorage`
(keys prefixed `learnloop_`). A production LMS would wire this front-end to:

- a real backend/API for accounts, enrolments and progress sync;
- a payment provider (e.g. Stripe/Paystack) for checkout and subscriptions;
- video hosting/streaming with captions and transcripts for lessons;
- verifiable certificate issuance and an instructor analytics pipeline;
- email/CRM delivery for the contact form.

## Assets & licensing

Photography is hot-linked from Unsplash (`images.unsplash.com`) for concept
purposes. Before any commercial use, replace with properly licensed imagery.
Typography: Outfit + Plus Jakarta Sans via Google Fonts.

## Running locally

Any static server works, e.g. `python3 -m http.server` in this folder.
All internal links are relative, so the site also works under a subpath such
as `novellemedia.vercel.app/work/learnloop-academy/`.
