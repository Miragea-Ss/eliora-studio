import { readFileSync, readdirSync } from 'node:fs'
import { join, sep } from 'node:path'
import assert from 'node:assert/strict'

const catalog=JSON.parse(readFileSync(new URL('../src/data/catalog.json',import.meta.url),'utf8'))
const filmLinks=JSON.parse(readFileSync(new URL('../src/data/film-checkouts.json',import.meta.url),'utf8'))
const seen=new Set()
const root = process.argv[2] || 'dist'
const read = (file) => readFileSync(join(root, file), 'utf8')
const base = 'https://eliora-studio.com'
const errors = []
const files = readdirSync(root, { recursive: true }).map((f) => f.split(sep).join('/'))
const pages = files.filter((file) => file.endsWith('.html'))
const siteMap = Array.from(read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1])
const studio = pages.filter((f) => f === 'dream-portrait/index.html' || read(f).includes('id="currency"'))
assert.equal(read('CNAME').trim(), 'eliora-studio.com')
assert.equal(studio.length, 65)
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
const acceptingOrders = process.env.PORTRAIT_SALE_STATE
  ? process.env.PORTRAIT_SALE_STATE === 'open'
  : sale.includes('件まで・受付中')
for (const prefix of ['', 'en/', 'zh/']) {
  const order = read(prefix + 'dream-portrait/index.html')
  const legal = read(prefix + 'legal/tokusho/index.html')
  const pricing = read(prefix + 'pricing/index.html')
  const enabled = acceptingOrders && (!prefix || order.includes('data-link='))
  const currency=prefix==='en/'?'USD':prefix==='zh/'?'CNY':'JPY'
  for(const [plan,slug,units] of [['cinema','personal-cinema',[24800,26500,180000]],['weddingFilm','dream-wedding',[39800,53500,360000]]]){
    const info=filmLinks.find(row=>row.plan===plan && row.currency===currency)
    assert.equal(info.amount,units[['JPY','USD','CNY'].indexOf(currency)])
    const detail=read(prefix+'experiences/'+slug+'/index.html')
    const section=detail.split('id="order-'+plan+'"')[1].split('</section>')[0]
    assert.ok(section.includes('action="'+info.url+'"') && section.includes('data-orderplan="'+plan+'"'))
    for(const page of [section,legal.split('id="order-'+plan+'"')[1].split('</section>')[0]]){
      assert.ok(page.includes('1920×1080') && page.includes('16:9') && page.includes('MP4'))
    }
    for(const [theme] of catalog[plan].themes)assert.ok(section.includes('value="'+plan+'_'+theme+'"'))
    assert.doesNotMatch(detail+legal+pricing,/15〜30秒|60〜90秒|15–30 second|60–90 second|15 至 30 秒|60 至 90 秒|79,800円/)
  }
  assert.ok(order.includes('id="currency"') && order.includes('class="policyLink"'))
  assert.ok(order.includes('Content-Security-Policy') && order.includes('script-src'))
  assert.doesNotMatch(order, /<script(?![^>]*\bsrc=)|type="file"|sk_live_|sk_test_|buy\.stripe\.com\/test_/i)
  assert.match(order, /<input[^>]*type="checkbox"[^>]*required/)
  assert.equal(order.match(/data-id="/g)?.length, 5)
  for (const ratio of ['4:5', '1:1', '9:16', '16:9', '3:2']) {
    assert.equal(order.split('value="' + ratio + '"').length - 1, 2)
  }
  for (const value of ['JPY 4,000', 'US$28', 'CN¥185']) {
    assert.ok(order.includes(value) && legal.includes(value))
  }
  assert.ok(order.includes('id="purchase"') && order.includes('4,980'))
  assert.equal(/<button[^>]*data-order[^>]*disabled/.test(order), !enabled)
  assert.equal(/type="submit"[^>]*disabled/.test(order), !enabled)
  assert.equal(order.includes('data-link='), enabled)
  if (enabled) assert.match(order, /data-link="https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+"/)
  assert.ok(pricing.includes('href="/' + prefix + 'dream-portrait/"'))
  assert.ok(read(prefix+'index.html').includes('class="edition" href="/'+prefix+'dream-portrait/"'))
  assert.doesNotMatch(read(prefix+'contact/index.html'), /<option value="(luxury-portrait|dream-travel)"/)
  for (const name of ['wedding','honeymoon','cinema','weddingFilm','bespoke']) {
    assert.ok(pricing.includes('plan='+name),name)
  }
  assert.equal((pricing.match(/data-plan="/g)||[]).length,7)
  assert.doesNotMatch(pricing,/直接購入は準備中|Direct checkout coming soon|直接支付筹备中|#try-/)
  assert.equal(Object.values(catalog).reduce((n,p)=>n+p.themes.length,0),30)
  assert.doesNotMatch(pricing, /href="#try-(weddingFilm|bespoke)"/)
}
assert.ok(sale.includes('Google ドライブ') && sale.includes('AIによるイメージ'))
assert.ok(sale.includes('利用規約・制作・返金') && sale.includes('Stripe'))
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
  assert.doesNotMatch(html, /模擬|\(demo\)|模拟支付|#try-|No payment|预览 · 不扣款|注文プレビュー|前往支付（模拟）/)
  if (!studio.includes(file)) continue
  const canonical = base + '/' + file.slice(0, -10)
  assert.ok(siteMap.includes(canonical), file)
  assert.ok(html.includes('rel="canonical" href="' + canonical + '"'), file)
  assert.equal(html.match(/hreflang=/g)?.length, 4, file)
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, file)
  assert.ok(html.includes('property="og:image"'), file)
  assert.doesNotMatch(html,/type="file"|<script src="https?:|buy\.stripe\.com\/test_/)
  const direct = /^(en\/|zh\/)?(dream-portrait|experiences\/(?:dream-travel|dream-wedding|dream-honeymoon|personal-cinema|cultural-wedding))\/index\.html$/.test(file)
  if(!direct) assert.doesNotMatch(html,/buy\.stripe\.com/)
  const targets = [...html.matchAll(/(?:action|data-link)="(https:\/\/buy\.stripe\.com\/[^"]+)"/g)]
  assert.ok(targets.length<=(file.endsWith('experiences/dream-wedding/index.html')?2:1),file)
  for(const [,target] of targets){
    assert.match(target,/^https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+$/)
    if(file.includes('cultural-wedding'))assert.ok(read(file.replace('cultural-wedding','dream-wedding')).includes(target),file)
    else assert.ok(!seen.has(target),file)
    if(!file.includes('cultural-wedding'))seen.add(target)
    if(file.includes('dream-travel'))assert.ok(html.includes('type="checkbox"') && html.includes('required') && html.includes('#travel'))
  }
  assert.equal(html.match(/class="brand-moon-logo"/g)?.length, 2, file)
  assert.ok(html.includes('href="/assets/brand/brand-glow.css"'), file)
  assert.ok(html.includes(file.endsWith('dream-portrait/index.html') ? 'https://eliora-studio.com/media/' : 'https://eliora-studio.com/media/experiences.jpg'), file)
  const market = file.startsWith('en/') ? 1 : file.startsWith('zh/') ? 2 : 0
  const locales = ['ja-JP', 'en-US', 'zh-CN']
  assert.ok(html.includes('<html lang="' + locales[market] + '">'), file)
  for (const locale of locales) assert.ok(html.includes('hreflang="' + locale + '"'), file)
  if (market) assert.doesNotMatch(html.match(/<main[^>]*>([\s\S]*?)<\/main>/)[1], /[ぁ-んァ-ン]/)
  const amounts = Array.from(
    html.matchAll(/data-price data-jpy="([^"]+)" data-usd="([^"]+)" data-cny="([^"]+)">([^<]+)/g),
  )
  const table = Object.values(catalog).map(p=>[p.price.JPY,p.price.USD,p.price.CNY])
  for (const [, j, u, c, shown] of amounts) {
    assert.equal(shown, [j, u, c][market], file)
    assert.ok((j.includes('JP¥') || j.includes('円')) && u.includes('US$') && c.includes('CN¥'), file)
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
if(acceptingOrders)assert.equal(seen.size,18,'Expected 18 distinct payment destinations')
assert.equal(errors.length, 0, errors.join('\n'))
console.log('OK', {
  html: pages.length,
  studio: studio.length,
  sitemap: siteMap.length,
  internalReferences: count,
})
