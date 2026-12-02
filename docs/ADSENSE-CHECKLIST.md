# Google AdSense Approval Readiness Checklist — `protechsystems.lk`

Use this checklist before clicking **"Request Review"** inside Google AdSense so you pass approval on the first attempt without triggering *"Low value content"* or policy rejections.

---

## Phase 1: Technical & Site Foundation (Already Built in This Repo)

- [x] **Custom domain live on HTTPS** (`https://protechsystems.lk/`, `Enforce HTTPS` enabled, zero `/cgi-sys/defaultwebpage.cgi` redirect).
- [x] **12 original, long-form guides** (`1,000+` words each, written from real print & IT expertise, with tables, checklists, FAQs, and `Article` schema).
- [x] **4 useful interactive tools** (`/tools/`) that generate repeat organic visits.
- [x] **Complete trust & policy pages** linked from every page footer:
  - `/about/` (real Kataragama address & studio mission)
  - `/contact/` (quote builder, WhatsApp, email, map)
  - `/privacy-policy/` (explicitly discloses cookies, Google AdSense, DoubleClick ad cookies, GA4, Google Ads Settings & `aboutads.info` opt-out)
  - `/terms/`, `/refund-policy/`, `/cookie-policy/`, `/ad-disclosure/`
- [x] **Clean mobile-first navigation**, zero broken links, zero iframes on initial load, zero hidden text, zero prohibited content.
- [x] **Policy-safe Ad Placement Architecture**:
  - Ads disabled on Homepage, Services, Locations, Contact, Legal, Search, Thank-You, and 404.
  - Zero-CLS reserved containers (`min-height`), clearly labeled *"Advertisement"*.
  - Google Consent Mode v2 default `denied` until accepted + footer *"Manage cookie preferences"*.

---

## Phase 2: Manual Pre-Application Steps (Before Applying)

- [ ] **Fill real contact details** in `src/config/site.config.ts` (real phone/WhatsApp number, confirmed shop hours, social links).
- [ ] **Replace gallery placeholders** on `/gallery/` with 4–6 real photos of your printed books, frames, mugs, and school stickers (helps human reviewers confirm a genuine business).
- [ ] **Submit sitemap & verify indexing** in Google Search Console (`https://protechsystems.lk/sitemap-index.xml`). Wait until at least **20+ URLs** (including all 12 guides) appear as *Indexed* via `site:protechsystems.lk` on Google.
- [ ] **Allow natural initial traffic & age:** Ideally wait **2–4 weeks** after launching on the new Astro site while publishing 2–4 extra guides (see `docs/CONTENT-CALENDAR.md`) so Google Search Console shows real organic impressions and clicks.

---

## Phase 3: Step-by-Step AdSense Application & Verification

1. Sign in at `https://www.google.com/adsense` and click **Sites → Add site** → enter `protechsystems.lk`.
2. Google will issue your Publisher ID (`ca-pub-XXXXXXXXXXXXXXXX`).
3. **Update two files in this repository:**
   - `public/ads.txt`: replace `pub-XXXXXXXXXXXXXXXX` with your real publisher ID (`google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0`).
   - `src/config/site.config.ts`: set `SITE.adsense.client = 'ca-pub-1234567890123456'`.
4. Commit and push to `main`. Wait ~2 minutes for GitHub Actions to deploy.
5. Verify `https://protechsystems.lk/ads.txt` loads cleanly in your browser, then click **Verify** and **Request review** in AdSense.
6. **After Approval:**
   - Create 4 responsive Display Ad units in AdSense (*Article Top*, *Article Mid*, *Article End*, *Desktop Sidebar*).
   - Paste their numeric slot IDs into `SITE.adsense.slots` inside `src/config/site.config.ts`.
   - Keep **Auto Ads** turned **OFF** (or exclude `/`, `/services/*`, `/locations/*`, `/contact/*`, `/privacy-policy/*`, `/terms/*`, `/refund-policy/*`) so ads never appear on conversion pages or next to buttons/forms.
7. Run `npm run build` and verify in browser DevTools that zero CSP errors occur on `/guides/print-ready-pdf-guide/`.
