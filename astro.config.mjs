// @ts-check
import { defineConfig } from 'astro/config';

// Eliora-only standalone site. Deployed to https://eliora-studio.com
export default defineConfig({
  site: 'https://eliora-studio.com',
  trailingSlash: 'always',
  // Keep scripts external for the checkout page's script-src 'self' policy.
  vite: { build: { assetsInlineLimit: (file) => file.endsWith('.js') ? false : undefined } },
});
