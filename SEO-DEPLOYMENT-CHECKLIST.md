# SEO Deployment Checklist — Alhayat Art & Decor

## 1. Hosting & Domain Configuration (Render / DNS)
- [ ] Point custom domain `www.alhayatarts.in` and apex `alhayatarts.in` to your static host.
- [ ] Enable **HTTPS (SSL)** automatically via hosting provider.
- [ ] Configure **permanent 301 redirect** from `http://` and non-www (`https://alhayatarts.in/*`) to `https://www.alhayatarts.in/*`.
- [ ] Ensure static host serves `out/` with clean URL resolution (`/about` -> `out/about.html`, `/404` -> `out/404.html`).
- [ ] Enable **Brotli / Gzip** compression and long-lived cache headers for `/_next/static/*`, `/images/*`, `/images2/*`, and `/Site images/*`.
- [ ] Optional environment variable: set `NEXT_PUBLIC_SITE_URL=https://www.alhayatarts.in` in Render build settings.

## 2. Google Search Console Submission
1. Visit [Google Search Console](https://search.google.com/search-console).
2. Add Property -> `https://www.alhayatarts.in/` (URL prefix or Domain property).
3. Verify ownership using `https://www.alhayatarts.in/googlec75b5d4edc38ce3d.html` (already in `public/`).
4. Go to **Sitemaps** -> submit `https://www.alhayatarts.in/sitemap.xml`.
5. Use **URL Inspection** to request indexing for `/`, `/services`, `/designs`, `/site-work`, and `/contact`.

## 3. Bing Webmaster Tools Submission
1. Visit [Bing Webmaster Tools](https://www.bing.com/webmasters).
2. Import directly from Google Search Console or add `https://www.alhayatarts.in/`.
3. Submit `https://www.alhayatarts.in/sitemap.xml`.

## 4. Google Business Profile (Local SEO) Checklist
- **Business Name:** `Alhayat Art & Decor` (exact match to website)
- **Primary Category:** `Interior Designer` / `Painter` / `Dry Wall Contractor` (POP & False Ceiling)
- **Address:** `Vadala Sewri Gadi Adda, Haji Bander Road, Mumbai, Maharashtra 400015`
- **Service Areas:** Wadala, Sewri, Dadar, Matunga, Sion, Parel, Lower Parel, Worli, Byculla, Kurla, Chembur, Bandra, Mumbai
- **Phone:** `+91 98199 16526`
- **Website:** `https://www.alhayatarts.in/`
- **Hours:** Mon–Sat, 9:00 AM – 8:00 PM
- **Photos & Updates:** Upload real site photos from `/Site images` and request genuine reviews from past clients (including Dilshad, Mantulal, Munna).
