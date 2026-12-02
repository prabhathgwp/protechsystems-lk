import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site.config';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const guides = (await getCollection('guides')).sort((a, b) =>
    b.data.publishedDate.localeCompare(a.data.publishedDate)
  );

  return rss({
    title: `${SITE.brandName} — Print & IT Guides`,
    description:
      'Practical pre-press PDF setup, book binding, waterproof school stickers, photo framing, sublimation mugs, and small-office IT guides from Sri Lanka.',
    site: context.site ?? SITE.siteUrl,
    items: guides.map((guide) => ({
      title: guide.data.title,
      pubDate: new Date(guide.data.publishedDate),
      description: guide.data.description,
      link: `/guides/${guide.id}/`,
      categories: [guide.data.category],
    })),
    customData: '<language>en-lk</language>',
  });
}
