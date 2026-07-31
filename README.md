# Yves Computer Company

Marketing site for **Yves Computer Company**, a small **developer-tools
company**. Built with **TanStack Start** (React + Vite, file-based routing, SSR).

> Tagline: **We build tools that ship.**

The company is **pre-product**: no tools have shipped yet, so the home page is
deliberately minimal — headline plus a contact band, nothing else. When the
first tool ships, add a `/tools` route and a `tools` block to the dictionaries
in `src/i18n/`.

Languages: **English** (default) and **German** (`/de`).

---

## Stack

- **Framework:** [TanStack Start](https://tanstack.com/start) (React 19, Vite, SSR)
- **Routing:** TanStack Router — file-based, in `src/routes/`
- **i18n:** path-based, via TanStack Router's optional `{-$locale}` segment
- **Language:** TypeScript
- **Styling:** one hand-written stylesheet, `src/styles.css` (no UI kit)
- **Font:** [Departure Mono](https://departuremono.com) v1.500 — self-hosted in `public/fonts/`

## Getting started

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # production build
```

## Internationalization (i18n)

Two locales only, for now:

| locale | prefix | example              |
|--------|--------|----------------------|
| en     | _none_ | `/`, `/privacy`      |
| de     | `/de`  | `/de`, `/de/privacy` |

- English is the **default** locale and carries **no** prefix.
- German lives under **`/de`**.
- The locale is an **optional path segment** (`{-$locale}`), validated in the
  layout route's `beforeLoad`. Unknown prefixes fall back to English.
- `<html lang>` follows the active URL (SSR-safe).

### Adding / editing translations

All copy lives in `src/i18n/`:

```
src/i18n/
  types.ts   Translation shape (both locales must satisfy this)
  en.ts      English dictionary
  de.ts      German dictionary
  index.ts   LOCALES, helpers (useLocale, useT, localizedHref, …)
```

To **add a locale**: add its code to `LOCALES` in `src/i18n/index.ts`, create a
dictionary that satisfies `Translation`, register it in `translations`, and the
`{-$locale}` routes pick it up automatically.

In components:

```tsx
const t = useT()          // current dictionary
const locale = useLocale() // 'en' | 'de'
```

Links should use `<LocaleLink to="/privacy" />` so they get the right prefix;
the language toggle is `<LangSwitcher />`.

## Project structure

```
public/fonts/              Departure Mono (woff2 + woff) + license
src/
  components/
    Logo.tsx               pixel-Y mark + wordmark lockup
    LocaleLink.tsx         <Link> that prefixes its `to` with the active locale
    LangSwitcher.tsx       EN / DE toggle (preserves the current path)
    SiteChrome.tsx         shared header + footer (rendered by the layout route)
  i18n/                    dictionaries + helpers (see above)
  routes/
    __root.tsx             <html> shell, <head>, global styles, dynamic lang
    {-$locale}.tsx         locale layout: validates locale, wraps pages in chrome
    {-$locale}/
      index.tsx            home (hero · contact band)
      privacy.tsx          /privacy — short, honest privacy policy
  router.tsx               router factory
  styles.css               design tokens + all component styles
vite.config.ts
```

`src/routeTree.gen.ts` is generated automatically on first `dev`/`build` — do not edit.

## Pages

- **`/`** (`/de`) — home.
- **`/privacy`** (`/de/privacy`) — privacy policy.

## Content / contact

- Contact (all): `sami.hindi@yves.computer`
- Founded: 2026 · remote-first · pre-product

## Design direction — "Mono"

Monochrome, restrained, developer-grade. Departure Mono is the only typeface, so
the identity comes from color, spacing, rhythm, and one signature moment — not
type pairing.

### Color tokens (`src/styles.css`)

Light is the default; dark is applied automatically via `prefers-color-scheme`.

| token        | light       | dark        | role                              |
|--------------|-------------|-------------|-----------------------------------|
| `--bg`       | `#f4f3f0`   | `#0c0d0f`   | page background                   |
| `--bg-2`     | `#ebeae5`   | `#141619`   | alt bands / panels                |
| `--fg`       | `#15161a`   | `#ececed`   | text **and the logo**             |
| `--muted`    | `#74767d`   | `#797c84`   | secondary text                    |
| `--accent`   | `#000000`   | `#ffffff`   | the one "bright" — caret, links   |
| `--border`   | `#e2e1db`   | `#23262d`   | rules                             |

There is **no chromatic accent** — the brand is intentionally black/white only.

### Hero signature

Hovering/focusing the highlighted word ("ship" / "liefern") blacks out the whole
page; only that word survives, in white. Monospace keeps each glyph one cell
wide, so the scramble never shifts layout. Respects `prefers-reduced-motion`.

## License

Departure Mono is licensed under its own terms — see
`public/fonts/DepartureMono-LICENSE.txt`. Site code is private to Yves Computer Company.
