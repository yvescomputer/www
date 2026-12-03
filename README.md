# Yves Computer Company

Company site for **Yves Computer Company LLC**, the company behind
[Shiori](https://www.shiori.ai), [SupoClip](https://www.supoclip.com) and
[Akatsuki](https://akatsuki.vc). Built with **TanStack Start** (React + Vite,
file-based routing, SSR).

The home page is not a landing page; nothing is sold here. It is one long
scroll piece that builds the pixel-Y logo (see "Home page" below), ending in
the contact and legal details.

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
    PixelStage.tsx         the scroll-built logo: canvas renderer, timeline, captions, HUD
    SiteChrome.tsx         header + footer for the privacy and imprint pages
  i18n/                    dictionaries + helpers (see above)
  routes/
    __root.tsx             <html> shell, <head>, global styles, dynamic lang
    {-$locale}.tsx         locale layout: validates locale, wraps pages in chrome
    {-$locale}/
      index.tsx            home (PixelStage · inverted contact section)
      privacy.tsx          /privacy — short, honest privacy policy
      imprint.tsx          /imprint — legal entity, address, representative
  router.tsx               router factory
  styles.css               design tokens + all component styles
vite.config.ts
```

`src/routeTree.gen.ts` is generated automatically on first `dev`/`build` — do not edit.

## Pages

- **`/`** (`/de`) — home.
- **`/privacy`** (`/de/privacy`) — privacy policy.
- **`/imprint`** (`/de/imprint`) — imprint / Impressum.

## Content / contact

Company facts (legal name, address, emails, product list) live in
`src/i18n/company.ts`; product blurbs are translated in the dictionaries.

- Legal entity: Yves Computer Company LLC (Delaware), 8 The Green Suite B, Dover, Delaware, USA
- `hello@yves.computer` general · `legal@yves.computer` privacy/legal · `sami.hindi@yves.computer` founder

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

## Home page — the pixel

`src/components/PixelStage.tsx`. A sticky, full-screen canvas inside a tall
track; scroll position (in "screens", `u`, eased toward the target) scrubs a
fixed timeline, so scrolling up plays it backwards:

1. one pixel blinks in the centre, nothing else on screen
2. the other six pixels of the Y pop in; the wordmark types itself out
3. every pixel carves itself into a Y: 7 → 49 → 343 pixels (hero line)
4. product list
5. the camera zooms into the centre, Ys carving as it goes ("Ys all the way down")
6. carving stops and the centre pixel, the one that blinked first, fills the
   screen, which hands off to the inverted contact/legal section

Text over the canvas is white with `mix-blend-mode: difference`, so it reads on
both bg and pixels in light and dark. The HUD shows how many pixels are on
screen and the zoom factor. Timings live in the constants at the top of the
file. With `prefers-reduced-motion` there is no zoom or easing; the screen
fades to the pixel colour instead.

Extras, also in `PixelStage.tsx`:

- **Impatient pixel:** if nobody scrolls for 8 s, the first pixel hops (squash
  and stretch), then goes back to blinking. Repeats every 9–15 s while idle.
- **Products live in pixels:** each product owns one pixel of the big Y
  (`PRODUCT_PIXEL`: Shiori top-left, SupoClip top-right, Akatsuki bottom of the
  stem). Hovering or focusing a product blinks it, about twice a second.
- **CRT slip:** scrolling faster than about 2.5 screens/s slides random rows
  sideways (wrapping around), with the odd inverted scan line at high speed; it
  settles as the easing catches up.
- **Favicon:** the tab icon builds along: 1 → 7 pixels, then the 49-pixel Y of
  Ys, then one solid pixel at the end. Restored when you leave the page.

The hop and the CRT slip are off with `prefers-reduced-motion`.

The hero's highlighted word ("use" / "nutzen") keeps the old signature:
hovering blacks out the page and only the word survives, scrambling.

## License

Departure Mono is licensed under its own terms — see
`public/fonts/DepartureMono-LICENSE.txt`. Site code is private to Yves Computer Company.
