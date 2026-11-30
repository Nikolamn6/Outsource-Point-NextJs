# Outsource Point - Corporate Website PRD

## Project Overview
Corporate website for Bulgarian call center outsourcing company "Outsource Point"

## Original Problem Statement
Create a corporate website structure and content for a Bulgarian outsourcing company specializing in call center services.

## Architecture
- **Frontend**: React with React Router for multi-page navigation
- **Styling**: Tailwind CSS with custom components
- **Components**: Shadcn/UI components from /app/frontend/src/components/ui/

## User Personas
1. **B2B Decision Makers** - Looking for call center outsourcing solutions
2. **HR Professionals** - Searching for staffing and career opportunities
3. **Potential Employees** - Job seekers looking for call center positions

## Core Requirements (Static)
- Bulgarian language (bg-BG)
- Professional B2B tone
- Responsive design with mobile menu
- Brand colors from logo (Blue #2E4A91, Green #2ED573)
- No backend integrations (presentation-only)

## Implemented Features (February 2025)

### Multi-Page Structure
- `/` - Home (Начало)
- `/za-nas` - About (За нас)
- `/ekip` - Team (Екип)
- `/uslugi` - Services (Услуги)
- `/ceni` - Pricing (Цени)
- `/blog` - Blog listing (Блог)
- `/blog/:slug` - Blog post detail
- `/kontakti` - Contact (Контакти)
- `/zapazi-chas` - Appointment (Запази час)
- NOTE: `/karierni` (Careers) page file kept in repo but REMOVED from nav/footer/routes (June 2026) per user request.

### Components Created
- `Navigation.jsx` - Sticky navigation with mobile menu
- `Footer.jsx` - Site footer with links and contact info
- `ContactStrip.jsx` - Contact CTA before footer
- `Layout.jsx` - Shared layout wrapper

### Key Features
- Sticky navigation with transparent/solid state on scroll
- Hero section with background image
- Team member cards with real photos
- Service descriptions (Call Center, Chat Channels, Sales Teams)
- Pricing cards for chat channel management
- Career opportunities section
- Contact form with Google Maps embed
- Appointment booking form
- Go-to-top button
- Mobile responsive design

## Data Files
- `/app/frontend/src/data/siteData.js` - Centralized site data

## What's Been Implemented
- [x] Multi-page routing with React Router
- [x] Shared layout components
- [x] All 8 pages with unique content
- [x] Contact strip before footer on each page
- [x] Mobile responsive navigation
- [x] Team photos integrated
- [x] Social media links (Facebook, LinkedIn)

## Implemented Features (June 2026)
- Optimization/SEO round (June 2026 #3): Converted hero + services images to WebP (1.75MB→76KB, 1.93MB→71KB); deleted PNGs; updated HERO_BG, PAGE_HEADER_BG, ServicesPage img. Added `/public/sitemap.xml` (all pages + 6 blog posts) and `/public/robots.txt` — base domain assumed https://outsource-point.com (from contact email; confirm/change if different). Homepage hero title container widened to max-w-4xl (fewer lines, description constrained to max-w-2xl). Team page redesigned for 3 members: owner "Християн Гешков" is a large featured gradient card, other two members in a 2-col grid below (no layout gap).
- Content update (June 2026 #2): Homepage hero — new title "Аутсорсинг Кол-център специализиран в обслужването на крайни клиенти" + new description about outbound/inbound line servicing. Services page — replaced the Кол-Център section image with client-provided `/services-call-center.png`. Team — restored "Християн Гешков" (Собственик & Управител) with his photo/description → team is now 3 members (Християн, Десислава, Цветелина).
- Content/design update round (June 2026): New hero background image `/hero.png` (call-center) applied to homepage hero (HERO_BG) and all sub-page headers (PageHeader PAGE_HEADER_BG). Team: replaced "Невена Тодорова" with "Десислава Петкова" (same description), removed "Нели Мицева" & "Християн Гешков" → 2 members now (Десислава uses nevena.webp photo TEMPORARILY — needs her real photo). Services: added 2px #2E4A91 border to Входяща/Изходяща boxes (matches Pricing featured card). Footer: added "Web Design & Development: NedkovDigital" credit (royal blue #4169E1 on hover, opens https://nedkov-digital.com in new tab).
- Local dev fix: converted Layout.jsx require() to ES imports; added DISABLE_VISUAL_EDITS env flag in craco.config.js so the site builds/runs on external machines (Emergent visual-edits babel plugin crashes off-platform).
- Added Blog section: `/blog` listing + `/blog/:slug` detail with 6 SEO-friendly Bulgarian articles about company services (data in `/app/frontend/src/data/blogData.js`). Includes related posts, responsive cards, JSON-LD BlogPosting schema.
- Added per-page SEO + Open Graph meta tags via React 19 native document metadata hoisting (`/app/frontend/src/components/Seo.jsx`): unique title, description, og:*, twitter:*, canonical for every route. Organization JSON-LD on home, BlogPosting JSON-LD on posts.
- Removed static `<meta name="description">` from public/index.html to avoid duplicate description tags.
- Tested via testing_agent (iteration_1.json): all functional + SEO uniqueness checks pass.

## Prioritized Backlog

### P0 - Critical
- None currently

### P1 - High Priority
- [DONE] SEO meta tags + Open Graph for each page (June 2026)
- [DONE] Functional contact + appointment forms via EmailJS (June 2026) — both forms send a real email through a single EmailJS template (`template_plv5m7d`, service `service_7yji6pl`). Verified: EmailJS API returns 200 OK. Keys live in frontend/.env as REACT_APP_EMAILJS_*. Code: `/app/frontend/src/lib/emailjsClient.js`. Loading state + error toast (sonner) added.
- Analytics integration (Google Analytics)
- Prerendering (react-snap) + sitemap.xml + robots.txt for SEO/social-preview (discussed with user — pending)

### P2 - Medium Priority
- Blog/News section
- Multi-language support (English)
- Cookie consent banner
- Performance optimization

## Next Tasks
1. Add meta tags for better SEO
2. Implement real form submission (backend integration)
3. Add loading states and error handling
4. Consider adding a blog section for content marketing

## Update — Legal pages & GTM (June 2026)
- Added /politika-za-poveritelnost, /biskvitki, /obshti-usloviya (content in src/data/legalData.js, COMPANY_INFO with real company data), generic LegalPage component with TOC.
- GTM loader (src/lib/gtm.js + GtmTracker) — loads only if REACT_APP_GTM_ID set; dataLayer events: page_view (every route), generate_lead {form_name: contact|appointment}.
- Mandatory consent checkbox (ConsentCheckbox) in contact & appointment forms.
- Footer: company name/EIK/VAT/seat + legal links. Branded 404 (catch-all route). Sitemap updated.
- Contact map embed fixed to point to ул. Антим I 1, Враца.
- Tested: iteration_3.json 100% frontend.

### Backlog
- P0 (Phase 2): prerendering (react-snap) for OG tags; "Настройки на бисквитките" footer link once CMP chosen.
- P2 (Phase 3): brand favicon, speed/accessibility audit.

## Update — Team (June 2026)
- Team = Християн Гешков, Десислава Петкова (Зам. Супервайзър, real photo desislava.webp), Нели Георгиева Мицева (Супервайзър, new photo neli.webp). Цветелина removed; nevena.webp/tsvetelina.webp deleted.

## Update — SEO prerender for social sharing (June 2026)
- Single source of SEO truth: src/data/seoData.js (SITE_URL=https://outsource-point.com, PAGE_SEO per route, buildSeo(), getBlogPostSeo(), Organization/WebSite/BlogPosting/BreadcrumbList JSON-LD). Seo.jsx now just renders buildSeo(props); pages use <Seo path="/x" />.
- `yarn build` = craco build && node scripts/seo-prerender.mjs → build/<route>.html (+ blog/<slug>.html, 404.html, sitemap.xml) with static title/description/OG/Twitter/canonical/JSON-LD/noscript. Static tags carry data-seo and are removed in src/index.js before React renders.
- public/og-image.jpg (1200x630 branded). public/sitemap.xml removed (generated at build).
- public/.htaccess: HTTPS + non-www 301, strip .html & trailing slash, extensionless → .html, real 404 status via 404.html, gzip, caching. Verified with local Apache 2.4.
- Open question for user: Emergent PostHog snippet in public/index.html runs in production without consent (GDPR).

## Update — Privacy & LinkedIn (June 2026)
- Removed Emergent PostHog analytics snippet from public/index.html (no tracking without consent).
- CONTACT_INFO.linkedin = https://www.linkedin.com/company/outsource-point-ltd/ — used in footer, contact page, mobile menu (open in new tab) and Organization JSON-LD sameAs.
