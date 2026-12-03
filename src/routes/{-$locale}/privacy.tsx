import type { ReactNode } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { COMPANY, EMAILS, resolveLocale, translations, useT } from '../../i18n'
import { SiteChrome } from '../../components/SiteChrome'
import type { RichText } from '../../i18n/types'

export const Route = createFileRoute('/{-$locale}/privacy')({
  head: ({ params }) => {
    const t = translations[resolveLocale(params.locale)]
    return {
      meta: [
        { title: t.meta.privacyTitle },
        { name: 'description', content: t.meta.privacyDesc },
      ],
    }
  },
  component: Privacy,
})

/** Render a rich paragraph, turning `{ kind: 'email' }` into a mailto link. */
function Rich({ parts }: Readonly<{ parts: RichText }>) {
  const nodes: ReactNode[] = parts.map((part, i) => {
    if (typeof part === 'string') return <span key={i}>{part}</span>
    return (
      <a key={i} className="inline" href={`mailto:${EMAILS.legal}`}>
        {EMAILS.legal}
      </a>
    )
  })
  return <>{nodes}</>
}

function Privacy() {
  const t = useT()

  return (
    <SiteChrome>
    <main className="legal">
      <div className="wrap">
        <div className="eyebrow">
          <span className="dot" /> {t.privacy.eyebrow}
        </div>
        <h1>{t.privacy.title}</h1>
        <p className="updated">{t.privacy.updated}</p>

        <p className="controller">
          <span className="label">{t.privacy.controller}</span>
          {COMPANY.legalName}, {COMPANY.address.join(', ')} ·{' '}
          <a className="inline" href={`mailto:${EMAILS.legal}`}>
            {EMAILS.legal}
          </a>
        </p>

        <div className="callout">
          <strong>{t.privacy.short}</strong>
        </div>

        {t.privacy.sections.map((s) => (
          <section key={s.num}>
            <h2>
              <span className="num">{s.num}</span>
              {s.heading}
            </h2>
            <p>
              <Rich parts={s.body} />
            </p>
          </section>
        ))}
      </div>
    </main>
    </SiteChrome>
  )
}
