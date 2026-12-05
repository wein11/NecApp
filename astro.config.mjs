import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

// Cambiar por el dominio definitivo cuando esté comprado.
export default defineConfig({
  site: 'https://necapp.com.ar',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Polygon salió del catálogo (lo reemplaza Nexus Reports): la URL vieja no da 404.
  redirects: {
    '/productos/polygon/': '/productos/reports/',
    '/en/products/polygon/': '/en/products/reports/',
    '/pt/produtos/polygon/': '/pt/produtos/reports/',
  },
  integrations: [
    react(),
    sitemap({
      i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en', pt: 'pt-BR' } },
      filter: (page) => !page.includes('/404'),
    }),
  ],
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en', 'pt'],
    routing: { prefixDefaultLocale: false },
  },
});
