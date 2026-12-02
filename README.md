# PRO TECH SOLUTIONS — Official Website (`https://protechsystems.lk`)

Static, zero-JS-by-default **Astro 5 + TypeScript + Plain CSS** website for **PRO TECH SOLUTIONS** (No. 8, Pussadewa Road, Kataragama, Sri Lanka), engineered for local & national Sri Lankan SEO, WhatsApp/quote conversions, policy-compliant Google AdSense monetization on guides/tools, and 95–100 Lighthouse mobile performance on **GitHub Pages**.

---

## Quick Start (Local Development)

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # Astro static build + Sharp OG PNGs + PWA icons + Pagefind + SHA-256 CSP
npm run build:no-ads # Build with ADS=off (used for Lighthouse CI)
npm run preview      # Preview production dist/ locally
```

### Quality & Validation Commands

```bash
npm run validate:schema # Verify every JSON-LD structured data block in dist/
npm run validate:html   # Run html-validate across all generated HTML pages
npm run indexnow        # Notify IndexNow search engines from dist/sitemap-0.xml
```

---

## Editing Prices, Content & Configuration

1. **Change Prices, Phone/WhatsApp, Hours, AdSense or GA4:** Edit the single centralized file `src/config/site.config.ts`.
   - Update `SERVICES` starting prices and `SITE` contact/AdSense/GA4 placeholders once — every card, table, WhatsApp link, and JSON-LD `Offer` updates automatically.
2. **Add a New Guide Article:** Create a new `.md` file in `src/content/guides/` matching the frontmatter schema in `src/content.config.ts`. It automatically appears on `/guides/`, `/rss.xml`, `sitemap-index.xml`, Pagefind search, and receives an auto-generated `1200×630` OG PNG image.
3. **Add a New Service Area / Location Page:** Create a unique `.md` file in `src/content/locations/` with real local context, delivery times, and local FAQs.
4. **Update Service Landing Pages:** Edit `src/content/services/*.md`.
5. **Update Sinhala / Tamil Pages:** Edit `src/pages/si/*.astro` and `src/pages/ta/*.astro` (search for `TODO` comments for native speaker review).

---

## Ad-Free Zones Policy (Protect Conversions & AdSense Compliance)

To keep conversions high and remain strictly within Google AdSense program policies:

- **Ads Allowed ONLY On:** Long-form Guides (`/guides/*`) and Free Interactive Tools (`/tools/*`) when `SITE.adsense.client` is populated and `ADS` is not `off`.
- **Strictly Ad-Free Zones:**
  - Homepage (`/`, `/si/`, `/ta/`)
  - Service Hub & Service Landing Pages (`/services/*`)
  - Location Pages (`/locations/*`)
  - Contact & Quote Form (`/contact/`, `/contact/thank-you/`)
  - About, FAQ, Gallery, Reviews, Search, Offline, 404
  - All Legal Pages (`/privacy-policy/`, `/terms/`, `/refund-policy/`, `/cookie-policy/`, `/ad-disclosure/`)
- **Placement Safeguards:** Fixed-height zero-CLS containers (`min-height`) clearly labeled *"Advertisement"*, lazy-loaded after `window.load` + interaction / IntersectionObserver, Consent Mode v2 default `denied` until accepted, never placed adjacent to navigation, forms, or CTA buttons.

---

## GitHub Pages Deployment (GitHub Actions)

1. Push this repository to `https://github.com/prabhathgwp/protechsystems-lk` (`main` branch).
2. Open **Repository → Settings → Pages**:
   - **Build and deployment → Source:** select **GitHub Actions** (replaces legacy branch deploy).
   - **Custom domain:** `protechsystems.lk` (also persisted in `public/CNAME`).
   - Enable **Enforce HTTPS**.
3. On every push to `main`, `.github/workflows/deploy.yml` builds the site, runs Pagefind + SHA-256 CSP injection, deploys to GitHub Pages, and submits updated URLs via IndexNow.

### DNS Records (Cloudflare or Registrar)

| Type | Name | Target / Content | Proxy Status |
| :--- | :--- | :--- | :--- |
| `A` | `@` (`protechsystems.lk`) | `185.199.108.153` | DNS only *(during SSL setup)* |
| `A` | `@` (`protechsystems.lk`) | `185.199.109.153` | DNS only |
| `A` | `@` (`protechsystems.lk`) | `185.199.110.153` | DNS only |
| `A` | `@` (`protechsystems.lk`) | `185.199.111.153` | DNS only |
| `CNAME` | `www` | `prabhathgwp.github.io` | DNS only |

---

## GitHub Pages Security Limits & Optional Cloudflare (Free) Hardening

Because GitHub Pages is static-only with no server middleware, **GitHub Pages cannot set custom HTTP response headers**:
- No custom `Cache-Control` (fixed at 10 minutes — mitigated here via fingerprinted `_astro/` assets + PWA stale-while-revalidate Service Worker).
- No HTTP `Strict-Transport-Security` (HSTS), `X-Frame-Options`, `Cross-Origin-Opener-Policy` (COOP), or CSP `frame-ancestors` directive (note: `frame-ancestors` is ignored inside `<meta http-equiv="Content-Security-Policy">`).

### Optional Free Cloudflare Layer (Once GitHub HTTPS Is Active)
If you later proxy `@` and `www` through Cloudflare (orange cloud) to gain full HTTP security headers and long edge caching:
1. **SSL/TLS → Overview:** Set encryption mode to **Full (strict)** *(never Flexible — Flexible causes redirect loops with GitHub Enforce HTTPS!)*.
2. **SSL/TLS → Edge Certificates:** Enable **Always Use HTTPS** and **HTTP Strict Transport Security (HSTS)** (start with `max-age=86400`, then raise to `31536000`).
3. **Rules → Transform Rules → Modify Response Header:** Add:
   - `X-Frame-Options: DENY`
   - `X-Content-Type-Options: nosniff`
   - `Cross-Origin-Opener-Policy: same-origin-allow-popups` *(allow-popups preserves WhatsApp & AdSense clicks)*
   - `Referrer-Policy: strict-origin-when-cross-origin`
4. **Caching → Cache Rules:** Cache `/_astro/*`, `/icons/*`, `/og/*` for `1 year` (`Edge TTL + Browser TTL`).

---

## Project Documentation

- [SEO Playbook & Keyword Map](docs/SEO-PLAYBOOK.md)
- [Google AdSense Approval Checklist](docs/ADSENSE-CHECKLIST.md)
- [90-Day Content Calendar](docs/CONTENT-CALENDAR.md)
