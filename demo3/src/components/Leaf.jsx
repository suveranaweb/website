export const LEAF =
  'M0 0C-2-4-7-4-8-9C-12-10-12-15-8-17C-13-19-13-25-8-26C-11-30-8-35-4-35C-4-40 4-40 4-35C8-35 11-30 8-26C13-25 13-19 8-17C12-15 12-10 8-9C7-4 2-4 0 0Z'

export default function Leaf({ className = 'h-8 text-amber', vein = '#1c1e1b' }) {
  return (
    <svg viewBox="-14 -40 28 48" className={className} aria-hidden="true">
      <path d={LEAF} fill="currentColor" />
      <path d="M0 0V-30M0-10L-6-14M0-10L6-14M0-19L-7-23M0-19L7-23" stroke={vein} strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <path d="M0 0V6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}
