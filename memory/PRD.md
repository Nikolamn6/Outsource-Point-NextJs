# Outsource Point — Next.js (App Router) static site

## What this is
Corporate presentation website for **Outsource Point** (Аутсорс Пойнт Груп), a Bulgarian
call-center / chat-channel outsourcing company. Migrated from a Create React App
(craco) + react-router + Tailwind project into a **production-ready Next.js App Router**
project in **JavaScript (no TypeScript)**, configured for **static HTML export**.

- Language: Bulgarian (`<html lang="bg">`)
- Domain: https://outsource-point.com
- 100% static frontend, **no backend, no API routes**.

## Tech / architecture
- Next.js 15 App Router, JavaScript (.js/.jsx), Tailwind CSS 3, shadcn/ui, lucide-react.
- `next.config.js`: `output:'export'`, `trailingSlash:true`, `images.unoptimized:true`.
- `yarn build` → static site in `out/` (one folder + index.html per route).
- Supervisor runs `yarn dev` at /app for the preview.
- Alias `@/*` → project root.
- Fonts: Montserrat via `next/font/google` (latin + cyrillic) in `app/layout.js`.

## Server/Client split
- All `app/**/page.js` and `app/layout.js` are **Server Components** (export `metadata`).
- Client components (`'use client'`): `components/layout/Navigation.jsx`,
  `components/ScrollToTopButton.jsx`, `components/HeroScrollIndicator.jsx`,
  `components/GtmTracker.jsx`, `components/ConsentCheckbox.jsx`, `components/Providers.jsx`,
  `components/forms/ContactForm.jsx`, `components/forms/AppointmentForm.jsx`.

## Routes (12 indexable + appointment + 404)
/, /za-nas, /ekip, /kol-tsentar-uslugi, /upravlenie-na-chat-kanali, /ceni, /blog,
/blog/[slug] (6 posts), /kontakti, /zapazi-chas (noindex), /politika-za-poveritelnost,
/biskvitki, /obshti-usloviya, 404.
- No /uslugi/ page: "Услуги" in the nav is a dropdown (button) with the two service pages.
  Dropdown links are always in the HTML (crawlable). Old /uslugi/ → 301 to
  /kol-tsentar-uslugi/ via public/.htaccess.
- `node scripts/seo-report.mjs` (after build) prints title/description/content lengths per page.
- Service pages layout: centered text + image on top → service cards / supported channels below →
  IndustriesSection (data/industriesData.js, unique list per page) → CertificationsStrip →
  RelatedServices (other service + 2 blog posts) → ServicesCta. Service JSON-LD includes `audience`.
- Service pages order: main → IndustriesSection (#industrii) → FaqSection (#vaprosi, <details>, FAQPage
  JSON-LD from data/faqData.js) → CertificationsStrip → RelatedServices → ServicesCta.
- Pricing page HIDDEN: data/siteConfig.js SHOW_PRICING_PAGE=false; page kept in app/_ceni (private folder).
  Restore: flag → true, rename app/_ceni → app/ceni, rebuild (nav, footer, CTA buttons, sitemap follow the flag).
- Home: HomeIndustries band after "Нашите услуги" (chips → /service/#industrii).
- Blog posts: BlogRelatedServices aside at the end (data/servicePages.js maps post → services).
- /glasovi-ai-saobshteniya/ = "Coming Soon" page, 3rd item in the Услуги dropdown (badge "Coming Soon").
  PAGE_META entry has `noindex: true` → robots noindex + excluded from sitemap. On launch: remove
  `noindex`, update title/description. (NAV_ITEMS children support an optional `badge` label.)

## SEO
- Unique `metadata` per page (title 50–60, description 140–160), canonical (trailing slash),
  OpenGraph + Twitter. Helper: `data/seoData.js` → `buildMetadata()`.
- `app/sitemap.js` + `app/robots.js` (both `export const dynamic = 'force-static'`).
- JSON-LD: Organization + WebSite (layout), ProfessionalService (home + services),
  BreadcrumbList (sub-pages), BlogPosting (blog posts).
- Exactly one `<h1>` per page; semantic header/nav/main/section/article/footer.

## Email (EmailJS) — keys NOT yet set
- Logic isolated in `lib/emailjs.js` (easily swappable). Uses `process.env.NEXT_PUBLIC_*`.
- Required env (put in `.env.local` before `yarn build`): see `.env.example`
  - NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
  - NEXT_PUBLIC_EMAILJS_SERVICE_ID
  - NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
  - NEXT_PUBLIC_GTM_ID (optional)
- **Forms are wired but will not send real emails until these keys are added.**

## Status
- `yarn build` passes with zero errors; `out/` generated with correct title/description/h1
  in raw HTML per route. Visual parity with original confirmed.

## Mobile / speed / upload-readiness round (Dec 2026)
- Font: Montserrat self-hosted via next/font/local (`app/fonts/montserrat-latin-cyrillic.woff2`, 47 KB, Latin+Cyrillic, Bulgarian forms, wght 100–900, OFL.txt). Fixes the intermittent fallback/Arial + build failures caused by next/font/google downloads. No Google Fonts requests.
- Header images: `.bg-hero` (globals.css) → `hero-mobile.webp` (centre crop, 32 KB) < 768px, `hero.webp` ≥ 768px; `components/HeroPreload.jsx` preloads the right one with fetchpriority=high (home hero + PageHeader only).
- Responsive images: `lib/images.js` unsplashSrcSet (400/800/1200); `services-call-center-800.webp`; team `*-480.webp` via `imageSrcSet` in siteData.
- JS: mobile menu split into `components/layout/MobileMenu.jsx` (next/dynamic, prefetched after load / on pointerdown); sonner Toaster only on form pages (`components/FormToaster.jsx`); Google map lazy via `components/LazyMap.jsx` (IntersectionObserver). Shared First Load JS 134 → 122 kB.
- Mobile layout: no horizontal scroll at 320–768px on all 19 routes (big CTA buttons `max-[374px]:text-base max-[374px]:px-5`; PageHeader auto title size for words ≥ 14 letters; headings wrap < 360px).
- `.htaccess`: Brotli/Gzip, `/_next/static/` immutable 1 year, HTML/xml/txt no-cache, images 1 month, security headers.
- Lighthouse mobile (static build): Performance 97 on home/services/chat/blog/contacts, CLS 0, TBT 30–50 ms, Best Practices 100, SEO 100, Accessibility 96 (only colour contrast: brand green #2ED573 small labels on white + some slate-400 meta text — left unchanged, design decision pending with user).
- Tried and reverted: `experimental.inlineCss` (HTML 2.5× bigger, no clear gain).
- Upload: build needs `.env.local` with NEXT_PUBLIC_EMAILJS_PUBLIC_KEY / SERVICE_ID / TEMPLATE_ID (and optional NEXT_PUBLIC_GTM_ID) BEFORE `yarn build`; upload the whole `out/` folder incl. `.htaccess`.

## EmailJS live (Dec 2026)
- Keys NEXT_PUBLIC_EMAILJS_PUBLIC_KEY / SERVICE_ID / TEMPLATE_ID saved via platform secrets card → platform writes them to `/app/frontend/.env` (legacy template location). `/app/.env.local` is a symlink → `frontend/.env`, so Next.js loads them in dev and `yarn build` (do not delete the symlink or the frontend/ folder; never copy key values into code).
- Verified: both forms → EmailJS `200 OK` (one real test email each, marked "ТЕСТ"); keys embedded in `out/`.
- AppointmentForm scrolls the thank-you message into view after submit (mobile UX).
- `.gitignore`: `!.env.example` so the names-only template is in the repo; `.env.local` stays ignored.

## Launch prep (Dec 2026)
- `/ceni/` → 302 (temporary) to `/kontakti/` in `public/.htaccess` while pricing is hidden; restore steps in `data/siteConfig.js` now include deleting that RewriteRule.
- `.htaccess` verified on a real Apache 2.4.71 (temporary, removed afterwards): https/www/`/uslugi/`/`/ceni/` redirects, folder-without-slash → direct https 301, custom 404 with 404 status, no directory listing, cache headers, security headers, Brotli (falls back to Gzip; hosts with server-level gzip keep gzip).
- User decisions: brand green #2ED573 stays (no contrast change); cookie banner = external service, LATER; no analytics now; no floating buttons; AI page untouched; legal texts (Google Maps mention) handled by their lawyer — do not edit legal pages.
