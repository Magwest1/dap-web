import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import sitemap from '@astrojs/sitemap';

const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

export default defineConfig({
  // SITE_URL = the real domain. On Netlify test deploys without it, fall back to the site's own netlify.app address.
  site: env.SITE_URL || process.env.URL || 'https://www.example.no',
  output: 'static',
  trailingSlash: 'always', // one URL per page (matches canonical and sitemap)
  integrations: [sitemap({ filter: (page) => !/\/(takk|404)\/?$/.test(page), lastmod: new Date() })],
  build: { inlineStylesheets: 'auto' },
});
