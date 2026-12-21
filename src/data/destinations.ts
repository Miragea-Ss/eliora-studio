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
export const destination=(id:keyof typeof catalog,lang:Lang)=>destinations.get(id+'/'+marketFor(lang).currency)
