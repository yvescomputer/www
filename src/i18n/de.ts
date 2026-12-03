import type { Translation } from './types'

export const de: Translation = {
  lang: 'de',
  nav: {
    home: 'Start',
    privacy: 'Datenschutz',
    imprint: 'Impressum',
    contact: 'Kontakt',
  },
  meta: {
    siteName: 'Yves Computer Company',
    homeTitle: 'Yves Computer Company',
    homeDesc: 'Wir machen Shiori, SupoClip und Akatsuki: Software, die Menschen jeden Tag nutzen.',
    privacyTitle: 'Datenschutz — Yves Computer Company',
    privacyDesc:
      'Wir erheben ausschließlich anonyme Website-Analytics — keine Konten, kein Ad-Tracking, nichts wird verkauft.',
    imprintTitle: 'Impressum — Yves Computer Company',
    imprintDesc: 'Rechtliche Angaben zur Yves Computer Company LLC.',
  },
  stage: {
    scroll: 'scrollen',
    lead: 'Wir bauen Software, die Menschen jeden Tag',
    highlight: 'nutzen',
    trail: '.',
    productsIntro: 'Was wir bisher gebaut haben:',
    products: {
      shiori: 'Jedes KI-Modell, ein Chat.',
      supoclip: 'Lange Videos rein, kurze Clips raus.',
      akatsuki: 'E-Mail im Tempo deiner Tastatur.',
    },
    turtles: 'Ys, bis ganz nach unten.',
    inside: 'Jetzt bist du im Pixel.',
  },
  end: {
    hello: 'Sag hallo.',
    general: 'Allgemein',
    legal: 'Rechtliches',
    founder: 'Gründer',
    rebuild: 'Nochmal bauen ↑',
  },
  footer: {
    rights: 'Alle Rechte vorbehalten.',
  },
  imprint: {
    eyebrow: 'Yves Computer Company',
    title: 'Impressum',
    form: 'Limited Liability Company (LLC) nach dem Recht des US-Bundesstaates Delaware.',
    represented: 'Vertreten durch',
    contact: 'Kontakt',
    responsible: 'Verantwortlich für den Inhalt',
  },
  privacy: {
    eyebrow: 'Yves Computer Company',
    title: 'Datenschutzerklärung',
    updated: 'Gültig ab 3. Dezember 2026',
    controller: 'Verantwortlicher',
    short:
      'Kurz gesagt: Das Einzige, was wir erheben, sind anonyme Website-Analytics. Keine Konten, keine Formulare, keine persönlichen Daten, kein Ad-Tracking, und wir verkaufen oder trainieren nie etwas.',
    sections: [
      {
        num: '01',
        heading: 'Was wir erheben',
        body: [
          'Nur datenschutzfreundliche, aggregierte Website-Analytics — Dinge wie Seitenaufrufe, grobe Region sowie Browser- oder Gerätetyp — damit wir sehen, was nützlich ist. Alles ist anonymisiert und lässt sich vernünftig nicht zur Identifizierung nutzen. Wir betreiben auf dieser Website keine Konten, Anmeldeformulare oder Wartelisten, sodass es keine persönlichen Daten gibt, die wir speichern könnten.',
        ],
      },
      {
        num: '02',
        heading: 'Cookies',
        body: [
          'Wir halten es leicht und verwenden keine Werbe- oder seitenübergreifenden Tracking-Cookies. Falls unsere Analytics überhaupt etwas setzt, ist es minimal. Du kannst Cookies in deinem Browser blockieren, und die Website funktioniert danach genauso.',
        ],
      },
      {
        num: '03',
        heading: 'Wenn du uns schreibst',
        body: [
          'Wenn du dich an ',
          { kind: 'email' },
          ' wendest, sehen wir natürlich deine Nachricht und deine Adresse — wir nutzen sie nur, um zu antworten, und wir nehmen dich in keine Liste auf.',
        ],
      },
      {
        num: '04',
        heading: 'Was wir nie tun',
        body: [
          'Wir verkaufen keine Daten, schalten keine Drittanbieter-Werbe-Tracker und nutzen nichts von dieser Website — und nichts, was du uns schickst — um ein Modell zu trainieren oder zu fine-tunen.',
        ],
      },
      {
        num: '05',
        heading: 'Kontakt & Änderungen',
        body: [
          'Fragen, oder möchtest du, dass wir eine Nachricht von dir löschen? Schreib an ',
          { kind: 'email' },
          '. Wenn sich diese Richtlinie ändert, aktualisieren wir das Datum oben.',
        ],
      },
    ],
  },
}

