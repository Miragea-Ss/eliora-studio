// @ts-check
import { defineConfig } from 'astro/config';

import { existsSync } from 'node:fs'
// Enable only after approval. Never process original artwork.
if (process.env.PORTRAIT_APPROVED_SET === 'yes') {
  for (let i=1;i<=5;i++) if (!existsSync('public/media/portrait-set/'+i+'.jpg')) throw Error('Missing approved portrait set')
}
if (process.env.PORTRAIT_APPROVED_SOCIAL === 'yes') {
  const sharp = (await import('sharp')).default
  const image = await sharp('public/media/dream-portrait.jpg').metadata()
  if (image.format !== 'jpeg' || image.width !== 1200 || image.height !== 630) throw Error('Expected approved 1200x630 JPEG')
}

// Eliora-only standalone site. Deployed to https://eliora-studio.com
export default defineConfig({
  site: 'https://eliora-studio.com',
  trailingSlash: 'always',
  // Keep scripts external for the checkout page's script-src 'self' policy.
  // Keep production source maps out of the Pages artifact.
  vite: { build: { sourcemap: false, assetsInlineLimit: (file) => file.endsWith('.js') ? false : undefined } },
});
