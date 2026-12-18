type Props = { slug: string; className?: string }

/** Calm line icons for the homepage situation cards (no handcuffs or gavels by design). */
export function SituationIcon({ slug, className = 'h-6 w-6' }: Props) {
  const common = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }
  switch (slug) {
    case 'bail-after-fir-durg': // person with alert
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3.5 19.5c.6-3.3 2.8-5.2 5.5-5.2s4.9 1.9 5.5 5.2" />
          <path d="M18 6.5v5M18 14.6v.1" />
        </svg>
      )
    case 'anticipatory-bail-durg': // shield with check
      return (
        <svg {...common}>
          <path d="M12 3l7 2.8v5.4c0 4.3-2.9 7.9-7 9.3-4.1-1.4-7-5-7-9.3V5.8L12 3z" />
          <path d="M8.8 12l2.2 2.2 4.3-4.4" />
        </svg>
      )
    case 'bank-account-freeze-cyber-crime-durg': // bank with lock
      return (
        <svg {...common}>
          <path d="M3.5 9L12 4.5 20.5 9" />
          <path d="M5.5 9.5v6.5M9.5 9.5v6.5M14.5 9.5v2.5M3.5 19.5h9" />
          <rect x="15.2" y="15.4" width="5.6" height="4.6" rx="1" />
          <path d="M16.6 15.4v-1.3a1.4 1.4 0 012.8 0v1.3" />
        </svg>
      )
    case 'court-notice-summon-durg': // document with seal
      return (
        <svg {...common}>
          <path d="M14 3.5H7a1.5 1.5 0 00-1.5 1.5v14A1.5 1.5 0 007 20.5h10a1.5 1.5 0 001.5-1.5V8L14 3.5z" />
          <path d="M14 3.5V8h4.5M9 12h6M9 15.5h3.5" />
        </svg>
      )
    case 'cheque-bounce-notice-durg':
      return (
        <svg {...common}>
          <rect x="3" y="6.5" width="18" height="11" rx="1.5" />
          <path d="M6.5 13.5h5M15 10.5h2.5" />
        </svg>
      )
    case 'land-property-dispute-durg-bhilai':
      return (
        <svg {...common}>
          <path d="M3.5 19.5h17M5.5 19.5V11l6.5-5 6.5 5v8.5" />
          <path d="M10 19.5v-4.5h4v4.5" />
        </svg>
      )
    default: // family
      return (
        <svg {...common}>
          <circle cx="8" cy="8" r="2.6" />
          <circle cx="16" cy="8" r="2.6" />
          <path d="M3.5 18.5c.5-2.8 2.3-4.4 4.5-4.4s4 1.6 4.5 4.4M11.5 18.5c.5-2.8 2.3-4.4 4.5-4.4s4 1.6 4.5 4.4" />
        </svg>
      )
  }
}
