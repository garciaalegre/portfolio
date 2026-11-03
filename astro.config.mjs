// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// TODO: cambia por tu dominio .dev definitivo
const SITE = 'https://tunombre.dev';

export default defineConfig({
  site: SITE,
  output: 'static',
  integrations: [react(), sitemap()],
  vite: {
    build: {
      // three.js es grande por naturaleza; se carga solo en la habitación
      chunkSizeWarningLimit: 1200,
    },
  },
});
