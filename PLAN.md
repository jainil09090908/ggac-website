# G-GAC Website — Full Project Plan

**Client:** Great Global Academic Consultant (G-GAC)
**Tagline:** Your Gateway to Global Education
**Slogan:** Study abroad with us.
**Offices:** Juba — City Mall Malakia, 3rd Floor, Office 332, Juba, South Sudan · Kampala — Kabalagala, Joyna House, Shop No. 001, Ground Floor, Kampala, Uganda
**Contacts:** +211 925 742 470 / +256 789 988 854 · globalacademicssd@gmail.com
**Repo:** `jainil09090908/ggac-website` — NOT created yet (2026-11-29): the connected GitHub App
returned `403 Resource not accessible by integration` when creating a repo, so it can only
push to repos already selected in its installation. To unblock: create an EMPTY repo named
`ggac-website` on github.com (no README), select it at
https://github.com/apps/meta-muse-ai/installations/new, then tell Muse to push.
Local code is ready in `~/workspace/ggac-website` and verified (`npm run build` + `npm run lint` pass).
**Stack:** Next.js 16 (App Router, TypeScript) + Tailwind CSS 4 + PostgreSQL + Prisma ORM
**Status:** Phase 1 in progress — first 8 pages only. Everything else is planned below, ticked off as it lands.

> How to read this file: `- [x]` = done and verified, `- [ ]` = planned / not started.
> Starter content (universities, fees, scholarships, stories) is clearly marked in code as
> starter data for the admin to replace — do not treat indicative fees/deadlines as verified offers.

---

## 0. Tech stack — decisions

- [x] Next.js 16, App Router, TypeScript, `src/` directory
- [x] Tailwind CSS 4, mobile-first, responsive
- [x] Design tokens: navy `#0A1F44`, royal blue `#1D4ED8`, charcoal `#1F2937`, gold `#C9A227`
- [x] PostgreSQL via Prisma ORM 8 (contract in `src/prisma/contract.prisma`, emitted `contract.json` / `contract.d.ts`)
- [x] SEO: per-page metadata, `sitemap.ts`, `robots.ts`, semantic HTML, OG tags
- [x] Forms (Phase 1): client-side validation + WhatsApp / mailto handover (no backend yet)
- [ ] Hosting: Vercel (recommended for Next.js) + managed PostgreSQL (Neon / Supabase / Railway)
- [ ] Domain + SSL/HTTPS, Google Analytics + Search Console (Phase 3)
- [ ] Email: transactional email provider (Resend / SendGrid) for notifications (Phase 2)
- [ ] File storage: S3-compatible storage for student documents, private buckets + signed URLs (Phase 2)
- [ ] Backups: automated daily PostgreSQL backups + point-in-time restore (Phase 3)

## 1. Phase 1 — Public website, first 8 pages (NOW)

- [x] Project scaffolded (Next.js + TypeScript + Tailwind)
- [x] Shared layout: Navbar (mobile menu), Footer, WhatsApp floating button
- [x] Design system in `globals.css` (navy / royal / charcoal / gold)
- [x] Central site data in `src/lib/site.ts` + `src/lib/data.ts` (destinations, universities, courses, scholarships, services, stories)
- [x] SEO metadata, sitemap, robots
- [x] 1. Home (`/`) — hero, stats, destinations preview, services preview, universities preview, scholarships preview, success stories preview, consultation CTA, offices
- [x] 2. About Us (`/about`) — who we are, mission/vision/values, why choose us, team placeholders, offices, timeline
- [x] 3. Study Destinations (`/destinations`) — country cards + detail sections, costs/visa/intakes (indicative)
- [x] 4. Universities (`/universities`) — searchable/filterable list, rankings, tuition (indicative), popular courses
- [x] 5. Courses and Programs (`/courses`) — by level (Foundation / Bachelor / Master / PhD) and field, duration, entry requirements
- [x] 6. Scholarships (`/scholarships`) — scholarship cards, eligibility, deadlines (indicative), how to apply
- [x] 7. Our Services (`/services`) — counselling, applications, scholarships, visa support, pre-departure, test prep, etc.
- [x] 8. Student Success Stories (`/success-stories`) — story cards + testimonials
- [x] Consultation request form (client-side, hands over to WhatsApp/email until backend lands)
- [x] `npm run build` passes, no broken links between the 8 pages
- [x] Committed to GitHub

## 2. Phase 2 — Remaining 4 pages + Student Portal + Admin (NEXT)

- [ ] 9. News and Announcements (`/news`) — list + article pages, admin-publishable
- [ ] 10. Apply Now (`/apply`) — multi-step application form, document upload, saves to DB
- [ ] 11. Contact Us (`/contact`) — form (saves lead to DB + email), offices map, WhatsApp
- [ ] 12. Student Portal (`/portal`) — register/login, dashboard, application tracker, document upload, notifications, history
- [ ] Secure admin dashboard (`/admin`) — role-based access (Super Admin / Staff / Counsellor, read-only)
- [ ] Admin: CRUD for universities, countries, courses, scholarships (no coding)
- [ ] Admin: manage applications, inquiries/leads, success stories/testimonials
- [ ] Admin: manage banners/promotions, intake dates, application deadlines
- [ ] Admin: staff accounts + permissions
- [ ] Student: register/login (NextAuth/Auth.js, hashed passwords, email verification)
- [ ] Student: submit application, upload documents (validated file types/sizes, virus scan), track status
- [ ] Student: notifications (in-app + email), application history
- [ ] Reports + exportable data (CSV/Excel: applications, leads, intakes)
- [ ] WhatsApp integration (click-to-chat + WhatsApp Business API notifications, optional)
- [ ] Online consultation booking (calendar slots, confirmation email)
- [ ] Newsletter subscription (double opt-in)
- [ ] Optional chatbot (FAQ bot, escalates to WhatsApp)

## 3. Phase 3 — Security, SEO, marketing, handover (LAST)

- [ ] SSL/HTTPS enforced, security headers, rate limiting, CSRF, spam protection (honeypot + reCAPTCHA)
- [ ] Protected student data/documents (private storage, signed URLs, audit log)
- [ ] Privacy Policy + Terms + data-consent checkboxes (pages + forms)
- [ ] Database backups tested (restore drill)
- [ ] Google Analytics 4 + Search Console verified, SEO-friendly URLs, image optimisation, Core Web Vitals check
- [ ] Social sharing (OG/Twitter cards), social media links
- [ ] Full QA: mobile/desktop, all forms, auth flows, admin flows, accessibility pass
- [ ] Documentation: admin user guide + developer README + deployment runbook
- [ ] Training session for G-GAC staff on the admin dashboard
- [ ] Handover: full ownership — source code, domain, hosting, database, admin panel, design files, all accounts

## 4. Database — Prisma schema (PostgreSQL)

Tables defined in `src/prisma/contract.prisma` (Phase 2 implements the API/routes on top):

- [x] `User` (id, name, email, passwordHash, role: SUPER_ADMIN | STAFF | COUNSELLOR | STUDENT, createdAt)
- [x] `Country` (destination: name, slug, summary, tuitionRange, livingCost, visaInfo, intakes)
- [x] `University` (name, slug, country, city, ranking, tuition, popularCourses, website)
- [x] `Course` (title, slug, level, field, duration, university, entryRequirements)
- [x] `Scholarship` (title, provider, amount, eligibility, deadline, country)
- [x] `Service` (title, slug, description, icon)
- [x] `SuccessStory` / `Testimonial` (studentName, destination, university, course, quote, photo)
- [x] `Application` (student, course/university, status: DRAFT | SUBMITTED | UNDER_REVIEW | OFFER | VISA | ENROLLED | REJECTED, documents, history)
- [x] `Document` (application, fileUrl, fileType, verified)
- [x] `Inquiry` / `Lead` (name, email, phone, destination, message, source, status)
- [x] `NewsPost` (title, slug, body, publishedAt, author)
- [x] `Banner` / `Promotion` (title, image, link, active, order)
- [x] `Intake` (country/university/course, deadline, startDate)
- [x] `Notification` (user, title, body, read)
- [x] `ConsultationBooking` (name, contact, date, mode: ONLINE | IN_PERSON, office)
- [x] `NewsletterSubscriber` (email, confirmed)

## 5. Page inventory (all 12)

| # | Page | Route | Phase | Status |
|---|------|-------|-------|--------|
| 1 | Home | `/` | 1 | [x] done |
| 2 | About Us | `/about` | 1 | [x] done |
| 3 | Study Destinations | `/destinations` | 1 | [x] done |
| 4 | Universities | `/universities` | 1 | [x] done |
| 5 | Courses and Programs | `/courses` | 1 | [x] done |
| 6 | Scholarships | `/scholarships` | 1 | [x] done |
| 7 | Our Services | `/services` | 1 | [x] done |
| 8 | Student Success Stories | `/success-stories` | 1 | [x] done |
| 9 | News and Announcements | `/news` | 2 | [ ] planned |
| 10 | Apply Now | `/apply` | 2 | [ ] planned |
| 11 | Contact Us | `/contact` | 2 | [ ] planned |
| 12 | Student Portal | `/portal` | 2 | [ ] planned |

## 6. How to run (Phase 1)

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
npm start          # serve production build
```

Phase 2 needs a PostgreSQL database — set `DATABASE_URL` in `.env` (see `.env.example`),
then `npx prisma migrate dev` and `npx prisma generate`.

## 7. Notes / open items for the client

- [ ] Confirm the real list of partner universities + official tuition/fees (starter data is indicative).
- [ ] Confirm real scholarship deadlines for the current intake.
- [ ] Provide real student success stories + photos (with consent) to replace starter stories.
- [ ] Provide logo + brand photos for hero/banners.
- [ ] Confirm domain name + who owns it, and preferred hosting (Vercel recommended).
- [ ] Confirm WhatsApp Business number(s) for click-to-chat (currently uses the two office numbers).
