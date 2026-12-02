import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import sharp from 'sharp';
import { SITE } from '../../config/site.config';

interface OgPageEntry {
  slug: string;
  title: string;
  badge: string;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapTitle(text: string, maxChars = 28): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if ((current + ' ' + word).trim().length > maxChars && current) {
      lines.push(current.trim());
      current = word;
    } else {
      current = (current + ' ' + word).trim();
    }
    if (lines.length === 3) break;
  }
  if (current && lines.length < 3) lines.push(current.trim());
  return lines;
}

export async function getStaticPaths() {
  const guides = await getCollection('guides');
  const services = await getCollection('services');
  const locations = await getCollection('locations');

  const staticPages: OgPageEntry[] = [
    { slug: 'home', title: 'Precision Printing, Custom Creations & Reliable IT Solutions', badge: 'Kataragama & Island-Wide Sri Lanka' },
    { slug: 'services', title: 'Printing & IT Services in Sri Lanka (LKR Rates)', badge: 'Services & Pricing' },
    { slug: 'guides', title: 'Print Preparation & IT Maintenance Guides', badge: 'Knowledge Hub' },
    { slug: 'locations', title: 'Service Locations Across Sri Lanka', badge: 'Local Studio & Courier' },
    { slug: 'tools', title: 'Free Online Print Calculators & Checklists', badge: 'Interactive Tools' },
    { slug: 'tools-print-cost-estimator', title: 'Book & Thesis Print Cost Estimator (LKR)', badge: 'Free Print Tool' },
    { slug: 'tools-sticker-pack-calculator', title: 'Waterproof School Sticker Pack Calculator', badge: 'Free Print Tool' },
    { slug: 'tools-photo-frame-size-helper', title: 'Photo Frame & Mug Resolution Checker', badge: 'Free Print Tool' },
    { slug: 'tools-pdf-print-readiness-checklist', title: 'Interactive PDF Print-Readiness Checklist', badge: 'Free Pre-Press Tool' },
    { slug: 'about', title: 'About PRO TECH SOLUTIONS — Print & IT Studio', badge: 'Kataragama, Sri Lanka' },
    { slug: 'contact', title: 'Contact & Request a Print or IT Quote', badge: 'Fast LKR Quotes' },
    { slug: 'faq', title: 'Frequently Asked Questions — Printing & IT', badge: 'Help Center' },
    { slug: 'gallery', title: 'Studio Work Gallery & Print Samples', badge: 'Portfolio' },
    { slug: 'reviews', title: 'Customer Reviews & Verified Feedback', badge: 'PRO TECH SOLUTIONS' },
    { slug: 'privacy-policy', title: 'Privacy Policy — protechsystems.lk', badge: 'Legal & Compliance' },
    { slug: 'terms', title: 'Terms & Conditions — PRO TECH SOLUTIONS', badge: 'Legal & Compliance' },
    { slug: 'refund-policy', title: 'Reprint, Cancellation & Refund Policy', badge: 'Customer Protection' },
    { slug: 'cookie-policy', title: 'Cookie & Consent Preferences Policy', badge: 'Transparency' },
    { slug: 'ad-disclosure', title: 'Advertising Disclosure & Ad-Free Zones', badge: 'Editorial Policy' },
  ];

  const guidePages: OgPageEntry[] = guides.map((g) => ({
    slug: `guides-${g.id}`,
    title: g.data.title,
    badge: `Guide • ${g.data.category}`,
  }));

  const servicePages: OgPageEntry[] = services.map((s) => ({
    slug: `services-${s.data.slugKey}`,
    title: s.data.title,
    badge: `From LKR ${s.data.startingPriceLkr.toLocaleString('en-LK')}`,
  }));

  const locationPages: OgPageEntry[] = locations.map((l) => ({
    slug: `locations-${l.id}`,
    title: `Printing & IT Services in ${l.data.city}`,
    badge: l.data.district,
  }));

  return [...staticPages, ...guidePages, ...servicePages, ...locationPages].map((item) => ({
    params: { slug: item.slug },
    props: item,
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const { title, badge } = props as OgPageEntry;
  const lines = wrapTitle(title, 28);

  const svg = `
  <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#070b14"/>
        <stop offset="55%" stop-color="#0d1938"/>
        <stop offset="100%" stop-color="#1d4ed8"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#bg)"/>
    <rect x="64" y="64" width="240" height="8" rx="4" fill="#06b6d4"/>
    <rect x="316" y="64" width="240" height="8" rx="4" fill="#ec4899"/>
    <rect x="568" y="64" width="240" height="8" rx="4" fill="#eab308"/>
    <rect x="820" y="64" width="316" height="8" rx="4" fill="#94a3b8"/>
    <rect x="64" y="114" width="460" height="44" rx="22" fill="rgba(96,165,250,0.22)" stroke="rgba(147,197,253,0.5)" stroke-width="1.5"/>
    <text x="90" y="143" fill="#bfdbfe" font-family="DejaVu Sans, Arial, sans-serif" font-size="22" font-weight="700">${escapeXml(badge)}</text>
    ${lines
      .map(
        (line, idx) =>
          `<text x="64" y="${246 + idx * 72}" fill="#ffffff" font-family="DejaVu Sans, Arial, sans-serif" font-size="56" font-weight="800">${escapeXml(line)}</text>`
      )
      .join('')}
    <line x1="64" y1="510" x2="1136" y2="510" stroke="rgba(148,163,184,0.3)" stroke-width="1.5"/>
    <text x="64" y="566" fill="#ffffff" font-family="DejaVu Sans, Arial, sans-serif" font-size="28" font-weight="800">${escapeXml(SITE.brandName)}</text>
    <text x="1136" y="566" text-anchor="end" fill="#93c5fd" font-family="DejaVu Sans, Arial, sans-serif" font-size="26" font-weight="700">${escapeXml(SITE.domain)}</text>
  </svg>`;

  const pngBuffer = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();

  return new Response(new Uint8Array(pngBuffer), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
