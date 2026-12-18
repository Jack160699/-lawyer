'use client'

import { useEffect, useState } from 'react'

/** Cycles through urgent matters under the fixed first line of the banner headline. */
export function HeadlineRotator({ words, interval = 2300 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setI((n) => (n + 1) % words.length), interval)
    return () => window.clearInterval(id)
  }, [words.length, interval])

  return (
    <span aria-hidden="true" className="rotator relative block">
      {/* invisible sizer keeps the line height steady */}
      <span className="invisible block whitespace-nowrap">{words.reduce((a, b) => (b.length > a.length ? b : a))}</span>
      <span key={i} className="rotator-word absolute inset-x-0 top-0 block whitespace-nowrap text-calm-light">
        {words[i]}
      </span>
    </span>
  )
}
