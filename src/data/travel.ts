import type {Lang} from './studio'
import {destination} from './destinations'
export const travelFor=(lang:Lang)=>destination('travel',lang)
