import type { Translation } from './types'

export const en: Translation = {
  lang: 'en',
  nav: {
    home: 'Home',
    privacy: 'Privacy',
    imprint: 'Imprint',
    contact: 'Contact',
  },
  meta: {
    siteName: 'Yves Computer Company',
    homeTitle: 'Yves Computer Company',
    homeDesc: 'We make Shiori, SupoClip and Akatsuki: software people use every day.',
    privacyTitle: 'Privacy — Yves Computer Company',
    privacyDesc:
      'We collect anonymous website analytics only — no accounts, no ad tracking, nothing sold.',
    imprintTitle: 'Imprint — Yves Computer Company',
    imprintDesc: 'Legal details for Yves Computer Company LLC.',
  },
  stage: {
    scroll: 'scroll',
    lead: 'We make software people',
    highlight: 'use',
    trail: ' every day.',
    productsIntro: "What we've built so far:",
    products: {
      shiori: 'Every AI model, one chat.',
      supoclip: 'Long videos in, short clips out.',
      akatsuki: 'Email at the speed of your keyboard.',
    },
    turtles: "It's Ys all the way down.",
    inside: "You're inside the pixel now.",
  },
  end: {
    hello: 'Say hello.',
    general: 'General',
    legal: 'Legal',
    founder: 'Founder',
    rebuild: 'Build it again ↑',
  },
  footer: {
    rights: 'All rights reserved.',
  },
  imprint: {
    eyebrow: 'Yves Computer Company',
    title: 'Imprint',
    form: 'Limited liability company organised under the laws of the State of Delaware, USA.',
    represented: 'Represented by',
    contact: 'Contact',
    responsible: 'Responsible for content',
  },
  privacy: {
    eyebrow: 'Yves Computer Company',
    title: 'Privacy Policy',
    updated: 'Effective 3 December 2026',
    controller: 'Controller',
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

