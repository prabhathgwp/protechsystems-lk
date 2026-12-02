---
title: "How to Prepare Print-Ready PDFs: Bleed, Margins, 300 DPI & CMYK Explained"
seoTitle: "Print-Ready PDF Guide: Bleed, 300 DPI & CMYK | PRO TECH"
description: "Complete step-by-step pre-press guide to preparing print-ready PDFs. Set 3mm bleed, safe margins, 300 DPI images, CMYK color profiles, and embedded fonts."
category: "Pre-Press"
publishedDate: "2026-12-01"
updatedDate: "2026-12-02"
readTime: "8 min read"
primaryKeyword: "how to prepare print-ready PDF"
relatedServiceSlug: "commercial-printing-design"
relatedGuideSlugs:
  - "rgb-vs-cmyk-why-prints-look-different"
  - "paper-gsm-guide-flyers-cards-books"
  - "sinhala-tamil-typesetting-tips-for-print"
featured: true
faqs:
  - question: "Why should I export to PDF instead of sending a Microsoft Word or Canva link?"
    answer: "Word documents and cloud design links reflow text, substitute missing fonts (especially Sinhala or decorative typefaces), and alter pagination when opened on a different computer. A properly exported print-ready PDF locks fonts, dimensions, and images permanently."
  - question: "How much bleed do Sri Lankan commercial print shops require?"
    answer: "Standard commercial sheet-fed digital and offset printing requires 3 mm of bleed on all four edges (top, bottom, left, right). Large-format posters and banners generally use 3–5 mm bleed."
  - question: "Can I use PNG or JPG images inside a print PDF?"
    answer: "Yes, provided the embedded raster image has an effective resolution of 300 PPI/DPI at its printed physical size. Keep logos, QR codes, and text as vector artwork rather than flattened screenshots."
---

A design that looks spotless on a bright smartphone or laptop monitor can still fail miserably on a commercial printing press. Every week at our studio in Kataragama, we rescue customer files that would otherwise come off the guillotine with uneven white slivers along the borders, sliced phone numbers, fuzzy pixelated logos, or garbled Sinhala characters.

The difference between an amateur printout and a crisp commercial product is rarely the design talent — it is **pre-press preparation**. Follow this practical guide before exporting your next flyer, business card, menu, brochure, or book PDF, and your file will print cleanly the first time.

## 1. Why Print-Ready PDF Is the Universal Press Standard

When you send an editable `.docx`, `.pptx`, `.psd`, or `.ai` working file to a printer, the press workstation has to reconstruct your document from scratch using whatever fonts and software versions are installed locally. Even a tiny font metric difference between Windows 10 and Windows 11 can push one paragraph onto the next page and ruin a 120-page book's Table of Contents.

Exporting to **PDF/X-1a** or **High Quality Print PDF** solves this by packaging three critical elements into one immutable container:

- **Exact trim and bleed boxes** measured in millimeters.
- **Embedded font subsets** (or outlined vector paths) so every glyph prints identically on any RIP (Raster Image Processor).
- **Full-resolution raster images** stored without aggressive web downsampling.

## 2. Configure Exact Final Trim Size Before Designing

Never lay out an A5 flyer on an A4 page expecting the print operator to scale it down at the press. Proportional scaling changes font point sizes unexpectedly (turning readable 9 pt footnotes into squint-worthy 6.3 pt specks), distorts thin 0.25 pt hairline rules so they vanish in print, and throws off border thickness.

Configure your exact finished trim dimensions in millimeters at minute zero:

| Print Product | Finished Trim Size (mm) | Required Bleed (All Sides) | Document Canvas With Bleed | Minimum Safe Margin |
| --- | --- | --- | --- | --- |
| **Standard Business Card** | 90 × 55 mm (or 85 × 55 mm) | 3 mm | 96 × 61 mm | 5 mm inside trim |
| **DL Rack Card / Voucher** | 99 × 210 mm | 3 mm | 105 × 216 mm | 7 mm inside trim |
| **A5 Flyer / Paperback** | 148 × 210 mm | 3 mm | 154 × 216 mm | 8–10 mm inside trim |
| **A4 Brochure / Catalog** | 210 × 297 mm | 3 mm | 216 × 303 mm | 12–15 mm (25–38 mm on spine) |
| **A3 Wall Poster** | 297 × 420 mm | 3–5 mm | 303 × 426 mm | 15 mm inside trim |

## 3. Master the Three Zones: Bleed, Trim, and Safe Area

Commercial guillotines slice stacks of 100 to 500 sheets in a single blade stroke. Paper fibers shift microscopically under clamp pressure, giving every real-world cutter a natural tolerance of roughly **0.5 mm to 1.0 mm**. Designers protect against that tolerance using three nested zones:

1. **Bleed Zone (3 mm outside the finished edge):** Any background color, full-width banner image, or decorative strip intended to touch the paper edge must extend 3 mm past the trim line. When the guillotine cuts slightly wide, it still slices through ink rather than exposing an ugly white paper margin.
2. **Trim Line (the finished size):** Where the blade cuts the final piece. Never place thin framing borders 1–2 mm parallel to the trim line — even a 0.5 mm cut variance makes narrow outer borders visibly lopsided.
3. **Safe Zone (5 mm to 15 mm inside the trim line):** Keep every piece of text, logo, QR code, social handle, and page number inside the safe margin.

> **Canva Export Settings for Sri Lankan Print Shops:** Click *Share → Download → File type: PDF Print*. Tick **Crop marks and bleed**, select **Flatten PDF** only if you used complex translucent layers, and pick **CMYK (best for professional printing)** if your account includes Canva Pro. Never download a compressed JPG or PNG for text-heavy business cards or flyers.

## 4. Image Resolution: Understanding True 300 DPI

Resolution is the most misunderstood topic in print. A 600 × 600 pixel logo looks razor-sharp inside a 2-inch box on a phone screen, because screens operate around 72–150 PPI viewed with backlit glow. Commercial presses lay microscopic ink dots onto paper fibers and require **300 DPI (dots per inch)** at 100% final physical size.

How to check whether a photo is large enough before dropping it into a layout:

- **Formula:** `Maximum Crisp Print Inches = Pixel Dimension ÷ 300`.
- An A4 full-page photo (8.27 × 11.69 inches) needs roughly **2480 × 3508 pixels**.
- Simply opening a blurry 500 px image in Photoshop and typing "300 DPI" with *Resample* checked does **not** create real detail — it just invents soft interpolated pixels. Always start from the original camera file or vector source.

### Keep Logos, Icons, and QR Codes as Vectors

Whenever possible, place company logos and QR codes as **SVG, EPS, AI, or native PDF vectors**. Vector curves mathematically describe shapes instead of pixel grids, guaranteeing razor-sharp edges at any size — whether printed 12 mm tall on a business card or 900 mm tall on a shop display.

## 5. Color Mode, Pure Black Text, and Rich Black Backgrounds

Monitors emit **RGB (Red, Green, Blue)** light; printing presses mix **CMYK (Cyan, Magenta, Yellow, Black)** pigments. Designing in RGB invites unpleasant surprises, especially with electric neon greens, royal blues, and glowing magentas that fall outside physical CMYK gamut.

Two black-ink rules instantly elevate professional typography:

- **Small Body Text (6 pt – 14 pt) = 100% K (`C:0 M:0 Y:0 K:100`):** Never color small text with "RGB Black" (`#000000` converted to four-color ink like `C:75 M:68 Y:67 K:90`). Four separate ink plates printing tiny 9 pt letters can misregister by a fraction of a millimeter, leaving fuzzy colored halos around letters and soaking thin paper.
- **Large Solid Black Areas (Covers & Dark Headers) = Rich Black (`C:40 M:30 Y:30 K:100`):** Plain 100% K ink printed across a full A4 book cover looks dark charcoal grey rather than deep black. Backing it with a balanced 40/30/30 CMY undercoat produces deep, velvety jet black without oversaturating paper (total ink coverage stays safely at 200%, well under the 300% drying limit).

## 6. Fonts, Sinhala/Tamil Scripts, and Outlining

Missing fonts are the number-one delay on multi-page print jobs. Follow these platform-specific steps:

- **Microsoft Word:** Open *File → Options → Save* and tick **Embed fonts in the file**. When exporting via *Save As → PDF*, click *Options* and enable **PDF/A compliant** (which forces full font embedding).
- **Adobe InDesign / Illustrator:** Export using the **PDF/X-1a:2001** or **High Quality Print** preset. Check *File → Properties → Fonts* inside Adobe Acrobat Reader afterward — every listed font must say **(Embedded Subset)**.
- **CorelDRAW / Specialty Sinhala Fonts:** Save your editable master file first, then save a separate `-PRINT` copy with display fonts converted to curves/outlines so legacy non-Unicode Sinhala fonts never turn into garbled Latin letters.

## 7. Multi-Page Documents: Export Single Pages, Not Printer Spreads

If you are printing a 40-page booklet or a 180-page book, always export **single sequential pages** (Page 1, Page 2, Page 3 ... Page 40). Do not manually arrange pages side-by-side in "reader spreads" (Pages 2–3 combined on one wide sheet) or try to guess booklet imposition order yourself. Commercial press imposition software automatically pairs pages, compensates for paper creep on saddle-stitched booklets, and inserts spine allowances accurately from single-page PDFs.

## Final 10-Point Pre-Press Verification Checklist

Before uploading or emailing your file to PRO TECH SOLUTIONS, run through our [interactive PDF Print-Readiness Checklist](/tools/pdf-print-readiness-checklist/) or check these ten items:

1. Exact trim size verified in millimeters (A4, A5, 90×55 mm card, etc.).
2. 3 mm bleed extends cleanly past trim edges on all full-bleed graphics.
3. All text, phone numbers, and QR codes sit at least 5–10 mm inside the safe margin.
4. Color mode converted to CMYK; body text set to 100% K only.
5. Every photograph verified at 300 DPI at actual print dimensions (no WhatsApp-compressed copies).
6. Logos and QR codes placed as crisp vectors with high contrast (dark QR on light background).
7. Every font confirmed embedded or converted to outlines in Adobe Acrobat Reader.
8. Multi-page books exported as sequential single pages with mirrored binding gutters.
9. Thin hairlines thickened to at least `0.25 pt` (or `0.5 pt` for reversed white lines on dark ink).
10. Full spelling, LKR prices, phone digits, and dates proofread at 100% zoom.

Need a second pair of eyes before spending money on a bulk print run? Send your file to our [Commercial Printing & Design studio](/services/commercial-printing-design/) — we run a complimentary human pre-press inspection on every order.
