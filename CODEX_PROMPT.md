# Build the Blue & White HRMS website (full stack)

You are building a production website for **Blue & White HR Management Services**, an HR outsourcing firm in India (Mumbai, Thane, Mangalore, Udupi). It replaces the current static site at https://blueandwhite.co.in/. It must be deployable to **Vercel**.

Work in this repository. A Next.js 15 starter already exists here (App Router, TypeScript, Tailwind CSS v4, `src/` directory, `@/*` import alias). Dependencies are not installed yet. Run `npm install` first.

Work in the phases below, in order. After each phase, run `npm run lint`, `npx tsc --noEmit` and `npm run build`, fix every error, and commit with a clear message before you move on.

---

## 1. Tech stack (use exactly this)

| Concern | Choice |
|---|---|
| Framework | Next.js 15 App Router, React 19, TypeScript strict mode, Server Components by default, Server Actions for mutations |
| Styling | Tailwind CSS v4. No Bootstrap, no jQuery, no animation libraries |
| Database | Postgres on Neon (via Vercel Marketplace), `DATABASE_URL` env var |
| ORM | Drizzle ORM + drizzle-kit migrations (`src/db/schema.ts`, `drizzle/` folder) |
| Auth | Better Auth, email + password, sessions in Postgres. Two roles: `admin`, `client` |
| File storage | Vercel Blob. CVs and client documents must be **private**, served only through an authorised route handler |
| Email | Resend (`RESEND_API_KEY`). If the key is missing, log the email to the console instead of failing |
| Validation | Zod, shared between client and server |
| Spam protection | Cloudflare Turnstile on all public forms + hidden honeypot field + per-IP rate limit (5 submissions / 10 min, stored in Postgres) |
| Markdown | Blog posts stored as Markdown, rendered with `react-markdown` + `remark-gfm`, sanitised |
| Icons | `lucide-react` (one icon set only) |
| Fonts | `next/font/google`: Jost (headings) and Open Sans (body), matching the current brand |

Create `.env.example` listing every variable with a comment:
`DATABASE_URL, BETTER_AUTH_SECRET, BETTER_AUTH_URL, BLOB_READ_WRITE_TOKEN, RESEND_API_KEY, MAIL_FROM, MAIL_TO_ENQUIRIES (default info@blueandwhite.co.in), NEXT_PUBLIC_TURNSTILE_SITE_KEY, TURNSTILE_SECRET_KEY, NEXT_PUBLIC_SITE_URL (https://blueandwhite.co.in), NEXT_PUBLIC_GA_ID (optional)`.

Never commit `.env*` files except `.env.example`.

---

## 2. Content and brand

- Copy the **text and images** from the live site: `/`, `/about-us.html`, `/services.html`, `/what-we-offer.html`, `/contact-us.html`. Download the images into `public/images/` and convert photos to WebP at no more than 2x their display size. Recreate the logo as an optimised WebP (under 20 KB) or SVG; the current PNG is 279 KB.
- Brand colours: primary blue `#355EFC`, light blue accent `#46ABDF`, dark navy text `#0E2E50`. Darken the light blue for text use so it passes WCAG AA 4.5:1 (about `#1E6FA8`).
- Use one brand name everywhere: **"Blue & White HR Management Services"** (short form "Blue & White"). Use Indian English ("labour", "organisation").
- Phone numbers: +91 74069 73010 and +91 97696 97211. Email: info@blueandwhite.co.in. Hours: 10:00 am – 7:00 pm (mark the working days as a TODO).
- Facts the business must confirm. Put these in **one file**, `src/content/site.ts`, as clearly marked `TODO` values, and render them from there:
  - years of experience (the old site says both "15+" and "30+"; use `TODO_YEARS`)
  - office street address(es), legal entity name, GSTIN
  - real social media URLs (Facebook, LinkedIn, X). Hide any icon whose URL is empty
  - client count, employees managed, satisfaction % (hide the stats block if unset)
  - testimonials with real names and companies
- Never ship lorem ipsum or template labels such as "Call to Action".

---

## 3. Public site (routes)

| Route | Content |
|---|---|
| `/` | Hero with one clear H1 and a specific CTA ("Book a free HR compliance check") plus a WhatsApp secondary CTA; about summary; stats; 8 service cards; why choose us; locations; testimonials; enquiry form |
| `/about` | About, mission and vision (`#mission`), team (`#team`), testimonials (`#testimonials`) |
| `/services` | Overview of all 8 services |
| `/services/[slug]` | One page per service, each with its own title, description, details list and a CTA at the end. Slugs: `hr-compliance`, `payroll-management`, `recruitment-staffing`, `training-development`, `hrms-software`, `contract-labour-management`, `hr-consultancy`, `hr-outsourcing` |
| `/careers`, `/careers/[slug]` | Open jobs from the database, and an application form with CV upload |
| `/blog`, `/blog/[slug]` | Published posts with pagination, reading time, and Article JSON-LD |
| `/contact` | Enquiry form, phone, email, WhatsApp, addresses, and a link to Google Maps (no heavy map embed above the fold) |
| `/privacy-policy`, `/terms` | Full pages. The privacy policy must cover India's DPDP Act 2023: data collected by each form, purpose, retention, processors (Neon, Vercel, Resend, Cloudflare, Google Analytics if enabled), rights, and a grievance contact |
| `not-found.tsx` | Branded 404 with navigation and contact links |

Add 301 redirects in `next.config.ts` from all old URLs: `/index.html → /`, `/about-us.html → /about`, `/services.html → /services`, `/what-we-offer.html → /services`, `/contact-us.html → /contact`, `/thankyou.html → /contact`.

Shared layout: a sticky header with an accessible mobile menu, and a footer with services, quick links that use real anchors, contact details, social links, policy links, and "© {current year} Blue & White HR Management Services. All rights reserved."

Mobile: replace the separate floating WhatsApp and back-to-top buttons with **one sticky bottom bar** (Call · WhatsApp · Enquire), shown below 768 px only. It must never cover content: add bottom padding to the page and respect `env(safe-area-inset-bottom)`.

---

## 4. Forms (public)

All forms use Server Actions, Zod validation, Turnstile, a honeypot field and the rate limit. They show inline field errors and a success state on the same page (no redirect to a thank-you page).

1. **Enquiry form** (home and contact): name, company (optional), email, phone, city (select: Mumbai, Thane, Mangalore, Udupi, Other), service of interest (select of the 8 services), message, and a consent checkbox linking to the privacy policy. Save it to the `enquiries` table and email `MAIL_TO_ENQUIRIES`.
2. **Job application**: name, email, phone, current location, experience in years, a CV file (PDF/DOC/DOCX only, max 5 MB, check the MIME type and file signature on the server), cover note, and consent. Upload the CV to private Blob, save it to `applications`, and email the admin.

Phone inputs: `type="tel" inputMode="tel" autoComplete="tel"`. Validate Indian mobiles (10 digits, optional +91). Every input needs a visible `<label>`, `autocomplete` tokens, and error messages linked with `aria-describedby`.

---

## 5. Database schema (Drizzle)

Better Auth tables (user, session, account, verification), with a `role` column on user (`admin` | `client`) and an optional `clientId`.

- `enquiries`: id, name, company, email, phone, city, service, message, status (`new` | `contacted` | `qualified` | `closed`), notes, ip_hash, created_at
- `jobs`: id, slug (unique), title, location, employment_type, experience, description_md, is_open, created_at, updated_at
- `applications`: id, job_id (FK), name, email, phone, location, experience_years, cv_blob_path, cover_note, status (`new` | `shortlisted` | `rejected` | `hired`), created_at
- `posts`: id, slug (unique), title, excerpt, body_md, cover_image_url, status (`draft` | `published`), published_at, author_id, created_at, updated_at
- `clients`: id, company_name, contact_name, email, phone, gstin, created_at
- `client_documents`: id, client_id (FK), title, category (`payslips` | `compliance` | `invoices` | `reports` | `other`), period (e.g. `2026-11`), blob_path, uploaded_by, created_at
- `audit_log`: id, actor_user_id, action, entity, entity_id, created_at (write to it on every admin mutation)
- `rate_limits`: key, window_start, count

Add `npm run db:generate`, `db:migrate` and `db:seed` scripts. The seed creates:
- an admin user from `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` env vars (never hard-coded)
- one sample job, one draft post and one demo client, each clearly marked as sample data

---

## 6. Admin panel (`/admin`, role `admin` only)

Enforce access on the server in every page, every Server Action and every route handler, not only in middleware.

- **Dashboard**: counts of new enquiries and applications this week, and the latest 5 of each.
- **Enquiries**: table with search, filter by status, service and city, a detail view, a status change, notes, and CSV export.
- **Jobs**: create, edit, open/close and delete, with a Markdown editor that has a preview.
- **Applications**: list by job, filter by status, a secure CV download link, and a status change.
- **Blog**: create, edit, publish/unpublish, cover image upload (public Blob), and a slug that is auto-generated but editable.
- **Clients**: create clients, invite a client user (creates an account and emails a set-password link), deactivate a user.
- **Client documents**: upload one or more files for a client with category and period, and delete them.
- **Users**: list admin and client users, reset passwords.

Use plain server-rendered tables and forms. Make it keyboard-accessible and usable at 1024 px and above; at phone width it only needs to be readable.

---

## 7. Client portal (`/portal`, role `client` only)

- Login at `/login` (shared with admin; redirect by role), forgot-password and reset-password flows via email.
- Portal home: company name and a list of that client's documents, grouped by category, filterable by period.
- Downloads go through `/api/documents/[id]`. That handler checks the session and that `document.client_id === user.clientId`, then streams the private Blob. A client must never be able to fetch another client's file. **Write a test for this.**
- A change-password page.

---

## 8. Audit fixes the new build must satisfy

Each item comes from the audit of the old site. Treat them as acceptance criteria.

- **Data and privacy**: forms post only to this app (no third-party form handler); privacy policy and terms exist and are linked from the footer and next to every submit button; consent is captured.
- **Links**: no `href=""` or `href="#"`; social icons hidden when there is no URL; `tel:` links with no spaces (`tel:+917406973010`); every footer anchor points to a real section id.
- **SEO**:
  - every page has a unique `<title>` (60 characters or fewer) and a meta description, set with the `metadata` API
  - a canonical URL on every page
  - Open Graph and Twitter tags, with a default share image generated with `next/og`
  - `app/sitemap.ts` (static pages, services, published posts, open jobs) and `app/robots.ts`
  - JSON-LD: Organization and LocalBusiness on the home page (from `site.ts`), Service on service pages, Article on posts, JobPosting on open jobs
  - exactly **one H1 per page**, with headings in order (H2 for sections, H3 for cards)
  - www redirects to the bare domain (set in Vercel domain settings; document it in the README)
- **Accessibility (WCAG 2.2 AA)**:
  - a skip link and a `<main id="main">` landmark
  - visible `:focus-visible` styles on every interactive element
  - text contrast of at least 4.5:1
  - meaningful `alt` text on images, and `alt=""` on decorative ones
  - aria-labels on icon-only links and buttons
  - touch targets of at least 24×24 px (aim for 44 px on mobile)
  - `prefers-reduced-motion` respected
  - content visible without scroll-triggered reveal animations
- **Performance**:
  - `next/image` everywhere, with width/height, lazy loading below the fold, and `priority` only on the hero image
  - no render-blocking third-party CSS
  - no carousel on the hero (use one static hero)
  - Lighthouse mobile targets: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO 100
- **Security**: set these headers in `next.config.ts`:
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains`
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - a minimal `Permissions-Policy`
  - a Content-Security-Policy that allows only self, Cloudflare Turnstile, Vercel Blob and Google Analytics (only if enabled)

  Cookies must be `Secure`, `HttpOnly` and `SameSite=Lax`. Keep dependencies current with no known high-severity `npm audit` findings. Do not expose secrets to the client bundle.
- **Analytics**: if `NEXT_PUBLIC_GA_ID` is set, load GA4 only after the visitor accepts a small consent banner. Track `generate_lead` (enquiry submitted), `job_apply`, `click_whatsapp` and `click_call` events.

---

## 9. Quality bar

- **Responsive**: check every public page at 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px. No horizontal scroll, no overlapping elements.
- **Tests**:
  - Vitest unit tests for Zod schemas, rate limiting and slug generation
  - Playwright end-to-end tests for: submitting an enquiry (Turnstile in test mode with Cloudflare's published test keys), applying for a job with a CV, admin login and changing an enquiry status, a client login that downloads its own document, and a client that is denied another client's document (403)
- Run `@axe-core/playwright` on every public page in the end-to-end suite and fail on serious or critical violations.
- **Code organisation**: `src/app` routes; `src/components` (ui, layout, forms); `src/db`; `src/lib` (auth, email, blob, rate-limit, validation); `src/content`. No dead code and no commented-out template blocks.

---

## 10. Phases

1. **Setup**: install the stack, Tailwind theme tokens, fonts, base layout, header, footer, mobile bar, security headers, redirects, `.env.example`.
2. **Content pages**: home, about, services and service detail pages, contact, privacy, terms, 404, with content copied from the live site and the `site.ts` TODOs; SEO metadata, sitemap, robots, JSON-LD.
3. **Database and auth**: Drizzle schema, migrations, seed script, Better Auth with roles, login, forgot and reset password.
4. **Forms**: enquiry and job application with Turnstile, honeypot, rate limit, Blob upload and email.
5. **Careers and blog**: public pages.
6. **Admin panel**: all sections.
7. **Client portal**: documents and the secure download route.
8. **Tests and polish**: unit, end-to-end and accessibility tests, Lighthouse checks, responsive checks.
9. **Docs**: a README with local setup, every environment variable, how to provision Neon, Blob and Resend from the Vercel dashboard, how to run migrations and seed on Vercel, how to point the blueandwhite.co.in DNS from Hostinger to Vercel (apex A record and www CNAME, with www redirecting to the apex), and a list of the `site.ts` TODOs the business must fill in.

When you finish, print a summary that lists:
- what was built
- any acceptance criterion you could not meet, and why
- every remaining TODO
