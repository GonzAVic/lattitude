// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://lattitudecoffee.mx',
  i18n: {
    // Spanish is the default and lives at the root (Mérida is the market that
    // actually searches for the shop). English is prefixed under /en/.
    defaultLocale: 'es',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  // Keep the old English-at-root URLs alive: everything that used to live under
  // /es/ is now the root, so point the stale /es/* paths at their new homes.
  redirects: {
    '/es': '/',
    '/es/about': '/about',
    '/es/letsride': '/letsride',
    // Longitude hidden (2026-12-02): pages renamed to _longitude.astro; rename back and drop these to reopen.
    '/longitude': '/',
    '/en/longitude': '/en/',
  },
  integrations: [
    sitemap({
      // Internal design reference, local-only design previews and unlisted promo pages — never in the sitemap.
      filter: (page) =>
        !page.includes('/ui-design') && !page.includes('/design-assets') && !page.includes('/vatten/consulta') &&
        !page.includes('/lealtad') && !page.includes('/longitude/tienda') && !page.includes('/pedir') && !page.includes('/salidas'),
    }),
  ],
});
