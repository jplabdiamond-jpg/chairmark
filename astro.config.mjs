import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://chairmark.pages.dev',
  trailingSlash: 'ignore',
  build: { format: 'directory', assets: 'assets' },
  integrations: [sitemap()],
});
