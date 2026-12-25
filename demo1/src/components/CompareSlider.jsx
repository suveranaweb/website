import { useRef, useState } from 'react'
import { MoveHorizontal } from 'lucide-react'

const clamp = (n) => Math.min(100, Math.max(0, n))
const KEYS = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -20, PageUp: 20 }

export default function CompareSlider({ before, after, label, className = '' }) {
  const [pos, setPos] = useState(50)
  const box = useRef(null)
  const dragging = useRef(false)
  const start = useRef(null) // začetek dotika, dokler ne vemo, ali je poteg vodoraven

  const moveTo = (clientX) => {
    const r = box.current.getBoundingClientRect()
    setPos(clamp(((clientX - r.left) / r.width) * 100))
  }

  const stop = () => {
    dragging.current = false
    start.current = null
  }

  const onKeyDown = (e) => {
    let next
    if (e.key in KEYS) next = pos + KEYS[e.key]
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = 100
    else return
    e.preventDefault()
    setPos(clamp(next))
  }

  const tag = 'absolute top-3 rounded px-2.5 py-1 text-sm font-semibold'

  return (
    <div
      ref={box}
      // pan-y: navpično pomikanje strani ostane brskalniku, drsnik prevzame le vodoravni poteg.
      className={`relative aspect-[10/7] touch-pan-y max-lg:max-h-[calc(100svh-6rem)] cursor-ew-resize overflow-hidden rounded-lg bg-line select-none ${className}`}
      onPointerDown={(e) => {
        if (e.button !== 0) return
        if (e.pointerType === 'mouse') {
          dragging.current = true
          moveTo(e.clientX)
        } else {
          start.current = { x: e.clientX, y: e.clientY }
        }
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={(e) => {
        if (start.current) {
          const dx = Math.abs(e.clientX - start.current.x)
          const dy = Math.abs(e.clientY - start.current.y)
          if (dx > 6 && dx > dy) {
            dragging.current = true
            start.current = null
          }
        }
        if (dragging.current) moveTo(e.clientX)
      }}
      onPointerUp={stop}
      onPointerCancel={stop}
      onClick={(e) => moveTo(e.clientX)}
    >
      <div className="absolute inset-0">
        {before}
        <span className={`${tag} left-3 bg-ink text-white`}>Pred</span>
      </div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        {after}
        <span className={`${tag} right-3 bg-accent text-ink`}>Po</span>
      </div>

      <div className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${pos}%` }}>
        <div
          role="slider"
          tabIndex={0}
          aria-label={`Primerjava pred in po: ${label}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`Prikazano stanje pred delom: ${Math.round(pos)} %`}
          onKeyDown={onKeyDown}
          className="absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center rounded-full bg-white text-ink shadow-md"
        >
          <MoveHorizontal size={22} aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}
