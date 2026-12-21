import { prices } from './pricing'
import { works, type Artwork } from './artwork'
import type { Lang } from './studio'

// Public URL only. Never put credentials in Astro or in the repository.
const state = import.meta.env.PORTRAIT_SALE_STATE || 'preparing'
if (!['preparing', 'open', 'closed'].includes(state)) throw Error('Invalid PORTRAIT_SALE_STATE')
import {destination} from './destinations'
const paymentLink=destination('portrait','ja')
if(state==='open' && !paymentLink) throw Error('Missing portrait destination')
export const checkoutFor=(lang:Lang)=>state==='open'?destination('portrait',lang):undefined
import catalog from './catalog.json'
const limit=catalog.portrait.limit
export const sale = {
  paymentLink,
  path: '/dream-portrait/',
  open: state === 'open',
  closed: state === 'closed',
  amount: prices.portrait.JPY.toLocaleString('ja-JP') + '円',
  status: '初回は各通貨'+limit+'件まで・' + (state === 'closed' ? '受付終了' : state === 'open' ? '受付中' : '準備中'),
}
export const styles = (
  [
    ['P49', 'Crystal Veil', 54, 40],
    ['G39', 'Last Waltz', 50, 28],
    ['P502', 'Amber Silk', 60, 35],
    ['G64', 'Snowlight', 30, 47],
    ['P491', 'Butterfly Nocturne', 43, 31],
  ] as const satisfies readonly (readonly [Artwork, string, number, number])[]
).map(([id, title, x, y], index) => {
  const w = works[id]
  return {
    id,
    title,
    x,
    y,
    number: '0' + (index + 1),
    name: w.name.ja,
    alt: w.alt.ja,
    width: w.width,
    height: w.height,
    thumb: '/media/art/' + id + '-224.webp',
    src: '/media/art/' + id + '-540.webp',
    srcset: w.widths.map((n) => '/media/art/' + id + '-' + n + '.webp ' + n + 'w').join(', '),
  }
})
export function saleLabel(lang: Lang) {
  if (lang !== 'ja' && !checkoutFor(lang) && !sale.closed) return lang === 'en' ? 'Coming soon' : '筹备中'
  return {
    ja: sale.status,
    en: sale.closed ? 'Closed' : sale.open ? 'Open · First '+limit+' orders per currency' : 'Coming soon',
    zh: sale.closed ? '首批已截止' : sale.open ? '开放订购 · 首批每种货币限 '+limit+' 单' : '即将开放',
  }[lang]
}
