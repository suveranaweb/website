import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

// Izvorni <dialog> poskrbi za ujetje fokusa, tipko Esc in vračanje fokusa.
export default function Dialog({ open, onClose, labelledBy, className = '', children }) {
  const ref = useRef(null)

  useEffect(() => {
    const d = ref.current
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      className={`max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-y-auto overscroll-contain rounded-[4px] bg-stone text-ink ${className}`}
    >
      {open && (
        <div className="relative">
          <button
            type="button"
            onClick={() => ref.current.close()}
            aria-label="Zapri"
            className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-[3px] bg-stone transition-colors hover:bg-stone-deep"
          >
            <X size={22} />
          </button>
          {children}
        </div>
      )}
    </dialog>
  )
}
