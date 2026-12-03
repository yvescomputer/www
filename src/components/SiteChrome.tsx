import type { ReactNode } from 'react'
import { Logo, Ymark } from './Logo'
import { LocaleLink } from './LocaleLink'
import { LangSwitcher } from './LangSwitcher'
import { COMPANY, EMAILS, useT } from '../i18n'

/**
 * Header + footer for the plain text pages (privacy, imprint). The home page
 * is a full-bleed scroll piece and doesn't use this.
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
            <LocaleLink to="/imprint" className="nav">
              {t.nav.imprint}
            </LocaleLink>
            <a className="nav" href={`mailto:${EMAILS.hello}`}>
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
              <address className="foot-tag">
                {COMPANY.legalName}
                {COMPANY.address.map((line) => (
                  <span key={line}>
                    <br />
                    {line}
                  </span>
                ))}
              </address>
            </div>
            <nav className="foot-nav" aria-label="Footer">
              <LocaleLink to="/">{t.nav.home}</LocaleLink>
              <LocaleLink to="/privacy">{t.nav.privacy}</LocaleLink>
              <LocaleLink to="/imprint">{t.nav.imprint}</LocaleLink>
              <a href={`mailto:${EMAILS.hello}`}>{EMAILS.hello}</a>
            </nav>
          </div>
          <div className="foot-bottom">
            <span className="copy">
              © {year} {COMPANY.legalName} · {t.footer.rights}
            </span>
            <span className="sp" />
            <LangSwitcher />
          </div>
        </div>
      </footer>
    </>
  )
}
