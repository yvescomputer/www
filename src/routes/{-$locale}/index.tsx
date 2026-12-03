import { createFileRoute } from '@tanstack/react-router'
import { COMPANY, EMAILS, resolveLocale, translations, useT } from '../../i18n'
import { PixelStage } from '../../components/PixelStage'
import { LocaleLink } from '../../components/LocaleLink'
import { LangSwitcher } from '../../components/LangSwitcher'

export const Route = createFileRoute('/{-$locale}/')({
  head: ({ params }) => {
    const t = translations[resolveLocale(params.locale)]
    return {
      meta: [
        { title: t.meta.homeTitle },
        { name: 'description', content: t.meta.homeDesc },
      ],
    }
  },
  component: Home,
})

function Home() {
  const t = useT()
  const year = new Date().getFullYear()

  const rebuild = () =>
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    })

  return (
    <main className="home">
      <h1 className="sr-only">{COMPANY.name}</h1>

      <PixelStage />

      {/* the pixel, from the inside */}
      <section className="end" aria-label={t.nav.contact}>
        <div className="end-in">
          <p className="end-hello">{t.end.hello}</p>
          <a className="end-mail" href={`mailto:${EMAILS.hello}`}>
            {EMAILS.hello}
          </a>

          <dl className="end-list">
            <dt>{t.end.general}</dt>
            <dd>
              <a href={`mailto:${EMAILS.hello}`}>{EMAILS.hello}</a>
            </dd>
            <dt>{t.end.legal}</dt>
            <dd>
              <a href={`mailto:${EMAILS.legal}`}>{EMAILS.legal}</a>
            </dd>
            <dt>{t.end.founder}</dt>
            <dd>
              <a href={`mailto:${EMAILS.founder}`}>{EMAILS.founder}</a>
            </dd>
          </dl>

          <address className="end-address">
            {COMPANY.legalName}
            {COMPANY.address.map((line) => (
              <span key={line}>
                <br />
                {line}
              </span>
            ))}
          </address>

          <button type="button" className="rebuild" onClick={rebuild}>
            {t.end.rebuild}
          </button>
        </div>

        <footer className="end-foot">
          <span>
            © {year} {COMPANY.legalName}
          </span>
          <nav aria-label="Legal">
            <LocaleLink to="/privacy">{t.nav.privacy}</LocaleLink>
            <LocaleLink to="/imprint">{t.nav.imprint}</LocaleLink>
          </nav>
          <LangSwitcher />
        </footer>
      </section>
    </main>
  )
}
