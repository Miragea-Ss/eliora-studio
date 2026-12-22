import filmLinks from './film-checkouts.json'
import catalog from './catalog.json'
import {marketFor,orderMode} from './pricing'
import type {Lang} from './studio'
const destinations = new Map<string,string>()
const used=new Set<string>()
for(const [id,plan] of Object.entries(catalog)){
  for(const [currency,key] of Object.entries(plan.links)){
    const value=process.env[key]?.trim()
    if(!value)continue
    if(orderMode(id,plan.price.JPY)==='consult' || used.has(value) || !/^https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+$/.test(value))throw Error('Invalid checkout configuration: '+key)
    used.add(value)
    destinations.set(id+'/'+currency,value)
  }
}
// V3.1 public links are pinned to their verified market and amount.
// Never fall back to an earlier CINEMA_PAYMENT_LINK_* deployment variable.
for(const {plan,currency,amount,url} of filmLinks){
  if((plan!=='cinema' && plan!=='weddingFilm') || (currency!=='JPY' && currency!=='USD' && currency!=='CNY')) throw Error('Unknown film market')
  const key=plan+'/'+currency
  const units=currency==='JPY'?1:100
  if(catalog[plan].price[currency]*units!==amount || destinations.has(key) || used.has(url) || !/^https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+$/.test(url)) throw Error('Invalid film checkout: '+key)
  destinations.set(key,url)
  used.add(url)
}
if(filmLinks.length!==6) throw Error('Incomplete film checkouts')
export const destination=(id:keyof typeof catalog,lang:Lang)=>destinations.get(id+'/'+marketFor(lang).currency)
