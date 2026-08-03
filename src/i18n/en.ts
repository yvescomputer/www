import type { Translation } from './types'

const EMAIL = 'sami.hindi@yves.computer'

export const en: Translation = {
  lang: 'en',
  nav: {
    home: 'Home',
    privacy: 'Privacy',
    contact: 'Contact',
  },
  meta: {
    siteName: 'Yves Computer Company',
    homeTitle: 'Yves Computer Company — Developer Tools',
    homeDesc: 'A small company building developer tools. First release in 2026.',
    privacyTitle: 'Privacy — Yves Computer Company',
    privacyDesc:
      'We collect anonymous website analytics only — no accounts, no ad tracking, nothing sold.',
  },
  hero: {
    eyebrow: 'Developer tools · est. 2026',
    lead: 'The infrastructure behind',
    highlight: 'autonomous',
    trail: 'software.',
    ctaPrimary: 'Get in touch →',
  },
  footer: {
    tagline: 'We build developer tools.',
    rights: 'All rights reserved.',
  },
  privacy: {
    eyebrow: 'Yves Computer Company',
    title: 'Privacy Policy',
    updated: 'Effective 16 June 2026',
    short:
      'In short: the only thing we collect is anonymous website analytics. No accounts, no forms, no personal data, no ad tracking, and we never sell anything or train on you.',
    sections: [
      {
        num: '01',
        heading: 'What we collect',
        body: [
          "Just privacy-respecting, aggregate website analytics — things like page views, rough region, and browser or device type — so we can see what's useful. It's anonymised and can't reasonably be used to identify you. We don't run accounts, sign-up forms, or waitlists on this site, so there's no personal data for us to store.",
        ],
      },
      {
        num: '02',
        heading: 'Cookies',
        body: [
          "We keep this light and use no advertising or cross-site tracking cookies. If our analytics sets anything at all, it's minimal. You can block cookies in your browser and the site still works exactly the same.",
        ],
      },
      {
        num: '03',
        heading: 'If you email us',
        body: [
          'If you reach out to ',
          { kind: 'email' },
          ", we'll naturally see your message and address — we use them only to reply, and we won't add you to any list.",
        ],
      },
      {
        num: '04',
        heading: 'What we never do',
        body: [
          "We don't sell your data, run third-party ad trackers, or use anything from this site — or anything you send us — to train or fine-tune any model.",
        ],
      },
      {
        num: '05',
        heading: 'Contact & changes',
        body: [
          'Questions, or want us to delete a message you sent us? Email ',
          { kind: 'email' },
          ". If this policy changes, we'll update the date above.",
        ],
      },
    ],
  },
}

export { EMAIL }
