# SmartGodown SEO & Website Distribution Rules

These rules apply whenever creating, updating, or auditing pages, metadata, structured data, or Windows installer links for **smartgodown.in** (`C:\Users\KAUSHAL\Downloads\StockSense_Ai-main (2)\StockSense_Ai-main`).

## 1. Canonical Host & Routing
- **Single Canonical Host:** Always use `https://smartgodown.in` (**non-www**, **HTTPS only**) for `<link rel="canonical">`, `public/sitemap.xml`, `public/robots.txt`, OpenGraph `og:url` / `og:image`, and JSON-LD IDs/URLs. Never output `http://` or `www.smartgodown.in`.
- **301 Redirects:** Keep `www.smartgodown.in/*` → `https://smartgodown.in/:path*` (`301`), `trailingSlash: false`, and `cleanUrls: true` in `vercel.json`.
- **Internal Links & 404 Handling:** Use root-relative links (e.g., `/guide`, `/calculator`, `/features`) or canonical `https://smartgodown.in/...` paths. Unknown `*` routes must render `NotFound` with `<meta name="robots" content="noindex, nofollow" />` and pre-render `404.html` — never return Homepage content for 404 URLs.

## 2. Pre-Rendered HTML, Unique Titles & JSON-LD
- **Static Pre-Rendering Mandatory:** Every public route MUST be registered in `src/data/seoMeta.ts`, listed in `public/sitemap.xml` (with `<lastmod>`), and pre-rendered via `npm run build` (`vite build` + SSR + `scripts/prerender.mjs` generating `<route>.html` + `<route>/index.html`).
- **Unique Raw Metadata:** Every route must output its own unique `<title>`, unique `<meta name="description">`, and self-referencing `<link rel="canonical">` inside the pre-rendered raw HTML before client JavaScript executes. Never add a new route without a unique title in `seoMeta.ts`.
- **JSON-LD (`@graph`):** Output valid `<script id="smartgodown-jsonld" type="application/ld+json">` in raw HTML on every indexable route containing `Organization` (`Thinkstacktechnologies`), `WebSite`, `SoftwareApplication` (`Windows 10, Windows 11 64-bit`), and `BreadcrumbList`.
- **FAQPage Parity:** Add `FAQPage` JSON-LD **strictly** when matching visible FAQ Q&As are rendered on that exact page (sourced from `src/data/seoMeta.ts` / `NICHE_PAGES`).

## 3. Installer Download URLs & Accuracy Guardrails
- **Clean Stable `.exe` URL Only:** Never add query parameters (`?v=...`) to `.exe` download URLs. Always link to `/downloads/SmartGodown-1.0.0-x64.exe` (and `https://smartgodown.in/downloads/SmartGodown-1.0.0-x64.exe` in JSON-LD) so Chrome Safe Browsing builds reputation on one URL, relying on `Cache-Control: public, max-age=0, must-revalidate` in `vercel.json`.
- **Verified Checksum Sync:** Whenever `SmartGodown-1.0.0-x64.exe` is rebuilt and copied from `release/`, compute and update `installerSize`, `installerSha256`, and `virusTotalUrl` in `src/config/site.ts`.
- **No Fabricated Claims or Reviews:** **Never** add `aggregateRating` schema, fake reviews, invented customer counts, or unverified GSTIN numbers (`Thinkstacktechnologies` GST Status: `Unregistered`).
- **Pricing Consistency:** Keep tier names and INR prices identical across copy and JSON-LD `offers`: `Standard Retail` (`₹2,999`), `Distributor Pro` (`₹4,999`), and `3-Year Pro Shield` (`₹11,999`).
