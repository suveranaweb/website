/** Trajanje kot številčnica: zunanji obroč je prva ura, notranji minute čez njo. */
export default function Dial({ minutes, className = 'size-10', track = 'text-line' }) {
  const ring = (r, value) => (
    <>
      <circle cx="20" cy="20" r={r} className={track} stroke="currentColor" strokeWidth="1" />
      <circle
        data-arc={value}
        cx="20" cy="20" r={r} pathLength="60" stroke="currentColor" strokeWidth="3.5"
        strokeDasharray={`${value} 60`}
        opacity={value ? 1 : 0}
        className="transition-[stroke-dasharray] duration-700 ease-out motion-reduce:transition-none"
      />
    </>
  )
  return (
    <svg viewBox="0 0 40 40" fill="none" className={`-rotate-90 text-accent ${className}`} aria-hidden="true">
      {ring(17, Math.min(minutes, 60))}
      {minutes > 60 && ring(11, minutes - 60)}
    </svg>
  )
}
