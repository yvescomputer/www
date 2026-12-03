import type { ProductId } from './company'

/**
 * Shape of a single language dictionary. Both `en` and `de` must satisfy this
 * type, so adding a key here forces it to be translated in every locale.
 *
 * `RichText` lets a paragraph contain an inline mailto link by inserting
 * `{ kind: 'email' }` at the right position — rendered as the legal address.
 */

export type RichText = (string | { kind: 'email' })[]

export interface PrivacySection {
  num: string
  heading: string
  body: RichText
}

export interface Translation {
  lang: string
  nav: {
    home: string
    privacy: string
    imprint: string
    contact: string
  }
  meta: {
    siteName: string
    homeTitle: string
    homeDesc: string
    privacyTitle: string
    privacyDesc: string
    imprintTitle: string
    imprintDesc: string
  }
  /** Captions shown while the logo builds itself on the home page. */
  stage: {
    scroll: string
    /** Hero line: `lead` + highlighted word + `trail` (trail carries its own leading space). */
    lead: string
    highlight: string
    trail: string
    productsIntro: string
    products: Record<ProductId, string>
    turtles: string
    inside: string
  }
  /** The inverted section at the bottom of the home page. */
  end: {
    hello: string
    general: string
    legal: string
    founder: string
    rebuild: string
  }
  footer: {
    rights: string
  }
  privacy: {
    eyebrow: string
    title: string
    updated: string
    controller: string
    short: string
    sections: PrivacySection[]
  }
  imprint: {
    eyebrow: string
    title: string
    form: string
    represented: string
    contact: string
    responsible: string
  }
}
