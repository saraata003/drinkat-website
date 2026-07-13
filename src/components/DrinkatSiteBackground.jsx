const CHECKER_COLS = 8
const CHECKER_ROWS = 10
const CHECKER_TILE_SIZE = 50
const CHECKER_TILE_OPACITY = 0.1

function warpPoint(x, y, width, height) {
  const centerX = width / 2
  const centerY = height / 2
  const deltaX = x - centerX
  const deltaY = y - centerY
  const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)
  const maxDistance = Math.sqrt(centerX * centerX + centerY * centerY)
  const factor = 0.3 * (distance / maxDistance)

  return {
    x: x + deltaX * factor,
    y: y + deltaY * factor,
  }
}

function WarpedCheckerboard() {
  const width = CHECKER_COLS * CHECKER_TILE_SIZE
  const height = CHECKER_ROWS * CHECKER_TILE_SIZE
  const tiles = []

  for (let row = 0; row < CHECKER_ROWS; row += 1) {
    for (let col = 0; col < CHECKER_COLS; col += 1) {
      if ((row + col) % 2 !== 0) continue

      const topLeft = warpPoint(col * CHECKER_TILE_SIZE, row * CHECKER_TILE_SIZE, width, height)
      const topRight = warpPoint((col + 1) * CHECKER_TILE_SIZE, row * CHECKER_TILE_SIZE, width, height)
      const bottomRight = warpPoint(
        (col + 1) * CHECKER_TILE_SIZE,
        (row + 1) * CHECKER_TILE_SIZE,
        width,
        height,
      )
      const bottomLeft = warpPoint(col * CHECKER_TILE_SIZE, (row + 1) * CHECKER_TILE_SIZE, width, height)

      tiles.push(
        <polygon
          key={`${row}-${col}`}
          points={`${topLeft.x},${topLeft.y} ${topRight.x},${topRight.y} ${bottomRight.x},${bottomRight.y} ${bottomLeft.x},${bottomLeft.y}`}
          fill="var(--primary)"
          opacity={CHECKER_TILE_OPACITY}
        />,
      )
    }
  }

  return (
    <div className="site-pattern__checker">
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {tiles}
      </svg>
    </div>
  )
}

function CupSodaIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M8 3h8l1 9H7L8 3zm1 12h6M10 15v3m4-3v3M6 21h12"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function SandwichIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M3 11h18M5 8l3-3h8l3 3M6 14h12M7 17h10"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function CoffeeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M6 8h10v6a4 4 0 0 1-4 4H8a2 2 0 0 1-2-2V8zm10 2h2a2 2 0 0 1 0 4h-2M4 19h12"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function TakeoutBagIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M8 7V5a4 4 0 1 1 8 0v2m-9 0h10l-1 14H8L7 7z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

const floatingIcons = [
  { Icon: CupSodaIcon, className: 'site-pattern__float site-pattern__float--a', style: { top: '6%', right: '4%', animationDelay: '0s' } },
  { Icon: SandwichIcon, className: 'site-pattern__float site-pattern__float--b', style: { top: '10%', right: '22%', animationDelay: '0.4s' } },
  { Icon: CoffeeIcon, className: 'site-pattern__float site-pattern__float--c', style: { bottom: '18%', right: '6%', animationDelay: '0.8s' } },
  { Icon: TakeoutBagIcon, className: 'site-pattern__float site-pattern__float--a', style: { bottom: '24%', right: '14%', animationDelay: '1.2s' } },
  { Icon: CupSodaIcon, className: 'site-pattern__float site-pattern__float--b site-pattern__float--sm', style: { top: '42%', right: '18%', animationDelay: '0.2s' } },
  { Icon: SandwichIcon, className: 'site-pattern__float site-pattern__float--c site-pattern__float--sm', style: { top: '36%', right: '26%', animationDelay: '1s' } },
  { Icon: CoffeeIcon, className: 'site-pattern__float site-pattern__float--a site-pattern__float--sm', style: { top: '54%', right: '3%', animationDelay: '0.6s' } },
  { Icon: TakeoutBagIcon, className: 'site-pattern__float site-pattern__float--b', style: { bottom: '8%', right: '5%', animationDelay: '1.4s' } },
]

function FloatingFoodIcons() {
  return (
    <div className="site-pattern__floats">
      {floatingIcons.map(({ Icon, className, style }, index) => (
        <div key={index} className={className} style={style}>
          <Icon />
        </div>
      ))}
    </div>
  )
}

export default function DrinkatSiteBackground() {
  return (
    <div className="site-pattern" aria-hidden="true">
      <WarpedCheckerboard />
      <FloatingFoodIcons />
    </div>
  )
}
