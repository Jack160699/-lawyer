'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Cycles through urgent matters under the fixed first line of the banner headline.
 * The outgoing word lifts away while the next one rises into a masked line, so the line never jumps.
 * 2.8s per word: long enough to read a two-word Hindi phrase twice, short enough to show all five
 * within a first look. Pauses when the tab is hidden or the banner is scrolled away.
 */
export function HeadlineRotator({ words, interval = 2800, startDelay = 2400 }: { words: string[]; interval?: number; startDelay?: number }) {
  const [state, setState] = useState({ i: 0, prev: -1 })
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let visible = true
    let timer: number | undefined
    const tick = () => {
      if (visible && !document.hidden) setState((s) => ({ i: (s.i + 1) % words.length, prev: s.i }))
      timer = window.setTimeout(tick, interval)
    }
    const start = window.setTimeout(tick, startDelay)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    if (ref.current) io.observe(ref.current)
    return () => {
      window.clearTimeout(start)
      if (timer) window.clearTimeout(timer)
      io.disconnect()
    }
  }, [words.length, interval, startDelay])

  const longest = words.reduce((a, b) => (b.length > a.length ? b : a))

  return (
    <span ref={ref} aria-hidden="true" className="rotator relative block">
      {/* invisible sizer keeps the line width and height steady */}
      <span className="invisible block whitespace-nowrap">{longest}</span>
      {state.prev >= 0 && (
        <span key={`o${state.prev}-${state.i}`} className="rotator-out absolute inset-x-0 top-0 block whitespace-nowrap text-calm-light">
          {words[state.prev]}
        </span>
      )}
      <span key={`i${state.i}`} className={`${state.prev >= 0 ? 'rotator-in ' : ''}absolute inset-x-0 top-0 block whitespace-nowrap text-calm-light`}>
        {words[state.i]}
      </span>
    </span>
  )
}
