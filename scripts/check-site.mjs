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
const studio = pages.filter((f) => read(f).includes('/star.svg'))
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
  if (file.endsWith('pricing/index.html')) assert.equal(html.match(/class="row"/g)?.length, 7, file)
  if (file.endsWith('experiences/index.html')) assert.equal(html.match(/class="edition"/g)?.length, 8, file)
  if (file.endsWith('contact/index.html')) assert.ok(html.includes('mailto:eliora-studio@outlook.com'), file)
}
assert.equal(errors.length, 0, errors.join('\n'))
console.log('OK', {
  html: pages.length,
  studio: studio.length,
  sitemap: siteMap.length,
  internalReferences: count,
})
