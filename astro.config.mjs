// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://flipperpool.com',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en', 'de', 'fr'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    react(),
    // Los idiomas van en el hreflang del HTML. Con `i18n`, el sitemap solo empareja las páginas que se llaman igual
    sitemap(),
  ],
  adapter: cloudflare(),
  vite: {
    plugins: [tailwindcss()],
  },
});
