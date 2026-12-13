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
  portrait: { JPY: 4980, USD: 39, CNY: 239 },
  travel: { JPY: 9800, USD: 79, CNY: 499 },
  wedding: { JPY: 19800, USD: 149, CNY: 999 },
  honeymoon: { JPY: 29800, USD: 229, CNY: 1499 },
  cinema: { JPY: 39800, USD: 299, CNY: 1999 },
  weddingFilm: { JPY: 79800, USD: 599, CNY: 3999 },
  bespoke: { JPY: 150000, USD: 1099, CNY: 7999 },
} satisfies Record<string, Record<Currency, number>>

export function formatPrice(
  plan: { price: Record<Currency, number>; from?: boolean },
  lang: Lang,
  currency: Currency,
) {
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
