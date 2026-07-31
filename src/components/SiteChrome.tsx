import type { ReactNode } from 'react'
import { Logo, Ymark } from './Logo'
import { LocaleLink } from './LocaleLink'
import { LangSwitcher } from './LangSwitcher'
import { CONTACT_EMAIL, useT } from '../i18n'

/**
 * Shared header + footer wrapped around each page's content. Rendered once by
 * the locale layout route, so individual pages stay focused on their sections.
 */
export function SiteChrome({ children }: Readonly<{ children: ReactNode }>) {
  const t = useT()
  const year = new Date().getFullYear()

  return (
    <>
      <header className="topbar">
        <div className="wrap row">
          <LocaleLink to="/" className="brand">
            <span className="mk">
              <Ymark size={22} />
            </span>
            yves computer
          </LocaleLink>
          <span className="sp" />
          <nav className="nav-links hide-sm" aria-label="Primary">
            <LocaleLink to="/privacy" className="nav">
              {t.nav.privacy}
            </LocaleLink>
            <a className="nav" href={`mailto:${CONTACT_EMAIL}`}>
              {t.nav.contact}
            </a>
          </nav>
          <LangSwitcher />
        </div>
      </header>

      {children}

      <footer className="footer">
        <div className="wrap">
          <div className="foot-grid">
            <div className="foot-brand">
              <Logo size={22} />
              <p className="foot-tag">{t.footer.tagline}</p>
            </div>
            <nav className="foot-nav" aria-label="Footer">
              <LocaleLink to="/">{t.nav.home}</LocaleLink>
              <LocaleLink to="/privacy">{t.nav.privacy}</LocaleLink>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </nav>
          </div>
          <div className="foot-bottom">
            <span className="copy">© {year} Yves Computer Company · {t.footer.rights}</span>
            <span className="sp" />
            <LangSwitcher />
          </div>
        </div>
      </footer>
    </>
  )
}
