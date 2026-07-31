/**
 * Pixel-Y mark. Drawn on a 5×5 grid with crisp (un-antialiased) edges and
 * filled with `currentColor`, so it inherits text colour — white in dark mode,
 * black in light mode.
 */
export function Ymark({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 5 5"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="1" height="1" />
      <rect x="4" y="0" width="1" height="1" />
      <rect x="1" y="1" width="1" height="1" />
      <rect x="3" y="1" width="1" height="1" />
      <rect x="2" y="2" width="1" height="1" />
      <rect x="2" y="3" width="1" height="1" />
      <rect x="2" y="4" width="1" height="1" />
    </svg>
  )
}

/** Mark + wordmark lockup used in the header and footer. */
export function Logo({ size = 24 }: { size?: number }) {
  return (
    <span className="lockup">
      <span className="mk">
        <Ymark size={size} />
      </span>
      <span className="wordmark">
        <span className="n1">yves</span>
        <span className="n2">computer co.</span>
      </span>
    </span>
  )
}
