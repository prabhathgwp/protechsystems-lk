---
title: "Sinhala & Tamil Typesetting Tips for Print: Unicode Fonts & PDF Embedding"
seoTitle: "Sinhala & Tamil Typesetting Tips for Print | PRO TECH"
description: "Fix broken Sinhala kombuva/pilla and Tamil ligatures in print files. Learn Unicode vs FM legacy fonts, Adobe World-Ready Composer & clean PDF font embedding."
category: "Pre-Press"
publishedDate: "2026-12-01"
updatedDate: "2026-12-02"
readTime: "8 min read"
primaryKeyword: "Sinhala Tamil typesetting for print"
relatedServiceSlug: "commercial-printing-design"
relatedGuideSlugs:
  - "print-ready-pdf-guide"
  - "thesis-book-printing-sri-lanka"
  - "waterproof-school-name-stickers-guide"
featured: false
faqs:
  - question: "Why do Sinhala letters break apart when I open my design in Photoshop or Illustrator?"
    answer: "Adobe Photoshop, Illustrator, and InDesign default to the Latin text composer, which does not reorder complex Indic vowel signs (kombuva, ispilla, rakaranshaya). Switching Paragraph settings to the Middle Eastern / South Asian World-Ready Composer fixes Unicode Sinhala and Tamil shaping immediately."
  - question: "Should I use Unicode Sinhala (Iskoola Pota / Noto Sans Sinhala) or legacy FM/DL fonts for books?"
    answer: "Unicode Sinhala (Noto Sans Sinhala, Abhaya Libre, Iskoola Pota) is superior for books, theses, and searchable PDFs because text stays portable, spell-checkable, and clean across modern devices. Legacy FM/DL fonts remain popular for decorative poster headlines, provided you convert headline text to outlines/curves before sending to print."
  - question: "How do I verify that Sinhala and Tamil fonts are safely embedded in my PDF?"
    answer: "Open your exported PDF in Adobe Acrobat Reader, press Ctrl+D (Document Properties), click the Fonts tab, and check that every Sinhala and Tamil font shows '(Embedded Subset)' next to its name."
---

Anyone who has prepared a Sinhala book, Tamil invitation, trilingual hotel menu, or Sri Lankan government notice has experienced the frustration of opening a finished file on another PC only to see vowel signs (*kombuva*, *ispilla*, *papilla*, *al-lakuna*) detached from consonants or replaced by meaningless English symbols like `fld<U`.

Broken Indic script rendering is completely avoidable once you understand the difference between **Unicode OpenType shaping** and **legacy ASCII-mapped fonts**, and follow the right export steps in Word, Canva, Adobe apps, and CorelDRAW.

## 1. Unicode Fonts vs. Legacy FM / DL / Bamini Fonts

In Sri Lanka, two completely separate font ecosystems coexist side by side:

| Dimension | Modern Unicode Fonts (Recommended) | Legacy ASCII-Mapped Fonts (FM, DL, Kandy, Bamini) |
| --- | --- | --- |
| **Examples** | *Noto Sans Sinhala, Abhaya Libre, Iskoola Pota, Noto Sans Tamil, Nirmala UI* | *FMAbhaya, FM-Malithi, DL-Paras, Bamini, Kalaham* |
| **How Characters Store** | Standard international Unicode code points | Disguised as English keyboard characters (`a, s, d, f`) |
| **Searchable & Copyable?** | **Yes** — works identically on Windows, macOS, Android, web & PDF | No — pasting into another app turns text into Latin gibberish |
| **Best Print Use Cases** | **Books, theses, reports, tuition notes, school stickers, brochures** | Stylized decorative Sinhala/Tamil poster headlines & vintage titles |
| **Main Gotcha** | Requires Indic/World-Ready text shaping enabled in Adobe apps | Print shop *must* have exact font installed unless converted to curves |

## 2. Fixing Broken Sinhala & Tamil Ligatures in Adobe Apps

By default, Adobe Illustrator, InDesign, and Photoshop ship configured for European Latin scripts. If you paste Unicode Sinhala (e.g., from Helakuru or Windows Sinhala IME) and see disconnected vowel marks:

- **Adobe Illustrator:** Go to *Edit → Preferences → Type* → tick **Show Indic Options**, then open the **Paragraph** panel menu (top-right icon) and select **Middle Eastern & South Asian Single-Line Composer**.
- **Adobe Photoshop:** Open *Edit → Preferences → Type* → choose **World-Ready Layout** (click OK and restart Photoshop).
- **Adobe InDesign:** Select your text styles → open **Paragraph** panel menu → pick **Adobe World-Ready Paragraph Composer**.

Once World-Ready shaping is enabled, OpenType fonts like **Abhaya Libre** (free, open-source, classic Sri Lankan book serif), **Noto Sans Sinhala**, and **Noto Sans Tamil** render *rakaranshaya*, *yansaya*, *repaya*, and Tamil conjuncts cleanly with zero manual character hacking.

## 3. Clean Sinhala & Tamil Export from Microsoft Word

Most Sri Lankan theses, tuition workbooks, and official notices are authored in Microsoft Word. Prevent broken letters in three clicks:

1. Use consistent Unicode fonts (**Iskoola Pota**, **Abhaya Libre**, **Noto Sans Sinhala**, **Latha**, or **Noto Sans Tamil**) rather than mixing five random downloaded fonts in one document.
2. Open *File → Options → Save* and tick **Embed fonts in the file** (leave *"Do not embed common system fonts"* **unchecked** if using custom fonts).
3. Export via *File → Save As → PDF → Options* and check **ISO 19005-1 compliant (PDF/A)** so Word embeds font glyphs cleanly into the PDF rather than referencing local Windows font paths.

## 4. Typography & Line-Height Rules for Trilingual Sri Lankan Print

Sinhala and Tamil characters carry tall ascenders (*ispilla*, *kombuva* arcs) and deep descenders (*papilla*, *rakaranshaya*) that extend much higher and lower than standard English letters.

- **Give Generous Line Leading:** While English 11 pt body text looks fine at 1.15–1.25 line spacing, Sinhala and Tamil body text needs **1.35× to 1.5× line height** so upper vowel marks on Line 2 never collide with lower descenders on Line 1.
- **Balance Visual Point Size Across Languages:** On trilingual menus, signage, or hotel welcome cards, Sinhala and Tamil fonts often look slightly smaller optically than English capitals at the same numeric point size. Pairing **10 pt English** with **10.5–11 pt Sinhala/Tamil** creates crisp, balanced visual harmony.
- **Avoid Ultra-Thin Hairline Strokes on Reversed Dark Backgrounds:** Delicate light-weight Sinhala strokes set in white text over dark CMYK backgrounds can fill in slightly on uncoated paper. Choose **Medium or Regular weight** (like *Noto Sans Sinhala Medium* or *Abhaya Libre Medium*) for dark backgrounds and small business-card lines.

## 5. When to Convert Text to Curves / Outlines

If you are sending a poster, flyer, invitation, or business card designed in CorelDRAW or Illustrator using decorative Sinhala/Tamil fonts:

1. Save your editable master file (`flyer-master.ai` / `.cdr`).
2. Save a separate press copy (`flyer-PRINT.pdf`) where display headlines are **converted to outlines/curves** (*Type → Create Outlines* in Illustrator, `Ctrl+Q` in CorelDRAW).
3. Visually zoom to 200% inside Adobe Acrobat Reader and read every single Sinhala/Tamil word from start to finish before sending — especially conjunct consonants and numbers.

## Need Trilingual Pre-Press Help?

At **PRO TECH SOLUTIONS**, we typeset and proof English, Sinhala, and Tamil books, menus, certificates, and school name stickers daily. Send your draft through our [Commercial Printing & Design service page](/services/commercial-printing-design/) and we will verify every glyph before your order hits the press.
