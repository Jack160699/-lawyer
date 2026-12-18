type Props = { className?: string; title?: string }

/**
 * Advocate's mark: a black coat with the two white advocate bands, as worn in Indian courts
 * (the same sign advocates use on visiting cards and car stickers). Original drawing; not the
 * Bar Council or State emblem, which may not be used. A thin white ring keeps it visible on navy.
 */
export function Emblem({ className = 'h-12 w-12', title }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <circle cx="32" cy="32" r="30" fill="#15171C" />
      {/* coat lapels meeting the collar */}
      <path d="M17.5 5.5L26.2 15.4M46.5 5.5L37.8 15.4" fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
      {/* collar strip and the two bands */}
      <rect x="24" y="14.2" width="16" height="4.4" rx="1.6" fill="#FFFFFF" />
      <path d="M24.6 20H31.1L30.8 49Q30.8 51 28.8 51H26Q24 51 24.1 49Z" fill="#FFFFFF" />
      <path d="M32.9 20H39.4L39.9 49Q40 51 38 51H35.2Q33.2 51 33.2 49Z" fill="#FFFFFF" />
      <circle cx="32" cy="32" r="30.6" fill="none" stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="1.4" />
    </svg>
  )
}
