# SEO Playbook — PRO TECH SOLUTIONS (`https://protechsystems.lk`)

## 1. Keyword Map (Page → Primary & Secondary Keywords)

| URL | Primary Keyword | Secondary Keywords | Search Intent |
| :--- | :--- | :--- | :--- |
| `/` | print shop Kataragama | printing and IT services Sri Lanka, online printing Sri Lanka | Brand + Commercial |
| `/services/` | printing prices Sri Lanka | LKR print rates, book binding & IT services Sri Lanka | Commercial |
| `/services/book-printing-binding/` | book printing Sri Lanka | thesis printing and binding Sri Lanka, hardcover thesis binding, softcover book printing | Transactional |
| `/services/school-name-stickers/` | waterproof school name stickers Sri Lanka | custom name labels for kids Sri Lanka, waterproof vinyl school stickers | Transactional |
| `/services/photo-framing-canvas/` | photo framing Kataragama | custom photo frames Sri Lanka, stretched cotton canvas prints Sri Lanka | Local + Transactional |
| `/services/custom-mugs-gifts/` | custom mugs printing Sri Lanka | sublimation mug printing Sri Lanka, magic heat mug printing | Transactional |
| `/services/commercial-printing-design/` | business card printing Sri Lanka | 300gsm laminated cards, flyer printing Sri Lanka, Sinhala Tamil typesetting | Commercial |
| `/services/it-support/` | IT support Kataragama | computer repair Kataragama, printer repair Sri Lanka, SSD upgrade Kataragama | Local Service |
| `/locations/kataragama/` | printing shop in Kataragama | photocopy & binding Kataragama, computer repair Kataragama | Local |
| `/locations/tissamaharama/` | printing services Tissamaharama | Yala hotel menu printing, photo framing Tissamaharama | Local |
| `/locations/wellawaya/` | printing & book binding Wellawaya | tuition book printing Wellawaya, school stickers Wellawaya | Local |
| `/locations/monaragala/` | book printing Monaragala | thesis binding Monaragala, corporate certificates Monaragala | Local |
| `/locations/hambantota/` | commercial printing Hambantota | branded mugs Hambantota, business cards Hambantota | Local |
| `/locations/ratnapura/` | waterproof stickers Ratnapura | online book printing Ratnapura, custom frames Embilipitiya | Local |
| `/locations/colombo-islandwide/` | online printing delivery Sri Lanka | thesis binding delivery Colombo, custom print courier Sri Lanka | National |
| `/tools/print-cost-estimator/` | book printing cost calculator Sri Lanka | thesis printing price LKR estimator | Utility / Link Magnet |
| `/tools/sticker-pack-calculator/` | school sticker calculator | how many school name stickers needed | Utility |
| `/tools/photo-frame-size-helper/` | photo print resolution checker | pixels needed for 12x18 frame | Utility |
| `/guides/*` (12 articles) | Informational long-tail printing & IT queries | Bleed/CMYK, GSM, Sinhala fonts, 3-2-1 backup, brick-wall Wi-Fi | Informational + AdSense |

---

## 2. Google Search Console & Bing Webmaster Setup Checklist

1. **Google Search Console (`search.google.com/search-console`):**
   - Verify the Domain property `protechsystems.lk` (DNS TXT record is already present on Cloudflare; optionally also set `SITE.googleSiteVerification` in `src/config/site.config.ts`).
   - Open **Sitemaps** → submit `https://protechsystems.lk/sitemap-index.xml`.
   - Use **URL Inspection** to request immediate re-indexing of `/` so Google drops any stale `/cgi-sys/defaultwebpage.cgi` cache.
   - Check **Enhancements / Rich Results** weekly for `LocalBusiness`, `FAQPage`, `BreadcrumbList`, and `Article` validation.
2. **Bing Webmaster Tools (`bing.com/webmasters`):**
   - Import your verified property directly from Google Search Console (1 click).
   - Submit `https://protechsystems.lk/sitemap-index.xml`.
   - Confirm IndexNow key verification (`https://protechsystems.lk/a7f3c9d14e2b8056f41a9c3e7b2d8041.txt`) — CI automatically notifies IndexNow after every deploy.

---

## 3. Google Business Profile (Kataragama Local Pack Domination)

1. Claim/verify **PRO TECH SOLUTIONS** at `No. 8, Pussadewa Road, Kataragama, Sri Lanka`.
2. **Primary Category:** `Print shop` (or `Commercial printer`).
3. **Secondary Categories:** `Bookbinder`, `Picture frame shop`, `Computer repair service`, `Custom label printer`.
4. **NAP Consistency:** Ensure Name, Address (`No. 8, Pussadewa Road, Kataragama`), Phone, and Website (`https://protechsystems.lk/`) match `src/config/site.config.ts` identically.
5. **Upload 10+ Real Photos:** Exterior storefront sign, printed hardcover theses, waterproof sticker sheets, framed portraits, sublimation mug press, and IT repair bench.
6. **Review Habit:** After every completed local order, send customers your short Google Review link via WhatsApp (real reviews are the #1 local map ranking signal in Kataragama & Tissamaharama).

---

## 4. Ethical Sri Lankan Citation & Backlink Plan

- **Local Directories:** List consistent NAP + `https://protechsystems.lk/` on Sri Lanka Yellow Pages (`rainbowpages.lk`), `yalu.lk`, `businessmap.lk`, `lankabusinessdirectory.com`, and official Facebook/Instagram pages.
- **Linkable Assets (Already Built):** Share `/tools/print-cost-estimator/` and `/guides/thesis-book-printing-sri-lanka/` inside Sri Lankan university student groups (Moratuwa, Ruhuna, Sabaragamuwa, Uva Wellassa, OUSL) when students ask about thesis margin rules or binding costs.
- **Parent & School Groups:** Share `/tools/sticker-pack-calculator/` and `/guides/waterproof-school-name-stickers-guide/` right before Term 1 (December/January).
- **Zero Spam:** Never buy backlinks, never submit to link farms, never duplicate content across domains.
