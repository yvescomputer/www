/**
 * Shape of a single language dictionary. Both `en` and `de` must satisfy this
 * type, so adding a key here forces it to be translated in every locale.
 *
 * `RichText` lets a paragraph contain an inline mailto link by inserting
 * `{ kind: 'email' }` at the right position — rendered as the contact address.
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
    contact: string
  }
  meta: {
    siteName: string
    homeTitle: string
    homeDesc: string
    privacyTitle: string
    privacyDesc: string
  }
  hero: {
    eyebrow: string
    lead: string
    highlight: string
    trail: string
    ctaPrimary: string
  }
  footer: {
    tagline: string
    rights: string
  }
  privacy: {
    eyebrow: string
    title: string
    updated: string
    short: string
    sections: PrivacySection[]
  }
}
