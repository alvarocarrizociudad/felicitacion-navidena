// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// La integración de React permite usar componentes .jsx dentro de las páginas Astro.
export default defineConfig({
  integrations: [react()],
});
