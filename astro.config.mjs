// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

const SITE = 'https://garciaalegre.dev';

export default defineConfig({
  site: SITE,
  output: 'static',
  integrations: [
    react(),
    // hreflang en el sitemap: español en la raíz, inglés bajo /en
    sitemap({ i18n: { defaultLocale: 'es', locales: { es: 'es-ES', en: 'en-GB' } } }),
  ],
  vite: {
    build: {
      // three.js es grande por naturaleza; se carga solo en la habitación
      chunkSizeWarningLimit: 1200,
    },
  },
});
