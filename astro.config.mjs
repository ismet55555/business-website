// @ts-check
/**
 * Astro configuration.
 *
 * - Tailwind CSS v4 runs as a Vite plugin (no tailwind.config file needed;
 *   theme tokens live in src/styles/global.css).
 * - Sitemap is generated at build time for search engines.
 * - Served from the domain root on GitHub Pages, so no `base` path.
 *
 * Docs: https://docs.astro.build/en/reference/configuration-reference/
 */
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://logiclift.solutions',
  integrations: [
    sitemap({
      // The QR redirect page should not be listed for search engines.
      filter: (page) => !page.includes('/card')
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  }
})
