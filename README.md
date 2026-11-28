# Blue & White HR Management Services

A Next.js 15 public-site foundation for the Blue & White rebuild, intended for deployment on Vercel.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The current public routes work without service credentials. See `.env.example` for settings reserved for later phases. The site defaults to the live domain for canonical URLs.

Before committing changes, run `npm run lint`, `npm run build`, and `npx tsc --noEmit`. The production audit is `npm audit --omit=dev --audit-level=high`.

## Current scope

The home, about, services, contact and branded 404 pages are implemented. The service directory retains all eight legacy anchor IDs. Contact currently uses phone, email and WhatsApp. The privacy and terms pages are drafts and excluded from indexing.

Before production launch, implement and test the enquiry flow, review the policy and terms with the business, confirm the facts in `src/content/site.ts`, and verify links and sender details. The database, careers, blog, admin, portal, and private files are scheduled for later phases.
