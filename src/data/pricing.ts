import type { Lang } from './studio'

export const currencies = ['JPY', 'USD', 'CNY'] as const
export type Currency = (typeof currencies)[number]
const markets = {
  JP: { currency: 'JPY', locale: 'ja-JP' },
  US: { currency: 'USD', locale: 'en-US' },
  CN: { currency: 'CNY', locale: 'zh-CN' },
} as const
const defaultRegion = { ja: 'JP', en: 'US', zh: 'CN' } as const
export const marketFor = (lang: Lang) => markets[defaultRegion[lang]]

// Independent estimates per market, not exchange rates.
export const prices = {
  portrait: { JPY: 4980, USD: 35, CNY: 230 },
  travel: { JPY: 9800, USD: 65, CNY: 450 },
  wedding: { JPY: 19800, USD: 135, CNY: 900 },
  honeymoon: { JPY: 29800, USD: 200, CNY: 1350 },
  cinema: { JPY: 39800, USD: 265, CNY: 1800 },
  weddingFilm: { JPY: 79800, USD: 535, CNY: 3600 },
  bespoke: { JPY: 150000, USD: 1000, CNY: 6800 },
} satisfies Record<string, Record<Currency, number>>

export function formatPrice(
  plan: { price: Record<Currency, number>; from?: boolean },
  lang: Lang,
  currency: Currency,
) {
  if(lang==='ja' && currency==='JPY') return plan.price.JPY.toLocaleString('ja-JP') + '円' + (plan.from ? '〜' : '')
  const amount = new Intl.NumberFormat(marketFor(lang).locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
    .formatToParts(plan.price[currency])
    .map((part) => (part.type === 'currency' ? { JPY: 'JP¥', USD: 'US$', CNY: 'CN¥' }[currency] : part.value))
    .join('')
  if (!plan.from) return amount
  return lang === 'en' ? 'From ' + amount : amount + (lang === 'ja' ? '〜' : ' 起')
}

// Routing follows the product, independent of display currency.
export function orderMode(id: string, yen: number) {
  if (id === 'bespoke' || yen >= 70000) return 'consult'
  if (yen <= 10000) return 'direct'
  if (yen <= 30000 || id === 'cinema') return 'both'
  return 'consult'
}

// After approval and before full delivery the buyer keeps one portrait.
export const partialRefund = { JPY: 'JPY 4,000', USD: 'US$28', CNY: 'CN¥185' } as const
