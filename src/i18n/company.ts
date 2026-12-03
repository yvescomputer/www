/**
 * Facts about the company that don't change between languages: legal entity,
 * address, contact addresses, and the products we list.
 */

export const COMPANY = {
  name: 'Yves Computer Company',
  legalName: 'Yves Computer Company LLC',
  representative: 'Sami Hindi',
  address: ['8 The Green Suite B', 'Dover, Delaware', 'United States of America'],
} as const

export const EMAILS = {
  hello: 'hello@yves.computer',
  legal: 'legal@yves.computer',
  founder: 'sami.hindi@yves.computer',
} as const

export type ProductId = 'shiori' | 'supoclip' | 'akatsuki'

/** Listed in this order on the home page. Blurbs live in the dictionaries. */
export const PRODUCTS: { id: ProductId; name: string; url: string; host: string }[] = [
  { id: 'shiori', name: 'Shiori', url: 'https://www.shiori.ai', host: 'shiori.ai' },
  { id: 'supoclip', name: 'SupoClip', url: 'https://www.supoclip.com', host: 'supoclip.com' },
  { id: 'akatsuki', name: 'Akatsuki', url: 'https://akatsuki.vc', host: 'akatsuki.vc' },
]
