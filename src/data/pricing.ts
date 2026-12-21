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

import catalog from './catalog.json'
export const prices = Object.fromEntries(Object.entries(catalog).map(([id,p])=>[id,p.price])) as Record<keyof typeof catalog, Record<Currency,number>>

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

// Explicit release policy, independent of the comparison currency.
export function orderMode(id:string, yen:number):'direct'|'consult'|'both' {
  if (id==='bespoke' || yen>=70000) return 'consult'
  const route=catalog[id as keyof typeof catalog]?.route
  return route==='direct'||route==='both'?route:'consult'
}

// After approval and before full delivery the buyer keeps one portrait.
export const partialRefund = { JPY: 'JPY 4,000', USD: 'US$28', CNY: 'CN¥185' } as const
