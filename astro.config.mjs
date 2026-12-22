import { defineConfig } from 'astro/config';

export default defineConfig({
  // Vor dem Veröffentlichen auf die echte Adresse setzen (für RSS und Link-Vorschauen).
  site: process.env.SITE_URL || 'https://example.com',
  // Bei GitHub Pages ohne eigene Domain: BASE_PATH=/blog
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  markdown: { shikiConfig: { theme: 'css-variables' } },
});
