import { useEffect, useRef, useState } from 'react'
import { LangSwitcher } from './LangSwitcher'
import { COMPANY, PRODUCTS, useT } from '../i18n'
import type { ProductId } from '../i18n/company'

/* ============================================================
   The home page is one long scroll that builds the logo:

   1. a single pixel blinks in the middle of the screen
   2. the other six pixels of the Y pop in, one at a time
   3. every pixel carves itself into a Y (7 → 49 → 343 pixels)
   4. the camera zooms into the centre; the Ys keep carving as it goes
   5. it stops carving, and the centre pixel, the same one
      that blinked at the start, grows until it fills the screen

   Extras: the first pixel gets impatient and hops if nobody scrolls; each
   product lives in one pixel of the Y, which blinks when you hover it;
   scrolling fast makes rows slip sideways like a CRT losing sync; and the
   tab's favicon builds along with the page.

   All of it is scrubbed by scroll position (with a little easing), so
   scrolling back up plays it in reverse. Everything is measured in
   "screens" of scroll, `u`, from 0 to TOTAL.
   ============================================================ */

/** The Y on its 5×5 grid, in build order: centre first, then down, then out. */
const Y_ORDER: readonly (readonly [number, number])[] = [
  [2, 2],
  [2, 3],
  [2, 4],
  [1, 1],
  [3, 1],
  [0, 0],
  [4, 0],
]
const IN_Y = new Uint8Array(25)
for (const [x, y] of Y_ORDER) IN_Y[y * 5 + x] = 1

const TOTAL = 10.6
/** When each of the seven pixels appears (the first is there from the start). */
const BUILD_AT = [0, 0.35, 0.57, 0.79, 1.01, 1.23, 1.45]
const POP = 0.16
const WORD: [number, number] = [1.75, 2.35]
const CARVES: [number, number][] = [
  [3.0, 4.0],
  [4.9, 5.9],
]
const ZOOM: [number, number] = [7.2, 10.2]
/** log5 of the final magnification. */
const ZOOM_LEVELS = 7.6
/** How many more carve levels follow the zoom before it stops and the pixel takes over. */
const ZOOM_CARVES = 3
/** How spread out in time the carving of sibling pixels is (ripples out from the centre). */
const SPREAD = 0.8

/** Caption visibility: fades in a→b, holds b→c, fades out c→d. */
type Window = readonly [number, number, number, number]
const SCENES = {
  word: [1.6, 1.75, 2.6, 2.85],
  hero: [3.1, 3.4, 4.5, 4.8],
  products: [5.2, 5.5, 6.8, 7.1],
  turtles: [7.6, 7.9, 8.7, 9.0],
  inside: [9.4, 9.7, Infinity, Infinity],
} satisfies Record<string, Window>
type SceneId = keyof typeof SCENES

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const smooth = (t: number) => t * t * (3 - 2 * t)
const easeOutBack = (t: number) => 1 + 2.70158 * (t - 1) ** 3 + 1.70158 * (t - 1) ** 2

function sceneOpacity(u: number, [a, b, c, d]: Window) {
  if (u < b) return u <= a ? 0 : (u - a) / (b - a)
  if (u <= c) return 1
  return u >= d ? 0 : (d - u) / (d - c)
}

/** Deterministic 0..1 noise from an integer. */
function hash01(n: number) {
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b)
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}

/** Logo size in CSS px for a viewport. */
function logoSize(W: number, H: number) {
  return Math.max(100, Math.floor(Math.min(W * 0.42, H * 0.36, 375) / 25) * 25)
}

/** Which pixel of the big Y (index into Y_ORDER) each product lives in. */
const PRODUCT_PIXEL: Record<ProductId, number> = { shiori: 5, supoclip: 6, akatsuki: 2 }

interface Frame {
  pixels: number
  zoom: number
  detail: number
}

/** Squash and stretch of the first pixel while it hops; `dy` is in pixel heights. */
interface Pose {
  dy: number
  sx: number
  sy: number
}

/** Things that aren't driven by scroll position. */
interface Fx {
  /** Index into Y_ORDER of a pixel to leave out (product hover blink), or -1. */
  hide: number
  hop: Pose | null
}

/** Pose of the first pixel `ms` into a hop sequence; `hops` are jump heights. Null once done. */
function hopPose(hops: number[], ms: number): Pose | null {
  let t = ms
  for (let i = 0; i < hops.length; i++) {
    const h = hops[i]
    const crouch = i === 0 ? 150 : 70
    const air = 240 + 170 * h
    const land = 130
    if (t < crouch) {
      const q = smooth(t / crouch)
      return { dy: 0, sx: 1 + 0.25 * q, sy: 1 - 0.3 * q }
    }
    t -= crouch
    if (t < air) {
      const p = t / air
      const k = (2 * p - 1) ** 2 // 1 at take-off and landing, 0 at the top
      return { dy: h * 1.3 * 4 * p * (1 - p), sx: 1 - 0.18 * k, sy: 1 + 0.28 * k }
    }
    t -= air
    if (t < land) {
      const q = (1 - t / land) ** 2 * Math.min(1, h)
      return { dy: 0, sx: 1 + 0.32 * q, sy: 1 - 0.36 * q }
    }
    t -= land
  }
  return null
}

/** Slip random horizontal bands sideways (wrapping around), with the odd inverted line. */
function glitch(ctx: CanvasRenderingContext2D, buf: HTMLCanvasElement, g: number, dpr: number) {
  const DW = ctx.canvas.width
  const DH = ctx.canvas.height
  if (buf.width !== DW || buf.height !== DH) {
    buf.width = DW
    buf.height = DH
  }
  const b = buf.getContext('2d')!
  b.drawImage(ctx.canvas, 0, 0)
  const bands = 2 + Math.floor(g * 12)
  for (let n = 0; n < bands; n++) {
    const h = Math.max(1, Math.round((2 + Math.random() * 34 * g) * dpr))
    const y = Math.floor(Math.random() * Math.max(1, DH - h))
    const dx = Math.round((Math.random() * 2 - 1) * (8 + 90 * g) * dpr)
    ctx.drawImage(buf, 0, y, DW, h, dx, y, DW, h)
    ctx.drawImage(buf, 0, y, DW, h, dx - Math.sign(dx) * DW, y, DW, h)
  }
  if (g > 0.45) {
    ctx.globalCompositeOperation = 'difference'
    ctx.fillStyle = '#fff'
    for (let n = Math.floor(g * 3); n > 0; n--) {
      if (Math.random() > g * 0.7) continue
      const h = Math.max(1, Math.round((1 + Math.random() * 4) * dpr))
      ctx.fillRect(0, Math.floor(Math.random() * DH), DW, h)
    }
    ctx.globalCompositeOperation = 'source-over'
  }
}

/** The favicon for a build state: n of the 7 pixels, the 49-pixel Y of Ys, or one solid pixel. */
function faviconHref(state: number | 'ys' | 'full') {
  let cells: (readonly [number, number])[]
  let n = 5
  if (state === 'full') {
    cells = [[0, 0]]
    n = 1
  } else if (state === 'ys') {
    cells = Y_ORDER.flatMap(([X, Y]) => Y_ORDER.map(([x, y]) => [X * 5 + x, Y * 5 + y] as const))
    n = 25
  } else cells = Y_ORDER.slice(0, state)
  const d = cells.map(([x, y]) => `M${x} ${y}h1v1h-1z`).join('')
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges">` +
    `<style>path{fill:#000}@media (prefers-color-scheme:dark){path{fill:#fff}}</style>` +
    `<path d="${d}"/></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

/** Draw the logo for scroll position `u`. Returns what the HUD shows. */
function draw(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  dpr: number,
  u: number,
  bg: string,
  fg: string,
  reduce: boolean,
  fx: Fx,
): Frame {
  const DW = Math.round(W * dpr)
  const DH = Math.round(H * dpr)
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, DW, DH)
  ctx.fillStyle = fg

  const zp = smooth(clamp01((u - ZOOM[0]) / (ZOOM[1] - ZOOM[0])))
  const zk = reduce ? 0 : ZOOM_LEVELS * zp
  const zoom = 5 ** zk

  if (!reduce && u >= ZOOM[1]) {
    ctx.fillRect(0, 0, DW, DH)
    return { pixels: 1, zoom, detail: 1 + ZOOM_CARVES }
  }

  let D = 1 + Math.min(zk, ZOOM_CARVES)
  for (const [a, b] of CARVES) D += smooth(clamp01((u - a) / (b - a)))

  const S = logoSize(W, H)
  const size = S * zoom
  const cx = W / 2
  const cy = H * 0.42
  const ox = cx - size / 2
  const oy = cy - size / 2
  const half = size / 2
  let count = 0

  // snap every rect to device pixels so neighbouring cells never leave hairline seams
  const rect = (x: number, y: number, s: number, h = s) => {
    const x0 = Math.max(0, Math.round(x * dpr))
    const y0 = Math.max(0, Math.round(y * dpr))
    const x1 = Math.min(DW, Math.round((x + s) * dpr))
    const y1 = Math.min(DH, Math.round((y + h) * dpr))
    if (x1 <= x0 || y1 <= y0) return
    ctx.fillRect(x0, y0, x1 - x0, y1 - y0)
    count++
  }

  // A box is one pixel of the Y at `depth`. Once the detail D passes its depth it
  // carves itself into a Y: the 18 cells outside the Y drop out in random order,
  // the 7 inside become boxes one level deeper.
  const box = (x: number, y: number, s: number, depth: number, seed: number) => {
    if (x > W || y > H || x + s < 0 || y + s < 0) return
    const c = s / 5
    let t = D - depth
    if (t > 0 && c * dpr >= 1.5) {
      const dist = Math.min(1, Math.hypot(x + s / 2 - cx, y + s / 2 - cy) / half)
      const delay = 0.65 * dist + 0.35 * hash01(seed)
      t = clamp01(t * (1 + SPREAD) - SPREAD * delay)
    } else t = 0
    if (t <= 0) return rect(x, y, s)
    for (let j = 0; j < 5; j++) {
      for (let i = 0; i < 5; i++) {
        const k = j * 5 + i
        if (IN_Y[k]) box(x + i * c, y + j * c, c, depth + 1, (Math.imul(seed, 31) + k + 1) | 0)
        else if (t < 0.05 + 0.9 * hash01(seed * 25 + k)) rect(x + i * c, y + j * c, c)
      }
    }
  }

  const cell = size / 5
  for (let i = 0; i < Y_ORDER.length; i++) {
    const a = i === 0 ? 1 : clamp01((u - BUILD_AT[i]) / POP)
    if (a <= 0 || i === fx.hide) continue
    const [gx, gy] = Y_ORDER[i]
    const bx = ox + gx * cell
    const by = oy + gy * cell
    if (i === 0 && fx.hop && D <= 1) {
      // the impatient first pixel: squash and stretch, anchored at its feet
      const { dy, sx, sy } = fx.hop
      const w = cell * sx
      const h = cell * sy
      rect(bx + (cell - w) / 2, by + cell - h - dy * cell, w, h)
    } else if (a < 1) {
      const s = cell * easeOutBack(a)
      rect(bx + (cell - s) / 2, by + (cell - s) / 2, s)
    } else box(bx, by, cell, 1, i + 1)
  }

  // reduced motion: no zoom, the screen just fills in
  if (reduce && zp > 0) {
    ctx.globalAlpha = zp
    ctx.fillRect(0, 0, DW, DH)
    ctx.globalAlpha = 1
    if (zp >= 1) count = 1
  }

  return { pixels: count, zoom, detail: D }
}

const GLYPHS = 'ABCDEFGHKLMNPRSTUVXYZ#$%&*+<>/\\=?@01'

/** The hero's highlighted word: hovering blacks out the page; only the word survives, scrambling. */
function useScramble(word: string, lit: boolean) {
  const [text, setText] = useState(word)
  useEffect(() => {
    if (!lit || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(word)
      return
    }
    const id = setInterval(() => {
      setText(
        word
          .split('')
          .map((ch) =>
            ch === ' ' || Math.random() < 0.55
              ? ch
              : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          )
          .join(''),
      )
    }, 55)
    return () => clearInterval(id)
  }, [lit, word])
  return text
}

const formatZoom = (z: number) =>
  z < 10 ? z.toFixed(2) : Math.round(z).toLocaleString('en-US')

export function PixelStage() {
  const t = useT()
  const trackRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wordRef = useRef<HTMLSpanElement>(null)
  const pxRef = useRef<HTMLSpanElement>(null)
  const zoomRef = useRef<HTMLSpanElement>(null)
  const pctRef = useRef<HTMLSpanElement>(null)
  const capsRef = useRef<HTMLDivElement>(null)
  const capRefs = useRef<Partial<Record<SceneId, HTMLDivElement | null>>>({})
  const fx = useRef<Fx>({ hide: -1, hop: null })
  const repaint = useRef<() => void>(() => {})
  const scrollLabel = useRef(t.stage.scroll)
  scrollLabel.current = t.stage.scroll

  const [lit, setLit] = useState(false)
  const hl = useScramble(t.stage.highlight, lit)

  useEffect(() => {
    const track = trackRef.current!
    const stage = stageRef.current!
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d', { alpha: false })!
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const scheme = window.matchMedia('(prefers-color-scheme: dark)')

    let W = 0
    let H = 0
    let dpr = 1
    let bg = '#f4f3f0'
    let fg = '#15161a'
    let reduce = motion.matches
    let raf = 0
    let last = 0
    let glitchLevel = 0
    const buf = document.createElement('canvas')

    // favicon follows the build; restored when leaving the page
    const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
    const iconHref = icon?.getAttribute('href') ?? '/favicon.svg'
    let iconState = ''

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement)
      bg = cs.getPropertyValue('--bg').trim() || bg
      fg = cs.getPropertyValue('--fg').trim() || fg
    }

    const target = () => {
      const range = track.offsetHeight - stage.offsetHeight
      if (range <= 0) return 0
      return clamp01(-track.getBoundingClientRect().top / range) * TOTAL
    }

    let cur = target()

    const paint = (u: number) => {
      // the product blink only applies while the product list is on screen
      const effects =
        sceneOpacity(u, SCENES.products) > 0 ? fx.current : { ...fx.current, hide: -1 }
      const f = draw(ctx, W, H, dpr, u, bg, fg, reduce, effects)
      if (glitchLevel > 0) glitch(ctx, buf, glitchLevel, dpr)
      if (capsRef.current)
        capsRef.current.style.transform =
          glitchLevel > 0.15
            ? `translateX(${((Math.random() * 2 - 1) * glitchLevel * 10).toFixed(1)}px)`
            : ''

      if (icon) {
        const built = BUILD_AT.filter((at, i) => i === 0 || u >= at + POP / 2).length
        const state =
          u >= ZOOM[1] - 0.8 ? 'full' : f.detail >= 1.5 ? 'ys' : built
        if (String(state) !== iconState) {
          iconState = String(state)
          icon.setAttribute('href', faviconHref(state))
        }
      }

      for (const id of Object.keys(SCENES) as SceneId[]) {
        const el = capRefs.current[id]
        if (!el) continue
        const o = sceneOpacity(u, SCENES[id])
        el.style.opacity = String(o)
        el.style.transform = `translateY(${((1 - o) * 10).toFixed(2)}px)`
        el.style.pointerEvents = o > 0.6 ? 'auto' : 'none'
      }

      if (wordRef.current) {
        const full = COMPANY.name.toLowerCase()
        const n = Math.round(full.length * clamp01((u - WORD[0]) / (WORD[1] - WORD[0])))
        if (wordRef.current.textContent !== full.slice(0, n))
          wordRef.current.textContent = full.slice(0, n)
      }

      if (pxRef.current) pxRef.current.textContent = f.pixels.toLocaleString('en-US')
      if (zoomRef.current) zoomRef.current.textContent = formatZoom(f.zoom)
      if (pctRef.current)
        pctRef.current.textContent =
          u < 0.04 ? `${scrollLabel.current} ↓` : `${Math.round((u / TOTAL) * 100)}%`
      stage.classList.toggle('is-idle', u < 0.02)
    }
    repaint.current = () => paint(cur)

    const frame = (now: number) => {
      raf = 0
      const goal = target()
      const dt = last ? Math.min(now - last, 64) : 16
      last = now
      const prev = cur
      cur = reduce ? goal : cur + (goal - cur) * (1 - Math.exp(-dt / 90))
      if (Math.abs(goal - cur) < 0.0005) cur = goal
      // scroll speed in screens per second; flicking past ~2.5/s starts to slip rows
      const speed = Math.abs(cur - prev) / (dt / 1000)
      glitchLevel = reduce || cur === goal ? 0 : clamp01((speed - 2.5) / 9)
      paint(cur)
      if (cur !== goal) raf = requestAnimationFrame(frame)
      else last = 0
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }

    // ---- the impatient first pixel: hops if nobody scrolls for a while ----
    let idleTimer = 0
    let hopRaf = 0
    let hopStart = 0
    let hops: number[] = []
    let hopsDone = 0
    const endHop = () => {
      cancelAnimationFrame(hopRaf)
      hopRaf = 0
      stage.classList.remove('is-hopping')
      if (fx.current.hop) {
        fx.current.hop = null
        paint(cur)
      }
    }
    const hopFrame = (now: number) => {
      const pose = hopPose(hops, now - hopStart)
      fx.current.hop = pose
      if (!pose) {
        endHop()
        scheduleHop()
        return
      }
      paint(cur)
      hopRaf = requestAnimationFrame(hopFrame)
    }
    const scheduleHop = () => {
      clearTimeout(idleTimer)
      if (reduce) return
      idleTimer = window.setTimeout(() => {
        if (cur > 0.02 || document.hidden) return scheduleHop()
        hops = hopsDone++ === 0 ? [1, 0.45] : Math.random() < 0.5 ? [0.8] : [1.15, 0.5]
        hopStart = performance.now()
        stage.classList.add('is-hopping')
        hopRaf = requestAnimationFrame(hopFrame)
      }, hopsDone === 0 ? 8000 : 9000 + Math.random() * 6000)
    }
    const onScroll = () => {
      endHop()
      scheduleHop()
      kick()
    }

    const resize = () => {
      W = stage.clientWidth
      H = stage.clientHeight
      dpr = Math.min(window.devicePixelRatio || 1, 3)
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      stage.style.setProperty('--logo', `${logoSize(W, H)}px`)
      paint(cur)
    }

    const onScheme = () => {
      readColors()
      paint(cur)
    }
    const onMotion = () => {
      reduce = motion.matches
      endHop()
      scheduleHop()
      paint(cur)
    }

    readColors()
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(stage)
    window.addEventListener('scroll', onScroll, { passive: true })
    scheme.addEventListener('change', onScheme)
    motion.addEventListener('change', onMotion)
    scheduleHop()

    return () => {
      cancelAnimationFrame(raf)
      cancelAnimationFrame(hopRaf)
      clearTimeout(idleTimer)
      icon?.setAttribute('href', iconHref)
      repaint.current = () => {}
      ro.disconnect()
      window.removeEventListener('scroll', onScroll)
      scheme.removeEventListener('change', onScheme)
      motion.removeEventListener('change', onMotion)
    }
  }, [])

  // ---- each product lives in one pixel of the Y; hovering a product blinks it ----
  const blinkTimer = useRef(0)
  const stopBlink = () => {
    clearInterval(blinkTimer.current)
    if (fx.current.hide !== -1) {
      fx.current.hide = -1
      repaint.current()
    }
  }
  const startBlink = (id: ProductId) => {
    stopBlink()
    let off = true
    const tick = () => {
      fx.current.hide = off ? PRODUCT_PIXEL[id] : -1
      off = !off
      repaint.current()
    }
    tick()
    blinkTimer.current = window.setInterval(tick, 240) // ~2 blinks/s, well under the 3 flashes/s limit
  }
  useEffect(() => () => clearInterval(blinkTimer.current), [])

  /** Keyboard users tabbing into a caption get scrolled to where it's visible. */
  const reveal = (id: SceneId) => () => {
    const track = trackRef.current
    const stage = stageRef.current
    if (!track || !stage) return
    const [, b, c] = SCENES[id]
    const mid = Number.isFinite(c) ? (b + c) / 2 : b + 0.5
    const range = track.offsetHeight - stage.offsetHeight
    const top = track.getBoundingClientRect().top + window.scrollY + (mid / TOTAL) * range
    if (Math.abs(window.scrollY - top) > 4)
      window.scrollTo({
        top,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      })
  }

  const cap = (id: SceneId) => ({
    ref: (el: HTMLDivElement | null) => {
      capRefs.current[id] = el
    },
    onFocusCapture: reveal(id),
    style: { opacity: 0 },
  })

  return (
    <div className="track" ref={trackRef} style={{ height: `${(TOTAL + 1) * 100}dvh` }}>
      <div className="stage is-idle" ref={stageRef}>
        <canvas ref={canvasRef} aria-hidden="true" />

        <div className="hud" aria-hidden="true">
          <span className="hud-tl">
            px <span ref={pxRef}>1</span>
          </span>
          <span className="hud-bl">
            × <span ref={zoomRef}>1.00</span>
          </span>
          <span className="hud-br">
            <span ref={pctRef}>{t.stage.scroll} ↓</span>
          </span>
        </div>
        <div className="hud-tr">
          <LangSwitcher />
        </div>

        <div className={`blackout-veil${lit ? ' is-on' : ''}`} aria-hidden="true" />

        <div className="caps" ref={capsRef}>
          <div className="cap cap-word" {...cap('word')}>
            <p aria-hidden="true">
              <span ref={wordRef} />
              <span className="caret" />
            </p>
          </div>

          <div className={`cap cap-hero${lit ? ' is-lit' : ''}`} {...cap('hero')}>
            <p>
              <span className="rest">{t.stage.lead} </span>
              <span
                className={`t-hl${lit ? ' is-lit' : ''}`}
                tabIndex={0}
                aria-label={t.stage.highlight}
                onMouseEnter={() => setLit(true)}
                onMouseLeave={() => setLit(false)}
                onFocus={() => setLit(true)}
                onBlur={() => setLit(false)}
                onTouchStart={() => setLit(true)}
                onTouchEnd={() => setLit(false)}
              >
                {hl}
              </span>
              <span className="rest">{t.stage.trail}</span>
            </p>
          </div>

          <div className="cap cap-products" {...cap('products')}>
            <p className="cap-intro">{t.stage.productsIntro}</p>
            <ul className="plist">
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener"
                    onMouseEnter={() => startBlink(p.id)}
                    onMouseLeave={stopBlink}
                    onFocus={() => startBlink(p.id)}
                    onBlur={stopBlink}
                  >
                    <span className="pname">{p.name}</span>
                    <span className="pblurb">{t.stage.products[p.id]}</span>
                    <span className="phost">{p.host} ↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="cap cap-small" {...cap('turtles')}>
            <p>{t.stage.turtles}</p>
          </div>

          <div className="cap cap-small" {...cap('inside')}>
            <p>{t.stage.inside}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
