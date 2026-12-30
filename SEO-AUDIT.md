# SEO Audit Baseline — Alhayat Art & Decor

**Project:** `Alhayat_arts_decor` (Next.js 15, React 19, Tailwind CSS 4, `output: "export"`)  
**Confirmed Production Domain:** `https://www.alhayatarts.in/`  
**Audit Date:** 2026-12-29

---

## Baseline Issues Identified

### Critical
1. **Unverified / Incorrect Production Domain in Metadata, Canonical, Sitemap & Robots**
   - `app/layout.js`, `app/page.js`, all subpages, `public/robots.txt`, and `app/sitemap.xml/route.js` referenced `https://alhayat-arts-decor.onrender.com` instead of the confirmed production domain `https://www.alhayatarts.in/`.
   - **Impact:** Canonical URLs, Open Graph tags, `sitemap.xml`, `robots.txt`, and JSON-LD `@id` entities pointed to the wrong domain.

### High
2. **Missing `<h1>` Heading on 7 Dedicated Subpages**
   - Only `Hero.jsx` (on `/`) rendered an `<h1>`. Subpages (`/about`, `/services`, `/designs`, `/site-work`, `/projects`, `/testimonials`, `/contact`) rendered `<h2>` as their top heading.
   - **Impact:** Weak primary topic signal on dedicated service/portfolio/contact pages.
3. **No Centralized SEO Configuration or Connected Schema Entity Graph**
   - Metadata and schema were hardcoded inline in `app/layout.js` without stable `@id` linking between `Organization`, `WebSite`, `Person` (Nasru Siddique), `HomeAndConstructionBusiness`, `HousePainter`, `OfferCatalog`, `Service`, `WebPage`, `BreadcrumbList`, `ImageGallery`/`ImageObject`, and `VideoObject`.
4. **Missing `viewport` Export & Explicit `googleBot` Rich Preview Directives**
   - `app/layout.js` lacked an explicit `viewport` export and `max-image-preview: large` / `max-snippet: -1` directives.

### Medium
5. **Missing `public/llms.txt` for Generative / AI Search Engines**
   - No machine-readable `llms.txt` summary existed for AI search/retrieval systems.
6. **AI Search Crawler Directives in `public/robots.txt`**
   - `robots.txt` did not explicitly allow AI search crawlers (`OAI-SearchBot`, `PerplexityBot`, `ChatGPT-User`, `Claude-SearchBot`).
7. **Below-the-Fold Image Loading & LCP Priority Attributes**
   - `Hero.jsx` slide 0 lacked `fetchPriority="high"` and `decoding="async"`.
   - `About.jsx`, `Services.jsx`, `DesignGallery.jsx`, and `Projects.jsx` lacked `loading="lazy"` and `decoding="async"`.

### Low
8. **Missing Custom `app/not-found.js` Page**
   - Static export relied on the default Next.js 404 page without branded navigation or `noindex` metadata.
9. **Parent Directory Stray `package-lock.json`**
   - `c:\clientworkshop\Danish\Alhayat\package-lock.json` triggers a Next.js workspace root warning during `npm run build` (non-blocking, outside the `Alhayat_arts_decor` repo root).

---

## Baseline Verification Notes
- Existing visual UI, Tailwind theme, typography, animations, forms, and WhatsApp links were already clean and functional.
- All business NAP details (Name, Wadala/Sewri Mumbai address, `+91 98199 16526`, `siddiquinasru215@gmail.com`, working hours, social links) were verified in `data/business.js`.
