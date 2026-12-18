import { useId } from 'react'

type Props = { className?: string; title?: string; variant?: 'badge' | 'line'; animate?: boolean }

const COAT = 'M-2 66V47C1 37 11 31.5 21.5 28.5L25 20H39L42.5 28.5C53 31.5 63 37 66 47V66Z'
const LAPELS = 'M25 20L21.5 28.5L27 56M39 20L42.5 28.5L37 56'
const BAND_L = 'M25.3 23.6H31.2L31 47.6Q31 49.6 29 49.6H26.6Q24.6 49.6 24.7 47.6Z'
const BAND_R = 'M32.8 23.6H38.7L39.3 47.6Q39.4 49.6 37.4 49.6H35Q33 49.6 33 47.6Z'

/**
 * Advocate's mark: the black coat with the two white advocate bands worn in Indian courts, on a white
 * badge. Tested from 20px (browser tab) to 140px: the white disc separates it from navy, the black coat
 * reads as "advocate" at a glance. Original drawing; not the Bar Council or State emblem.
 * variant="line" is a single-colour outline for large watermarks (uses currentColor).
 */
export function Emblem({ className = 'h-12 w-12', title, variant = 'badge', animate = false }: Props) {
  const clip = `emb-${useId().replace(/:/g, '')}`
  const a11y = { role: title ? 'img' : undefined, 'aria-hidden': title ? undefined : true, 'aria-label': title }

  if (variant === 'line') {
    return (
      <svg className={className} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinejoin="round" {...a11y}>
        <circle cx="32" cy="32" r="31" />
        <path d="M2.6 48C4.8 38 12.4 32 21.5 28.5L25 20H39L42.5 28.5C51.6 32 59.2 38 61.4 48" />
        <path d={LAPELS} />
        <rect x="24.2" y="17.2" width="15.6" height="5" rx="1.4" />
        <path d={BAND_L} />
        <path d={BAND_R} />
      </svg>
    )
  }

  return (
    <svg className={`${className}${animate ? ' emblem-anim' : ''}`} viewBox="0 0 64 64" {...a11y}>
      <defs>
        <clipPath id={clip}>
          <circle cx="32" cy="32" r="31" />
        </clipPath>
      </defs>
      <circle cx="32" cy="32" r="31" fill="#FFFFFF" />
      <g clipPath={`url(#${clip})`}>
        <path className="emb-coat" d={COAT} fill="#0B0D12" />
        <path d={LAPELS} fill="none" stroke="#474E5F" strokeWidth="1.6" strokeLinejoin="round" />
      </g>
      <rect className="emb-collar" x="24.2" y="17.2" width="15.6" height="5" rx="1.4" fill="#FFFFFF" stroke="#0B0D12" strokeWidth="1.4" />
      <path className="emb-band" d={BAND_L} fill="#FFFFFF" />
      <path className="emb-band emb-band-2" d={BAND_R} fill="#FFFFFF" />
      <circle cx="32" cy="32" r="31.2" fill="none" stroke="#0B0D12" strokeOpacity="0.85" strokeWidth="1.2" />
    </svg>
  )
}
