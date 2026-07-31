import { useRouterState } from '@tanstack/react-router'
import { LOCALES, localizedHref, useLocale } from '../i18n'

/**
 * EN / DE toggle. Preserves the current path, only swapping the locale prefix.
 * The active locale is plain text; the other is a link, so it stays a single,
 * keyboard-reachable control.
 */
export function LangSwitcher() {
  const current = useLocale()
  const pathname = useRouterState({ select: (s) => s.location.pathname })

  return (
    <span className="lang" aria-label="Language">
      {LOCALES.map((loc, i) => {
        const active = loc === current
        return (
          <span key={loc} className="lang-item">
            {i > 0 && <span className="lang-sep" aria-hidden="true">/</span>}
            {active ? (
              <span className="lang-cur">{loc.toUpperCase()}</span>
            ) : (
              <a href={localizedHref(pathname, loc)}>{loc.toUpperCase()}</a>
            )}
          </span>
        )
      })}
    </span>
  )
}
