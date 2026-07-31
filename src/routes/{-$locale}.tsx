import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'
import { SiteChrome } from '../components/SiteChrome'
import { DEFAULT_LOCALE, isLocale } from '../i18n'

/**
 * Optional-locale layout. Matches `/`, `/en`, and `/de` (plus deeper paths),
 * validates the locale segment, and wraps every page in the shared header +
 * footer via `<SiteChrome />`.
 *
 * English is the default locale and carries no prefix; German lives under
 * `/de`. Invalid segments (e.g. `/fr`) fall back to the English route.
 */
export const Route = createFileRoute('/{-$locale}')({
  beforeLoad: ({ params }) => {
    const { locale } = params
    if (locale && !isLocale(locale)) {
      // Unknown locale prefix → drop it and start over in English.
      throw redirect({ to: '/' as never, replace: true })
    }
    return { locale: locale ?? DEFAULT_LOCALE }
  },
  component: LocaleLayout,
})

function LocaleLayout() {
  return (
    <SiteChrome>
      <Outlet />
    </SiteChrome>
  )
}
