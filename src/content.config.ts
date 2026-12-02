import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    category: z.enum([
      'Pre-Press',
      'Academic & Books',
      'Paper & Materials',
      'School & Kids',
      'Photos & Gifts',
      'IT & Hardware',
    ]),
    publishedDate: z.string(),
    updatedDate: z.string(),
    readTime: z.string(),
    author: z.string().default('PRO TECH SOLUTIONS Editorial Team'),
    authorRole: z.string().default('Print Production & IT Engineering Studio'),
    primaryKeyword: z.string(),
    relatedServiceSlug: z.string(),
    relatedGuideSlugs: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    slugKey: z.string(),
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    startingPriceLkr: z.number(),
    priceUnit: z.string().default('Starting from'),
    turnaround: z.string(),
    primaryKeyword: z.string(),
    heroSummary: z.string(),
    specs: z.array(
      z.object({
        label: z.string(),
        detail: z.string(),
      })
    ),
    pricingTiers: z.array(
      z.object({
        tier: z.string(),
        details: z.string(),
        priceLkr: z.string(),
        turnaround: z.string(),
      })
    ),
    faqs: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    ),
    relatedGuides: z.array(z.string()),
    whatsappPrefill: z.string(),
  }),
});

const locations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/locations' }),
  schema: z.object({
    city: z.string(),
    district: z.string(),
    province: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    deliveryWindow: z.string(),
    serviceMode: z.string(),
    isPrimaryStudio: z.boolean().default(false),
    localHighlights: z.array(z.string()),
    faqs: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    ),
  }),
});

export const collections = { guides, services, locations };
