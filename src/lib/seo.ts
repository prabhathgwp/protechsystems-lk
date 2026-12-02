import { SITE, SERVICES } from '../config/site.config';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function absoluteUrl(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE.siteUrl}${normalized}`;
}

export function buildOrganizationSchema() {
  const sameAs = Object.values(SITE.social).filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE.siteUrl}/#organization`,
    name: SITE.brandName,
    url: `${SITE.siteUrl}/`,
    logo: `${SITE.siteUrl}/icons/icon-512.png`,
    email: SITE.email,
    ...(sameAs.length ? { sameAs } : {}),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: SITE.phoneHref,
        email: SITE.email,
        availableLanguage: ['English', 'Sinhala', 'Tamil'],
        areaServed: 'LK',
      },
    ],
  };
}

export function buildLocalBusinessSchema() {
  const sameAs = Object.values(SITE.social).filter(Boolean);
  const openingHours = SITE.openingHours.map((o) => o.schema).filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': `${SITE.siteUrl}/#localbusiness`,
    name: SITE.brandName,
    url: `${SITE.siteUrl}/`,
    logo: `${SITE.siteUrl}/icons/icon-512.png`,
    image: `${SITE.siteUrl}/og/home.png`,
    description:
      'Commercial print studio and IT services provider in Kataragama, Sri Lanka offering book printing and binding, waterproof school name stickers, photo framing, sublimation mugs, commercial printing, and computer/printer repair island-wide.',
    telephone: SITE.phoneHref,
    email: SITE.email,
    priceRange: SITE.priceRange,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.streetAddress,
      addressLocality: SITE.address.addressLocality,
      addressRegion: SITE.address.addressRegion,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.geo.latitude,
      longitude: SITE.geo.longitude,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Sri Lanka',
    },
    ...(openingHours.length ? { openingHours } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.siteUrl}/#website`,
    name: SITE.brandName,
    url: `${SITE.siteUrl}/`,
    inLanguage: ['en-LK', 'si-LK', 'ta-LK'],
    publisher: {
      '@id': `${SITE.siteUrl}/#organization`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE.siteUrl}/search/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  };
}

export function buildFaqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildServiceSchema(params: {
  name: string;
  description: string;
  url: string;
  startingPriceLkr: number;
  serviceType: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: params.name,
    serviceType: params.serviceType,
    description: params.description,
    url: absoluteUrl(params.url),
    provider: {
      '@id': `${SITE.siteUrl}/#localbusiness`,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Sri Lanka',
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: SITE.currency,
      price: params.startingPriceLkr,
      availability: 'https://schema.org/InStock',
      url: absoluteUrl(params.url),
    },
  };
}

export function buildArticleSchema(params: {
  headline: string;
  description: string;
  url: string;
  image: string;
  publishedDate: string;
  updatedDate: string;
  author: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: params.headline,
    description: params.description,
    image: absoluteUrl(params.image),
    url: absoluteUrl(params.url),
    datePublished: params.publishedDate,
    dateModified: params.updatedDate,
    author: {
      '@type': 'Organization',
      name: params.author,
      url: `${SITE.siteUrl}/about/`,
    },
    publisher: {
      '@id': `${SITE.siteUrl}/#organization`,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absoluteUrl(params.url),
    },
  };
}

export function buildItemListSchema(items: Array<{ name: string; url: string }>, listName: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: listName,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      url: absoluteUrl(item.url),
    })),
  };
}

export function buildServicesListSchema() {
  return buildItemListSchema(
    SERVICES.map((s) => ({ name: s.name, url: `/services/${s.slug}/` })),
    'PRO TECH SOLUTIONS Printing & IT Services'
  );
}
