import type { AnchorHTMLAttributes } from 'react'
import { Link } from '@tanstack/react-router'
import { localizedHref, useLocale } from '../i18n'

type LocaleLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string
}

/**
 * `Link` that prefixes its destination with the active locale.
 * Write `to` as a logical path (`/`, `/privacy`); the German build
 * gets `/de/…` automatically.
 */
export function LocaleLink({ to, children, ...rest }: LocaleLinkProps) {
  const locale = useLocale()
  return (
    <Link to={localizedHref(to, locale) as never} {...rest}>
      {children}
    </Link>
  )
}
