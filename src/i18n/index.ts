import { useRouterState } from '@tanstack/react-router'
import { en } from './en'
import { de } from './de'
import type { Translation } from './types'

/** Supported locales, in the order they appear in the switcher. */
export const LOCALES = ['en', 'de'] as const
export type Locale = (typeof LOCALES)[number]

/** Locale used when the URL carries no locale prefix (e.g. `/`, `/privacy`). */
export const DEFAULT_LOCALE: Locale = 'en'

export const CONTACT_EMAIL = 'sami.hindi@yves.computer'

export const translations: Record<Locale, Translation> = { en, de }

export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === 'string' && (LOCALES as readonly string[]).includes(value)
  )
}

/** Resolve a locale from any string|undefined (params, pathname segment, …). */
export function resolveLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE
}

/**
 * Re-prefix a path with a locale. Strips any existing locale segment first, so
 * it works on both logical paths (`/privacy`) and real locations (`/de/privacy`).
 *
 *   localizedHref('/privacy', 'en') -> '/privacy'
 *   localizedHref('/privacy', 'de') -> '/de/privacy'
 *   localizedHref('/',    'de') -> '/de'
 */
export function localizedHref(path: string, locale: Locale): string {
  const parts = path.split('/').filter(Boolean)
  if (parts[0] && isLocale(parts[0])) parts.shift()
  const rest = parts.join('/')
  if (locale === DEFAULT_LOCALE) return '/' + rest
  return '/' + locale + (rest ? '/' + rest : '')
}

/** Current locale, derived from the active URL so it works during SSR. */
export function useLocale(): Locale {
  return useRouterState({
    select: (s) => resolveLocale(s.location.pathname.split('/')[1]),
  })
}

/** Current translation dictionary for the active locale. */
export function useT(): Translation {
  return translations[useLocale()]
}
