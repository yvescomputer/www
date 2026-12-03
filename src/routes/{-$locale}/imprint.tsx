import { createFileRoute } from '@tanstack/react-router'
import { COMPANY, EMAILS, resolveLocale, translations, useT } from '../../i18n'
import { SiteChrome } from '../../components/SiteChrome'

export const Route = createFileRoute('/{-$locale}/imprint')({
  head: ({ params }) => {
    const t = translations[resolveLocale(params.locale)]
    return {
      meta: [
        { title: t.meta.imprintTitle },
        { name: 'description', content: t.meta.imprintDesc },
      ],
    }
  },
  component: Imprint,
})

function Imprint() {
  const t = useT()
  const address = (
    <>
      {COMPANY.legalName}
      {COMPANY.address.map((line) => (
        <span key={line}>
          <br />
          {line}
        </span>
      ))}
    </>
  )

  return (
    <SiteChrome>
      <main className="legal">
        <div className="wrap">
          <div className="eyebrow">
            <span className="dot" /> {t.imprint.eyebrow}
          </div>
          <h1>{t.imprint.title}</h1>

          <address className="callout imprint-address">{address}</address>
          <p>{t.imprint.form}</p>

          <h2>{t.imprint.represented}</h2>
          <p>{COMPANY.representative}</p>

          <h2>{t.imprint.contact}</h2>
          <p>
            <a className="inline" href={`mailto:${EMAILS.hello}`}>
              {EMAILS.hello}
            </a>
            <br />
            <a className="inline" href={`mailto:${EMAILS.legal}`}>
              {EMAILS.legal}
            </a>
          </p>

          <h2>{t.imprint.responsible}</h2>
          <p>
            {COMPANY.representative}
            <br />
            {COMPANY.address.join(', ')}
          </p>
        </div>
      </main>
    </SiteChrome>
  )
}
