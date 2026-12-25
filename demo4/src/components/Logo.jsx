export default function Logo({ light = false, compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <rect width="32" height="32" rx="6" fill="#2563EB" />
        <path
          d="M8 23V9l8 8 8-8v14"
          fill="none"
          stroke="#fff"
          strokeWidth="3.2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display text-xl font-extrabold tracking-wide ${light ? 'text-white' : 'text-navy'} ${compact ? 'max-[359px]:hidden' : ''}`}
      >
        MODRI
      </span>
    </span>
  )
}
