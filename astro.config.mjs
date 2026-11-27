import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://balukeawijaya.com',
  output: 'static',
  redirects: {
    '/tentang': '/kisah-pendiri',
    '/en/about-us': '/en/founder-story',
    '/partner': '/kisah-pendiri',
    '/en/partners': '/en/founder-story',
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'id',
        locales: {
          id: 'id-ID',
          en: 'en-US',
        },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
