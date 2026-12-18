type Props = { className?: string; title?: string; tone?: 'gold' | 'navy' }

/**
 * Chamber emblem: scales of justice inside a double ring, drawn like an engraving.
 * Original mark (not the Bar Council or State emblem, which may not be used).
 */
export function Emblem({ className = 'h-12 w-12', title, tone = 'gold' }: Props) {
  const c = tone === 'gold' ? '#D4AF5A' : '#16294D'
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      stroke={c}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <circle cx="32" cy="32" r="30" strokeWidth="2" />
      <circle cx="32" cy="32" r="26.6" strokeWidth="0.8" />
      {/* finial and pillar */}
      <circle cx="32" cy="15.2" r="1.9" fill={c} stroke="none" />
      <path d="M32 17.5V45" strokeWidth="2.2" />
      {/* beam */}
      <path d="M17.5 21.5Q32 18.6 46.5 21.5" strokeWidth="2" />
      {/* chains */}
      <path d="M17.5 21.5L12.2 33.2M17.5 21.5L22.8 33.2M46.5 21.5L41.2 33.2M46.5 21.5L51.8 33.2" strokeWidth="1.1" />
      {/* pans */}
      <path d="M10.8 33.2H24.2Q22.6 38.6 17.5 38.6Q12.4 38.6 10.8 33.2Z" fill={c} stroke="none" />
      <path d="M39.8 33.2H53.2Q51.6 38.6 46.5 38.6Q41.4 38.6 39.8 33.2Z" fill={c} stroke="none" />
      {/* base */}
      <path d="M26 45H38L40.5 49.2H23.5Z" fill={c} stroke="none" />
    </svg>
  )
}
