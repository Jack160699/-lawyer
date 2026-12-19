# Advocate Vinod Nirmal: Durg legal guidance site

Live: https://durglawyer.in (old vercel.app addresses redirect here; Vercel project `advocate-vinod-nirmal`, auto-deploys on every push to `main`).

This is a Next.js 16 (App Router), React 19 and Tailwind CSS 4 site. All pages are pre-rendered at build time. The only server code is the callback API. Hindi is the default language: every page is at `/…` in Hindi and at `/en/…` in English, with matching `hreflang` tags (x-default points to Hindi). Old `/hi/…` links redirect to the root.

## Before going live: what you must fill in

1. **`lib/site.ts`** holds the advocate's details:
   - `phone`, `whatsapp`, `phoneDisplay` are set to +91 88173 38008.
   - `photo` (optional): put a square portrait in `public/` (for example `public/vinod-nirmal.jpg`) and set `photo: '/vinod-nirmal.jpg'`. It replaces the emblem on the homepage nameplate.
   - `enrolment`, `qualifications`, `email` are optional. They only appear on the site once you fill them in.
   - `chamber.line1`: the exact chamber or seat number.
   - `hours`: the real chamber timings.
2. **`.env`** (copy `.env.example`):
   - `NEXT_PUBLIC_SITE_URL`: the official domain, `https://durglawyer.in` (set in Vercel). Used for canonical tags, hreflang, the sitemap and JSON-LD.
   - `NEXT_PUBLIC_GA_ID`: Google Analytics 4 measurement ID, currently `G-4EWWLPHSB7` (property "durglawyer.in (Advocate Vinod Nirmal)" in the "Google Ads Account" GA account). GA4 loads only when this is set. Events sent: `click_to_call`, `whatsapp_click`, `generate_lead` (callback form).
   - `GOOGLE_SITE_VERIFICATION`: the content value of Search Console's HTML-tag verification (optional if Search Console is verified through Google Analytics).
   - `BING_SITE_VERIFICATION`: Bing Webmaster Tools `msvalidate.01` value (optional; Bing can also import from Search Console).
   - Callback delivery: set `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`, or `CALLBACK_WEBHOOK_URL`, or both. If neither is set, the form sends the visitor to WhatsApp with their name and number already filled in.
3. **Legal review.** The advocate must read every situation page before it is indexed. Pages marked `draft: true` in `data/situations/meta.ts` are already set to `noindex` and are left out of the sitemap. They still load, so you can review them in place.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

To deploy on Vercel, import the repo and add the env vars. No other configuration is needed.

## Structure

```
app/(hi)/…            Hindi routes, default (root layout: <html lang="hi-IN">)
app/(en)/en/…         English routes        (root layout: <html lang="en-IN">)
app/api/callback      2-field form handler: validation, honeypot, rate limit, Telegram/webhook
app/sitemap.ts        en + hi URLs with hreflang alternates (published pages only)
app/robots.ts         allows search engines and AI answer engines; blocks /api
app/llms.txt          plain-text site summary for AI engines
app/og.png            1200×630 share image
components/pages/*    page templates shared by both languages
data/situations/      situationsData: meta.ts (light index) + content/<slug>.ts (full bilingual content)
lib/site.ts           advocate details (single source of truth)
lib/seo.ts            metadata builder and JSON-LD (Attorney/LegalService, FAQPage, BreadcrumbList, Article)
```

## Adding a situation page (scales to hundreds)

1. Add a row to `data/situations/meta.ts`. Fill in: slug, category, urgency, the WhatsApp topic (Hinglish), the card label and the search phrasing in both languages.
2. Copy any file in `data/situations/content/`, rename it to `<slug>.ts`, and write the `en` and `hi` content.
3. Import it in `data/situations/index.ts`.

The route, both language versions, sitemap entry, hreflang tags, schema, homepage card, footer link and WhatsApp topic are all generated from these three steps. The build fails if a meta row has no content file.

Each situation page renders, in this order: the direct 2-line answer (`#short-answer`, which is also the `speakable` target), next-24-hours steps, the inline callback form, the new law vs old law table, the documents list, the Durg court process timeline, FAQs (`<details>` elements with FAQPage JSON-LD), and related pages.

## Compliance notes (BCI Rule 36)

- On the first visit, a disclaimer modal appears and must be accepted. It is rendered only in the browser, so crawlers still see the full content.
- The footer on every page carries the same disclaimer and points to free legal aid (DLSA Durg / 15100).
- The site makes no claims of success, no "best lawyer" or "expert" wording, carries no testimonials and promises no outcomes. Rule 36 permits the name, address, contact, enrolment number, qualifications and areas of practice, and those are what the site shows.
- Keep it this way when adding pages. Do not add client reviews, case-win counts or ads that point to this site.

## Analytics

Every Call and WhatsApp button has a `data-cta` attribute (`call-bar`, `wa-answer`, `wa-rail`, and so on). Use these to track clicks in Vercel Analytics or GA4 without changing any markup.


## IndexNow (Bing, Yandex and other engines)

Key file: `public/20fe9801e25ad0582bace915f3a8710e.txt`. After publishing or changing pages, open
`https://durglawyer.in/api/indexnow?token=<INDEXNOW_PING_TOKEN>` once to send every sitemap URL to IndexNow.
`INDEXNOW_PING_TOKEN` is a Vercel production environment variable.

## Credentials and profiles

Fill `enrolment`, `qualifications`, `photo` (file in `public/`) and `profiles` (verified profile URLs) in
`lib/site.ts`. They appear on the About page and in the Attorney/Person structured data only once filled.

## Articles

Keyword-targeted bilingual articles live in `data/articles/content/` (one file per article, registered in
`data/articles/index.ts`). They render at `/articles/<slug>` and `/en/articles/<slug>`, with Article, FAQ and
Breadcrumb structured data, and are added to the sitemap and llms.txt automatically. After adding articles,
deploy and open the IndexNow URL once.
