# PK Creative (pkcreative.in)

Studio website + admin panel built with Next.js 15 (App Router), Tailwind and Firebase (Firestore/Auth).

## How the public site is put together

- **Public pages are server-rendered.** They read Firestore on the server and refresh every 5 minutes. Firebase is only sent to the browser under `/pk-admin`, so keep `@/firebase` imports out of `src/components/public`.
- **Colour.** White, black and the brand purple, with soft greys for grounds. Sections use `tone-mist`, `tone-ink` or `tone-violet` from `globals.css`; each re-points the theme variables, so buttons and text inside adapt by themselves.
- **Motion.** The home hero, the text that lights up and the scrolling screens are CSS scroll-driven animations; browsers without support show the finished layout. `motion.tsx` fades in `.reveal` elements. All of it respects reduced motion and the animation switch in the admin panel.
- **Adding a website.** Add it in the admin panel. For the browser and phone previews, also save captures to `public/work/full/<host>.webp` (960px wide) and `public/work/phone/<host>.webp` (520px wide) and add a line in `src/lib/sites.ts`.
- **Design projects** get their own page at `/work/<title>`. Entries with the same title are shown as one project.
- **Devices and cut-outs.** `frames.tsx` draws the laptop and phone; cut-outs in `public/desk` are listed in `cutout.tsx`. A hero image or video saved in the admin panel replaces the laptop.

## Local development

```bash
npm install --legacy-peer-deps
# create .env.local with the Firebase, SMTP and base URL variables
npm run dev                   # http://localhost:9002
```

## Deploying to Vercel (pkcreative.in)

1. Import the repo in Vercel (framework: Next.js is auto-detected, `vercel.json` sets the install command).
2. Add every variable from `.env.example` under **Project → Settings → Environment Variables** (Production + Preview).
   `NEXT_PUBLIC_BASE_URL` must be `https://www.pkcreative.in`.
3. **Domains**: add `www.pkcreative.in` (primary) and `pkcreative.in` (redirects to www). The site declares the www address as canonical; to switch, change the primary domain in Vercel and `SITE_URL` in `src/lib/seo.ts` together. Do not add a second redirect in code, it can cause a loop.
4. Deploy. Public pages are statically generated and refresh from Firestore every 5 minutes (ISR), so admin edits go live without a redeploy.

### Contact form email

Set these in Vercel (Production and Preview), then redeploy:
`SMTP_HOST`, `SMTP_PORT` (587 or 465), `SMTP_USER`, `SMTP_PASS`, and optionally `SMTP_SENDER` and `ADMIN_EMAIL`.
Without them, messages are still saved but Vercel cannot read the admin panel's SMTP settings, so no email is sent.

### Firestore rules (not deployed by Vercel)

1. Firebase console → Authentication → Users: copy the User UID of each admin (including the `CRON_ADMIN_EMAIL` account, if used).
2. Firestore → create collection `pkcreative_admins`, one document per admin, with the UID as the document ID.
3. Only then publish `firestore.rules`.
4. Authentication → Settings → User actions: turn off "Enable create (sign-up)".

### Instagram scheduler (optional)
`/api/cron/instagram` checks for due posts. It requires `Authorization: Bearer $CRON_SECRET`.
Vercel Cron on the Hobby plan only supports daily schedules; on Pro add to `vercel.json`:

```json
"crons": [{ "path": "/api/cron/instagram", "schedule": "*/15 * * * *" }]
```

## SEO checklist after first deploy

1. Admin → **SEO & Analytics**: click *Apply Professional SEO*, fill business phone/address, paste the Google Search Console verification code, add the GA4 ID, save.
2. In [Google Search Console](https://search.google.com/search-console) add the `https://pkcreative.in` property and submit `https://pkcreative.in/sitemap.xml`; use *URL Inspection → Request indexing* on the home page and each service page.
3. Add the same property in [Bing Webmaster Tools](https://www.bing.com/webmasters).
4. Create / claim a Google Business Profile for the Ahmedabad address and link it from the SEO page's "Other profile links".
5. Validate structured data with the [Rich Results Test](https://search.google.com/test/rich-results).

## What is built in

- Per-page metadata, canonical URLs, Open Graph/Twitter cards and a generated brand share image (`/opengraph-image`).
- JSON-LD: LocalBusiness/ProfessionalService, WebSite, WebPage, Service, FAQPage, BreadcrumbList.
- `sitemap.xml`, `robots.txt`, web app manifest, security headers, long-term caching for static assets, apex → `www` redirect (set in Vercel).
- Dedicated service landing pages (Ahmedabad, Rajasthan, UI/UX, Branding, Graphic Design, Social Media, SEO) with internal linking.
- Cloudinary delivery optimisation (`f_auto,q_auto`), AVIF/WebP via `next/image`.
- Admin: dashboard with live stats and SEO health score, SEO editor with SERP preview and checklist, grouped navigation with unread badge.
