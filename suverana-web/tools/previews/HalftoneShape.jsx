const SCREEN_ANGLE = 0.38 // same print-screen tilt as the hero sphere
const PITCH = 0.066

/** Each shape returns the tone (0 = empty, 1 = solid) at x, y in -1..1. */
const SHAPES = {
  nut(x, y) {
    const hex = Math.max(Math.abs(x) * 0.866 + Math.abs(y) * 0.5, Math.abs(y))
    if (hex > 0.86 || Math.hypot(x, y) < 0.42) return 0
    return 0.5 + (x - y) * 0.45
  },
  flower(x, y) {
    const r = Math.hypot(x, y)
    const edge = 0.3 + 0.64 * Math.abs(Math.cos(Math.atan2(y, x) * 2.5 + 0.6))
    if (r > edge) return 0
    return r < 0.16 ? 1 : 0.12 + 0.85 * (r / edge) ** 1.5
  },
  pizza(x, y) {
    const angle = Math.atan2(y, x)
    if (angle > -1.15 && angle < -0.35) return 0
    const r = Math.hypot(x, y)
    if (r > 0.94) return 0
    if (r > 0.8) return 1
    const topping = [[-0.35, -0.38], [-0.5, 0.2], [0.02, 0.5], [0.45, 0.22], [-0.05, -0.02]]
    return topping.some(([tx, ty]) => Math.hypot(x - tx, y - ty) < 0.17) ? 0.95 : 0.2
  },
  bag(x, y) {
    const handle = Math.hypot(x, y + 0.28)
    if (y < -0.28) return handle > 0.3 && handle < 0.44 ? 0.9 : 0
    if (y > 0.9 || Math.abs(x) > 0.6 + y * 0.1) return 0
    return 0.45 + x * 0.6 + y * 0.15
  },
  columns(x, y) {
    const slot = (x + 1) * 2.5
    const i = Math.floor(slot)
    if (slot - i > 0.72 || y > 0.95) return 0
    const top = 0.55 - i * 0.34
    return y > top ? 0.95 - (y - top) * 0.5 : 0
  },
}

function toPath(tone) {
  const n = Math.ceil(1.45 / PITCH)
  const cos = Math.cos(SCREEN_ANGLE)
  const sin = Math.sin(SCREEN_ANGLE)
  let d = ''
  for (let j = -n; j <= n; j++) {
    for (let i = -n; i <= n; i++) {
      const x = (i * cos - j * sin) * PITCH
      const y = (i * sin + j * cos) * PITCH
      if (Math.abs(x) > 1 || Math.abs(y) > 1) continue
      const t = Math.min(1, Math.max(0, tone(x, y)))
      const r = PITCH * 0.56 * Math.sqrt(t)
      if (r < 0.006) continue
      const s = r.toFixed(3)
      const w = (r * 2).toFixed(3)
      d += `M${(x - r).toFixed(3)} ${y.toFixed(3)}a${s} ${s} 0 1 0 ${w} 0a${s} ${s} 0 1 0 -${w} 0`
    }
  }
  return d
}

const PATHS = Object.fromEntries(Object.entries(SHAPES).map(([name, tone]) => [name, toPath(tone)]))

export default function HalftoneShape({ shape, className }) {
  return (
    <svg viewBox="-1.04 -1.04 2.08 2.08" className={className} aria-hidden="true">
      <path d={PATHS[shape]} fill="currentColor" />
    </svg>
  )
}
