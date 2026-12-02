import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://protechsystems.lk',
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    inlineStylesheets: 'always',
    assets: '_astro',
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/search/') &&
        !page.includes('/contact/thank-you/') &&
        !page.includes('/offline/') &&
        !page.includes('/404'),
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en-LK',
          si: 'si-LK',
          ta: 'ta-LK',
        },
      },
    }),
  ],
});
