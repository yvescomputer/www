import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { resolveLocale, translations, useT, CONTACT_EMAIL } from '../../i18n'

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

const GLYPHS = 'ABCDEFGHKLMNPRSTUVXYZ#$%&*+<>/\\=?@01'

function Home() {
  const t = useT()
  const word = t.hero.highlight
  const [lit, setLit] = useState(false)
  const [text, setText] = useState(word)

  useEffect(() => setText(word), [word])

  // while lit, scramble the highlight word through random glyphs
  useEffect(() => {
    if (!lit) {
      setText(word)
      return
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setText(word)
      return
    }
    const id = setInterval(() => {
      setText(
        word
          .split('')
          .map((ch) =>
            ch === ' '
              ? ch
              : Math.random() < 0.55
                ? ch
                : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          )
          .join(''),
      )
    }, 55)
    return () => clearInterval(id)
  }, [lit, word])

  return (
    <>
      <div className={`blackout-veil${lit ? ' is-on' : ''}`} aria-hidden="true" />

      <main className="page">
        {/* ---------------- hero ---------------- */}
        <section className="hero">
          <div className="wrap">
            <div className="eyebrow">
              <span className="dot" /> {t.hero.eyebrow}
            </div>

            <h1>
              {t.hero.lead}{' '}
              <span
                className={`t-hl${lit ? ' is-lit' : ''}`}
                tabIndex={0}
                onMouseEnter={() => setLit(true)}
                onMouseLeave={() => setLit(false)}
                onFocus={() => setLit(true)}
                onBlur={() => setLit(false)}
                onTouchStart={() => setLit(true)}
                onTouchEnd={() => setLit(false)}
              >
                {text}
              </span>{' '}
              {t.hero.trail}
            </h1>

            <div className="cta">
              <a className="go" href={`mailto:${CONTACT_EMAIL}?subject=Hello`}>
                {t.hero.ctaPrimary}
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
