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
    // Longitude removed (2026-12-30, see docs/longitude.md): old links go home.
    '/longitude': '/',
    '/en/longitude': '/en/',
  },
  integrations: [
    sitemap({
      // Internal design reference, local-only design previews and unlisted promo pages — never in the sitemap.
      filter: (page) =>
        !page.includes('/ui-design') && !page.includes('/design-assets') && !page.includes('/vatten/consulta') &&
        !page.includes('/lealtad') && !page.includes('/pedir') && !page.includes('/salidas'),
    }),
  ],
});
