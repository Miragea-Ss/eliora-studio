// Rebuild the link preview with the original emblem and approved studio artwork.
import sharp from 'sharp'
const panels = await Promise.all(
  ['portrait', 'anniversary', 'beyond'].map(async (name, index) => ({
    input: await sharp('src/assets/studio/' + name + '.webp')
      .resize(398, 630, { position: 'centre' })
      .png()
      .toBuffer(),
    left: index * 401,
    top: 0,
  })),
)
const emblem = await sharp('public/assets/brand/eliora-logo-256.webp').resize(148).png().toBuffer()
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#111116' } })
  .composite([...panels, { input: emblem, top: 465, left: 526 }])
  .jpeg({ quality: 90 })
  .toFile('public/media/experiences.jpg')
