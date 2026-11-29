# G-GAC Website — Great Global Academic Consultant

Official website for **Great Global Academic Consultant (G-GAC)** — *Your Gateway to Global Education*.

Education consultancy in Juba, South Sudan and Kampala, Uganda, helping students gain
admission, scholarships and study opportunities abroad.

- **Juba Office:** City Mall Malakia, 3rd Floor, Office 332, Juba, South Sudan — +211 925 742 470
- **Kampala Office:** Kabalagala, Joyna House, Shop No. 001, Ground Floor, Kampala, Uganda — +256 789 988 854
- **Email:** globalacademicssd@gmail.com

## Tech stack

- **Next.js 16** (App Router, TypeScript) + **Tailwind CSS 4** — mobile-first, responsive
- **PostgreSQL + Prisma ORM 8** — database contract in `src/prisma/contract.prisma`
  (Phase 1 pages use starter data in `src/lib/data.ts`; the DB powers Phase 2: portal + admin)
- Design: navy `#0A1F44`, royal blue `#1D4ED8`, charcoal `#1F2937`, gold `#C9A227`

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
npm start          # serve the production build
```

Phase 2 needs PostgreSQL — copy `.env.example` to `.env` and set `DATABASE_URL`,
then run `npm run contract:emit` after changing `src/prisma/contract.prisma`.

## Project plan

See **[PLAN.md](PLAN.md)** — the full plan with tick boxes: all 12 pages, dynamic features,
database schema, and Phases 1–3. Phase 1 (first 8 pages) is done:

1. Home `/` · 2. About `/about` · 3. Study Destinations `/destinations` · 4. Universities `/universities`
5. Courses `/courses` · 6. Scholarships `/scholarships` · 7. Our Services `/services` · 8. Success Stories `/success-stories`

Phase 2 adds News, Apply Now, Contact Us, Student Portal and the Admin dashboard.
Phase 3 adds security hardening, SEO/analytics, QA, documentation, training and handover.

## Deploy

The easiest deploy is [Vercel](https://vercel.com/new) (from the creators of Next.js).
Set `DATABASE_URL` in the hosting dashboard for Phase 2 features.
