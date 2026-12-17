import { readFileSync, readdirSync } from 'node:fs'
import { join, sep } from 'node:path'
import assert from 'node:assert/strict'

const root = process.argv[2] || 'dist'
const read = (file) => readFileSync(join(root, file), 'utf8')
const base = 'https://eliora-studio.com'
const errors = []
const files = readdirSync(root, { recursive: true }).map((f) => f.split(sep).join('/'))
const pages = files.filter((file) => file.endsWith('.html'))
const siteMap = Array.from(read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1])
const studio = pages.filter((f) => read(f).includes('id="currency"'))
assert.equal(read('CNAME').trim(), 'eliora-studio.com')
assert.equal(studio.length, 60)
const sale = read('dream-portrait/index.html')
assert.ok(siteMap.includes(base + '/dream-portrait/'))
assert.ok(
  sale.includes('lang="ja-JP"') && sale.includes('rel="canonical" href="' + base + '/dream-portrait/"'),
)
assert.ok(sale.includes('Content-Security-Policy') && sale.includes('script-src'))
assert.doesNotMatch(
  sale,
  /<script(?![^>]*\bsrc=)|\.\.\/site\/|noindex|確認版|example\.com|file:|テスト台帳|indexedDB|type="file"|sk_live_|sk_test_/i,
)
assert.ok(sale.includes('Google ドライブ') && sale.includes('お客様の制作事例ではありません'))
assert.ok(sale.includes('id="purchase"') && sale.includes('4,980円'))
assert.doesNotMatch(
  sale,
  /OfflineVerificationOnly|STRIPE_PAYMENT_LINK_DREAM_PORTRAIT|buy\.stripe\.com\/test_/i,
)
assert.match(sale, /<input[^>]*type="checkbox"[^>]*required/)
assert.ok(sale.includes('利用規約、制作・返金条件') && sale.includes('決済画面に表示される方法'))
const acceptingOrders = read('pricing/index.html').includes('先着3名・受付中')
if (process.env.PORTRAIT_SALE_STATE) {
  assert.equal(acceptingOrders, process.env.PORTRAIT_SALE_STATE === 'open')
}
if (acceptingOrders) {
  assert.match(sale, /data-link="https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+"/)
  assert.ok(sale.includes('このスタイルで注文へ') && !sale.includes('決済はできません'))
  assert.doesNotMatch(sale, /type="submit"[^>]*disabled/)
} else {
  assert.doesNotMatch(sale, /data-link=|buy\.stripe\.com/)
  assert.match(sale, /type="submit"[^>]*disabled/)
}
assert.doesNotMatch(read('contact/index.html'), /<option value="(luxury-portrait|dream-travel)"/)
assert.ok(sale.includes('https://x.com/eliora_studio') && !sale.includes('x.com/Miragea_S'))
assert.ok(sale.includes('https://miragea-ss.github.io/ja/'))
for (const ref of ['/privacy/', '/terms/', '/ai-disclosure/', '/legal/tokusho/'])
  assert.ok(sale.includes('href="' + ref + '"'))
assert.ok(!files.some((f) => f.startsWith('checks/') || f.endsWith('.xlsx') || f.endsWith('/review.js')))
assert.equal(sale.match(/data-id="/g)?.length, 5)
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
