import { readFileSync, readdirSync } from 'node:fs'
import { join, sep } from 'node:path'
import assert from 'node:assert/strict'

const root = 'dist'
const read = (file) => readFileSync(join(root, file), 'utf8')
const base = 'https://eliora-studio.com'
const errors = []
const files = readdirSync(root, { recursive: true }).map((f) => f.split(sep).join('/'))
const pages = files.filter((file) => file.endsWith('.html'))
const siteMap = Array.from(read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1])
const studio = pages.filter((f) => read(f).includes('id="currency"'))
assert.equal(read('CNAME').trim(), 'eliora-studio.com')
assert.equal(studio.length, 60)
assert.equal(new Set(siteMap).size, siteMap.length)
assert.ok(!siteMap.some((url) => url.includes('/dl/')))
let count = 0
function checkLink(ref, from) {
  const u = new URL(ref, base + '/' + from)
  if (u.origin !== base) return
  const target = decodeURIComponent(u.pathname.slice(1)) + (u.pathname.endsWith('/') ? 'index.html' : '')
  if (!files.includes(target)) errors.push(from + ' -> ' + ref)
  else if (u.hash && studio.includes(from) && !read(target).includes('id="' + u.hash.slice(1) + '"'))
    errors.push(from + ' -> ' + ref)
  count++
}
for (const ref of siteMap) checkLink(ref, 'sitemap.xml')
for (const file of pages) {
  const html = read(file)
  for (const [, href] of html.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)) checkLink(href, file)
  for (const [, list] of html.matchAll(/\ssrcset="([^"]+)"/g))
    for (const src of list.split(',')) checkLink(src.trim().split(' ')[0], file)
  if (!studio.includes(file)) continue
  const canonical = base + '/' + file.slice(0, -10)
  assert.ok(siteMap.includes(canonical), file)
  assert.ok(html.includes('rel="canonical" href="' + canonical + '"'), file)
  assert.equal(html.match(/hreflang=/g)?.length, 4, file)
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, file)
  assert.ok(html.includes('property="og:image"'), file)
  assert.doesNotMatch(html, /type="file"|buy\.stripe\.com|<script src="https?:/)
  assert.equal(html.match(/class="brand-moon-logo"/g)?.length, 2, file)
  assert.ok(html.includes('href="/assets/brand/brand-glow.css"'), file)
  assert.ok(html.includes('https://eliora-studio.com/media/experiences.jpg'), file)
  const market = file.startsWith('en/') ? 1 : file.startsWith('zh/') ? 2 : 0
  const locales = ['ja-JP', 'en-US', 'zh-CN']
  assert.ok(html.includes('<html lang="' + locales[market] + '">'), file)
  for (const locale of locales) assert.ok(html.includes('hreflang="' + locale + '"'), file)
  if (market) assert.doesNotMatch(html.match(/<main[^>]*>([\s\S]*?)<\/main>/)[1], /[ぁ-んァ-ン]/)
  const amounts = Array.from(
    html.matchAll(/data-price data-jpy="([^"]+)" data-usd="([^"]+)" data-cny="([^"]+)">([^<]+)/g),
  )
  const table = [
    [4980, 39, 239],
    [9800, 79, 499],
    [19800, 149, 999],
    [29800, 229, 1499],
    [39800, 299, 1999],
    [79800, 599, 3999],
    [150000, 1099, 7999],
  ]
  for (const [, j, u, c, shown] of amounts) {
    assert.equal(shown, [j, u, c][market], file)
    assert.ok(j.includes('JP¥') && u.includes('US$') && c.includes('CN¥'), file)
    const numbers = [j, u, c].map((v) => Number(v.replace(/\D/g, '')))
    assert.ok(
      table.some((row) => row.every((n, i) => n === numbers[i])),
      file,
    )
  }
  if (['index.html', 'en/index.html', 'zh/index.html'].includes(file)) {
    assert.equal(html.match(/class="slide /g)?.length, 7, file)
    const strip = html.match(/<nav id="worlds"[^>]+>.*?<\/nav>/)[0]
    assert.equal(new Set(Array.from(strip.matchAll(/href="([^"]+)"/g), (m) => m[1])).size, 7, file)
    const active = html.match(
      /<div class="slide [^"]*active"[^>]*><div class="mount"><img [^>]*src="([^"]+)"/,
    )
    assert.equal(active?.[1], '/media/art/' + ['P49', 'P502', 'P491'][market] + '-540.webp', file)
  }
  if (
    ['index.html', 'en/index.html', 'zh/index.html'].includes(file) ||
    file.endsWith('gallery/index.html')
  ) {
    assert.equal(html.match(/class="piece"/g)?.length, [16, 14, 14][market], file)
    assert.equal(html.match(/data-cat="/g)?.length, 8, file)
  }
  if (file.endsWith('pricing/index.html')) {
    assert.deepEqual(
      amounts.map((m) => Number(m[4].replace(/\D/g, ''))),
      table.map((r) => r[market]),
      file,
    )
  }
  if (file.endsWith('experiences/index.html')) assert.equal(html.match(/class="edition"/g)?.length, 7, file)
  if (file.endsWith('contact/index.html')) assert.ok(html.includes('mailto:eliora-studio@outlook.com'), file)
}
assert.equal(errors.length, 0, errors.join('\n'))
console.log('OK', {
  html: pages.length,
  studio: studio.length,
  sitemap: siteMap.length,
  internalReferences: count,
})
