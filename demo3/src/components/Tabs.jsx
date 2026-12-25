import { useEffect, useRef } from 'react'

/** Dostopni zavihki: puščice, Home in End, aktivni zavihek se na ozkem zaslonu sam pomakne v vidno polje. */
export default function Tabs({ id, label, tabs, active, onChange, className, tabClass, children }) {
  const list = useRef(null)

  useEffect(() => {
    const el = list.current
    const tab = el.children[active]
    // Pomik samo po vodoravni osi: scrollIntoView bi premaknil tudi stran.
    el.scrollTo({ left: tab.offsetLeft - (el.clientWidth - tab.offsetWidth) / 2 })
  }, [active])

  const onKeyDown = (e) => {
    const last = tabs.length - 1
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key]
    if (next === undefined) return
    e.preventDefault()
    onChange(next)
    list.current.children[next].focus({ preventScroll: true })
  }

  return (
    <div ref={list} role="tablist" aria-label={label} onKeyDown={onKeyDown} className={`relative ${className}`}>
      {tabs.map((tab, i) => (
        <button
          key={i}
          type="button"
          role="tab"
          id={`${id}-tab-${i}`}
          aria-controls={`${id}-panel`}
          aria-selected={i === active}
          tabIndex={i === active ? 0 : -1}
          onClick={() => onChange(i)}
          className={tabClass}
        >
          {children(tab, i)}
        </button>
      ))}
    </div>
  )
}
