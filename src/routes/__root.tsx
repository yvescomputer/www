import type { ReactNode } from 'react'
import {
  Outlet,
  createRootRoute,
  HeadContent,
  Scripts,
  useRouterState,
} from '@tanstack/react-router'
import { resolveLocale } from '../i18n'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'color-scheme', content: 'light dark' },
      { title: 'Yves Computer Company' },
      {
        name: 'description',
        content:
          'We make Shiori, SupoClip and Akatsuki: software people use every day.',
      },
    ],
    links: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
  }),
  component: RootComponent,
})

function RootComponent() {
  // lang follows the active URL so /de/… renders with lang="de" (SSR-safe).
  const lang = useRouterState({
    select: (s) => resolveLocale(s.location.pathname.split('/')[1]),
  })

  return (
    <RootDocument lang={lang}>
      <Outlet />
    </RootDocument>
  )
}

function RootDocument({
  lang,
  children,
}: Readonly<{ lang: string; children: ReactNode }>) {
  return (
    <html lang={lang}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
