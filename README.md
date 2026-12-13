# Eliora Studio (eliora-studio.com)

Eliora-only static site (Astro). Extracted from the Miragea site; Miragea stays at https://miragea-ss.github.io.

- Studio home in Japanese at `/`, English at `/en/`, Chinese at `/zh/`. The three versions share `src/pages/[...path].astro`.
- `/archive/` retains the former technical home. Legacy pages remain at `/atelier/{en,ja,zh}/`, `/discovery/...`, `/skills/` (noindex), `/legal/tokusho/`.
- Post-purchase `/dl/...` pages are noindex and are not linked from nav or `/skills/`.
- `/eliora/index.html` is only a redirect to `/`. Infinite Canvas, the workflow pack and the local kit are intentionally not part of this site.
- Links back to Miragea are absolute `https://miragea-ss.github.io/...`.
- Deploy: GitHub Pages via `.github/workflows/deploy.yml`; `public/CNAME` = eliora-studio.com.

## Studio updates

Use Node 24. Run `npm ci`, `npm run build`, `node scripts/check-site.mjs` and `npm run preview` before release. Revert the release commit on main and push normally to roll back.

- Edit independent market estimates in `src/data/pricing.ts`. Edit plan status (consult, soon, hidden), descriptions and media keys in `src/data/studio.ts`. Other localized copy is in `src/data/studio-copy.ts`. Consultations prepare a local email draft. No photo upload or checkout.
- Replace the AI concept images in `src/assets/studio/` using rights-cleared WebP files. Use a 2:1 landscape with the couple on the right for lake-como and 4:5 for portraits. Check the hero captions in `src/components/studio/Hero.astro`, localized alt text, AI disclosures and `public/media/experiences.jpg` (regenerate with `node scripts/social-card.mjs`) before release.
- To publish a film, place approved files in `public/media/` and add a film object to the relevant experience. Use site-relative URLs for mp4, optional webm, poster and localized VTT captions. Never commit client source photos or enquiries.
