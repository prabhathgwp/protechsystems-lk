/**
 * PRO TECH SOLUTIONS — Centralized Site Configuration
 * Edit prices, phone/WhatsApp, AdSense, analytics, and verification codes in this single file.
 */

export interface ServiceItem {
  slug: string;
  code: string;
  name: string;
  shortName: string;
  tagline: string;
  startingPriceLkr: number;
  priceUnitLabel: string;
  turnaround: string;
  iconColor: 'blue' | 'amber' | 'teal' | 'slate';
  highlights: string[];
  relatedGuides: string[];
  whatsappPrefill: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
  category: 'Ordering & Files' | 'Printing & Quality' | 'Delivery & Payment' | 'IT Services';
}

export const SITE = {
  brandName: 'PRO TECH SOLUTIONS',
  shortBrand: 'PRO TECH',
  tagline: 'Precision Printing, Custom Creations & Reliable IT Solutions',
  domain: 'protechsystems.lk',
  siteUrl: 'https://protechsystems.lk',
  githubRepo: 'prabhathgwp/protechsystems-lk', // TODO: Confirm if changed
  defaultLocale: 'en',
  defaultTheme: 'dark' as 'dark' | 'light',

  // Business Contact Details (TODO: Replace phone, WhatsApp, and social placeholders with real values)
  email: 'info@protechsystems.lk',
  phoneDisplay: '+94\u00A07X\u00A0XXX\u00A0XXXX', // TODO: Replace with real business phone number
  phoneHref: '+94700000000', // TODO: Replace with E.164 phone number (no spaces)
  whatsappNumber: '94700000000', // TODO: Replace with WhatsApp digits only (e.g. 94771234567)

  address: {
    streetAddress: 'No. 8, Pussadewa Road',
    addressLocality: 'Kataragama',
    addressRegion: 'Uva Province',
    postalCode: '91400',
    addressCountry: 'LK',
    full: 'No. 8, Pussadewa Road, Kataragama, Sri Lanka',
  },

  // TODO: Confirm exact pin coordinates in Google Maps for No. 8, Pussadewa Road, Kataragama
  geo: {
    latitude: 6.4135,
    longitude: 81.3324,
  },

  // TODO: Confirm exact shop opening hours
  openingHours: [
    { label: 'Monday – Friday', hours: '8:30 AM – 7:00 PM (IST)', schema: 'Mo-Fr 08:30-19:00' },
    { label: 'Saturday', hours: '9:00 AM – 5:30 PM (IST)', schema: 'Sa 09:00-17:30' },
    { label: 'Sunday & Poya Days', hours: 'Closed (Online inquiries answered next business day)', schema: '' },
  ],

  // TODO: Add real social profile URLs (empty strings are omitted from sameAs schema)
  social: {
    facebook: '',
    instagram: '',
    googleBusinessProfile: '',
    linkedin: '',
  },

  // Forms (TODO: Replace with Web3Forms / Formspree endpoint URL; mailto + WhatsApp work automatically)
  formEndpoint: '', // e.g. "https://api.web3forms.com/submit" or "https://formspree.io/f/xxxxxxxx"
  web3FormsAccessKey: '', // Optional if using Web3Forms

  // Verification & SEO
  // TODO: Add meta verification token from Google Search Console if needed alongside DNS TXT
  googleSiteVerification: '',
  indexNowKey: 'a7f3c9d14e2b8056f41a9c3e7b2d8041',

  // Google AdSense (Config-driven: set to "" or build with ADS=off to emit zero ad code)
  // TODO: Replace with your real AdSense Publisher ID and Ad Slot IDs after approval
  adsense: {
    client: '', // Example: "ca-pub-1234567890123456"
    slots: {
      articleTop: '',
      articleMid: '',
      articleEnd: '',
      articleSidebar: '',
    },
  },

  // Analytics (loaded ONLY after consent for GA4, or privacy-first Cloudflare Web Analytics)
  analytics: {
    ga4MeasurementId: '', // TODO: e.g. "G-XXXXXXXXXX"
    cloudflareBeaconToken: '', // TODO: Optional Cloudflare Web Analytics token
  },

  priceRange: 'LKR 950 – LKR 50,000+',
  currency: 'LKR',
  turnaround: {
    standard: '24–48 business hours',
    hardcoverAndFraming: '2–4 business days',
    islandwideCourier: '1–3 working days after dispatch',
  },
} as const;

export function isAdsEnabled(): boolean {
  if (typeof process !== 'undefined' && process.env?.ADS === 'off') {
    return false;
  }
  return Boolean(SITE.adsense.client && SITE.adsense.client.startsWith('ca-pub-'));
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatLkr(amount: number): string {
  return `LKR ${amount.toLocaleString('en-LK')}`;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'book-printing-binding',
    code: 'BK',
    name: 'Book Printing & Binding',
    shortName: 'Book Printing',
    tagline: 'Softcover perfect bound, cloth hardcover thesis binding, Wire-O spiral, and academic document printing.',
    startingPriceLkr: 1850,
    priceUnitLabel: 'Starting from',
    turnaround: '2–3 Business Days',
    iconColor: 'blue',
    highlights: [
      'Softcover perfect glue & hardcover cloth with foil lettering',
      'Spiral Wire-O & saddle-stitch booklets',
      'A4, A5 & B5 academic, tuition & thesis standards',
    ],
    relatedGuides: [
      'thesis-book-printing-sri-lanka',
      'wire-o-vs-perfect-binding-vs-hardcover',
      'print-ready-pdf-guide',
      'paper-gsm-guide-flyers-cards-books',
    ],
    whatsappPrefill: 'Hi PRO TECH SOLUTIONS, I would like a quote for Book Printing & Binding.',
  },
  {
    slug: 'school-name-stickers',
    code: 'NS',
    name: 'Waterproof School Name Stickers',
    shortName: 'Name Stickers',
    tagline: 'Tear-proof, wash-safe laminated vinyl labels customized with child name, grade, school, and icons.',
    startingPriceLkr: 950,
    priceUnitLabel: 'Starting from',
    turnaround: '24–48 Hours',
    iconColor: 'amber',
    highlights: [
      'Custom child name, grade & kid-friendly theme icons',
      'Waterproof matte, glossy & sparkle vinyl finishes',
      'Packs of 30, 60, or 120 die-cut labels',
    ],
    relatedGuides: [
      'waterproof-school-name-stickers-guide',
      'paper-gsm-guide-flyers-cards-books',
      'rgb-vs-cmyk-why-prints-look-different',
    ],
    whatsappPrefill: 'Hi PRO TECH SOLUTIONS, I would like to order Waterproof School Name Stickers.',
  },
  {
    slug: 'photo-framing-canvas',
    code: 'PF',
    name: 'Photo Framing & Canvas Prints',
    shortName: 'Photo Framing',
    tagline: 'Handcrafted gallery frames with archival mounts, anti-glare glass, and 280gsm stretched cotton canvas.',
    startingPriceLkr: 2600,
    priceUnitLabel: 'Starting from',
    turnaround: '2–4 Business Days',
    iconColor: 'teal',
    highlights: [
      'Matte black, natural teak & satin white frames',
      '8x10, 12x18 & 16x24 gallery dimensions',
      'UV-resistant 280gsm cotton canvas & satin photo prints',
    ],
    relatedGuides: [
      'photo-framing-guide-sizes-mounts-glass-canvas',
      'rgb-vs-cmyk-why-prints-look-different',
      'print-ready-pdf-guide',
    ],
    whatsappPrefill: 'Hi PRO TECH SOLUTIONS, I would like a quote for Photo Framing or Canvas Printing.',
  },
  {
    slug: 'custom-mugs-gifts',
    code: 'CM',
    name: 'Custom Mugs & Corporate Gifts',
    shortName: 'Custom Mugs',
    tagline: 'Edge-to-edge sublimation printing on 11oz white ceramic, heat-reveal magic mugs, and branded gifts.',
    startingPriceLkr: 1250,
    priceUnitLabel: 'Starting from',
    turnaround: '24–48 Hours',
    iconColor: 'blue',
    highlights: [
      'Dishwasher & microwave-safe ceramic coating',
      'Single personalized gifts or corporate bulk packs',
      'Free basic artwork alignment & pre-press check',
    ],
    relatedGuides: [
      'sublimation-mugs-artwork-guide',
      'rgb-vs-cmyk-why-prints-look-different',
      'print-ready-pdf-guide',
    ],
    whatsappPrefill: 'Hi PRO TECH SOLUTIONS, I would like a quote for Custom Printed Mugs.',
  },
  {
    slug: 'commercial-printing-design',
    code: 'CP',
    name: 'Commercial Print & Design',
    shortName: 'Commercial Print',
    tagline: 'Business cards, flyers, brochures, posters, invitations, and Sinhala/Tamil/English typesetting.',
    startingPriceLkr: 1500,
    priceUnitLabel: 'Starting from',
    turnaround: '24–48 Hours',
    iconColor: 'amber',
    highlights: [
      '300gsm matte or glossy laminated business cards',
      'Pre-press bleed, trim & CMYK color proofing',
      'Custom Sinhala, Tamil & English document typesetting',
    ],
    relatedGuides: [
      'print-ready-pdf-guide',
      'paper-gsm-guide-flyers-cards-books',
      'sinhala-tamil-typesetting-tips-for-print',
      'rgb-vs-cmyk-why-prints-look-different',
    ],
    whatsappPrefill: 'Hi PRO TECH SOLUTIONS, I need a quote for Commercial Printing or Graphic Design.',
  },
  {
    slug: 'it-support',
    code: 'IT',
    name: 'IT Services & Technical Support',
    shortName: 'IT Support',
    tagline: 'Computer diagnostics, SSD/RAM upgrades, OS setup, office Wi-Fi networking, and printer maintenance.',
    startingPriceLkr: 2000,
    priceUnitLabel: 'Service calls from',
    turnaround: 'Same / Next Business Day',
    iconColor: 'slate',
    highlights: [
      'Laptop & desktop diagnostics, repair & SSD upgrades',
      'OS installation, security setup & data backup plans',
      'Small-office Wi-Fi networking & printer maintenance',
    ],
    relatedGuides: [
      'office-printer-pc-maintenance-checklist',
      'pc-backup-business-data-protection-guide',
      'small-office-wifi-network-setup-checklist',
    ],
    whatsappPrefill: 'Hi PRO TECH SOLUTIONS, I would like to book IT Support or Computer/Printer Repair.',
  },
];

export const ORDER_STEPS = [
  {
    step: 1,
    title: 'Share Your Idea or File',
    description: 'Send your PDF, Word document, photograph, sticker list, or IT requirement via WhatsApp, email, or our quote form.',
  },
  {
    step: 2,
    title: 'Free Pre-Press Proof & Quote',
    description: 'We inspect resolution, trim bleed, fonts, and binding margins, then share a clear LKR quote and digital preview.',
  },
  {
    step: 3,
    title: 'Calibrated Production',
    description: 'Once you approve the proof, we print on color-calibrated commercial presses and inspect every finished piece.',
  },
  {
    step: 4,
    title: 'Local Pickup or Island-Wide Courier',
    description: 'Collect directly at No. 8, Pussadewa Road, Kataragama, or receive moisture-sealed courier delivery anywhere in Sri Lanka.',
  },
] as const;

export const HOME_FAQS: FaqEntry[] = [
  {
    category: 'Ordering & Files',
    question: 'What file formats do you accept for printing?',
    answer:
      'We recommend print-ready PDF files with embedded fonts for books, flyers, and business cards, and uncompressed PNG or JPEG files at 300 DPI for photo framing and mugs. We also accept Microsoft Word (DOCX) files and can assist with layout formatting before printing.',
  },
  {
    category: 'Printing & Quality',
    question: 'Are your school name stickers genuinely waterproof?',
    answer:
      'Yes. We print our school name stickers on durable PVC vinyl using fade-resistant inks and seal them under a protective waterproof laminate. After waiting 24 hours for the adhesive to cure, they withstand daily bottle washing, lunch-box condensation, and school-bag friction.',
  },
  {
    category: 'Delivery & Payment',
    question: 'How long does production and island-wide delivery take?',
    answer:
      'Standard document printing, waterproof name stickers, business cards, and custom mugs are typically ready in 24 to 48 business hours. Hardcover book binding and custom photo framing take 2 to 4 business days. Island-wide courier delivery across Sri Lanka takes 1 to 3 working days after dispatch.',
  },
  {
    category: 'Ordering & Files',
    question: 'Can I review a digital proof before my order is printed?',
    answer:
      'Yes. For every custom book cover, school name sticker pack, sublimation mug, photo crop, and commercial layout, we share a digital preview and confirm your approval before starting press production.',
  },
  {
    category: 'Delivery & Payment',
    question: 'Do you offer bulk discounts for schools, universities, and offices?',
    answer:
      'Yes. We provide tiered LKR pricing for school sticker batches, tuition books, corporate stationery kits, promotional mugs, and ongoing office IT maintenance. Share your quantities on our Contact page or WhatsApp for a tailored estimate.',
  },
  {
    category: 'IT Services',
    question: 'What IT and printer repair services do you handle locally?',
    answer:
      'Our IT division handles laptop and desktop diagnostics, SSD and RAM upgrades, Windows/software installation, data backup setup, small-office Wi-Fi networking, and ink-tank or laser printer maintenance around Kataragama, Tissamaharama, Wellawaya, and Monaragala.',
  },
];
