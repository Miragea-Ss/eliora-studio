import { prices } from './pricing'
import { works, type Artwork } from './artwork'
import type { Lang } from './studio'

// One shared, owner-created, quantity-one Payment Link for the whole edition.
// Public URL only. Never put credentials in Astro or in the repository.
const state = import.meta.env.PORTRAIT_SALE_STATE || 'preparing'
if (!['preparing', 'open', 'closed'].includes(state)) throw Error('Invalid PORTRAIT_SALE_STATE')
const paymentLink = state === 'open' ? import.meta.env.PORTRAIT_PAYMENT_LINK?.trim() : undefined
if (state === 'open' && !/^https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+$/.test(paymentLink || '')) {
  throw Error('Missing or invalid approved Payment Link')
}
export const sale = {
  paymentLink,
  path: '/dream-portrait/',
  open: state === 'open',
  closed: state === 'closed',
  amount: prices.portrait.JPY.toLocaleString('ja-JP') + '円',
  status: '初回3名限定・' + (state === 'closed' ? '受付終了' : state === 'open' ? '受付中' : '準備中'),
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
  if (lang !== 'ja' && !sale.closed) return lang === 'en' ? 'Coming soon' : '筹备中'
  return {
    ja: sale.status,
    en: sale.closed ? 'Closed' : sale.open ? 'First 3 orders · Open' : 'Coming soon',
    zh: sale.closed ? '首批已截止' : sale.open ? '首批限3人 · 开放订购' : '即将开放',
  }[lang]
}
