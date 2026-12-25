import { useEffect, useImperativeHandle, useRef } from 'react'

const FRAMES = Object.entries(
  import.meta.glob('../assets/sestavljanje/*.webp', { eager: true, query: '?url', import: 'default' }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, url]) => url)

const LAST = FRAMES.length - 1

// Zaporedje sličic, ki ga poganja drsenje. ref.seek(0–1) nariše ustrezno sličico.
export default function AssemblyCanvas({ ref, className }) {
  const canvas = useRef(null)
  const images = useRef([])
  const wanted = useRef(LAST)

  const draw = () => {
    // Če želena sličica še ni naložena, pokažemo najbližjo, ki je.
    const ready = (i) => images.current[i]?.complete && images.current[i].naturalWidth
    for (let d = 0; d <= LAST; d++) {
      const i = [wanted.current - d, wanted.current + d].find(ready)
      if (i === undefined) continue
      canvas.current?.getContext('2d').drawImage(images.current[i], 0, 0)
      return
    }
  }

  useImperativeHandle(ref, () => ({
    seek(progress) {
      const i = Math.round(Math.min(1, Math.max(0, progress)) * LAST)
      if (i === wanted.current) return
      wanted.current = i
      draw()
    },
  }))

  useEffect(() => {
    const load = (i) => {
      if (images.current[i]) return
      const img = new Image()
      img.onload = draw
      img.src = FRAMES[i]
      images.current[i] = img
    }
    // Naložimo šele, ko se sekcija približa; pri omejenem gibanju le končno sličico.
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        if (still) load(LAST)
        else FRAMES.forEach((_, i) => load(i))
      },
      { rootMargin: '1500px 0px' },
    )
    io.observe(canvas.current)
    return () => io.disconnect()
  }, [])

  return (
    <canvas
      ref={canvas}
      width="1000"
      height="750"
      role="img"
      aria-label="Miza nastaja: od skice z merami do sestavljene hrastove mize"
      className={className}
    />
  )
}
