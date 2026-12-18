'use client'

import { useEffect, useRef, useState } from 'react'
import { ui } from '@/lib/i18n'
import type { Lang } from '@/lib/site'

const KEY = 'bci-disclaimer-ack-v1'

/**
 * BCI Rule 36 disclaimer on first visit. Rendered only on the client after mount,
 * so page content stays in the server HTML for search engines and AI crawlers.
 */
export function DisclaimerModal({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)
  const t = ui[lang].disclaimer

  useEffect(() => {
    let seen = false
    try {
      seen = window.localStorage.getItem(KEY) === '1'
    } catch {
      seen = false
    }
    if (!seen) setOpen(true)
  }, [])

  useEffect(() => {
    if (!open) return
    btn.current?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.__lenis?.stop()
    return () => {
      document.body.style.overflow = prev
      window.__lenis?.start()
    }
  }, [open])

  function accept() {
    try {
      window.localStorage.setItem(KEY, '1')
    } catch {
      /* private mode: just close */
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setClosing(true)
    window.setTimeout(() => {
      setOpen(false)
      setClosing(false)
      window.dispatchEvent(new Event('bci-accepted'))
    }, reduce ? 0 : 230)
  }

  if (!open) return null

  return (
    <div
      className={`sheet-backdrop fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-3 backdrop-blur-[3px] sm:items-center ${closing ? 'is-closing' : ''}`}
      role="presentation"
      data-lenis-prevent
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bci-title"
        className="sheet max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-2xl border-t-4 border-calm-rule bg-white p-5 shadow-[0_24px_60px_-20px_rgba(7,20,43,0.55)] sm:p-6"
      >
        <h2 id="bci-title" className="text-lg font-semibold">{t.title}</h2>
        <p className="mt-2 text-[0.95rem] text-slate">{t.short}</p>
        <details className="mt-2 text-[0.9rem] text-slate">
          <summary className="cursor-pointer font-medium text-navy underline underline-offset-2">{t.more}</summary>
          <div className="mt-2 space-y-2">
            {t.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </details>
        <button ref={btn} type="button" onClick={accept} className="btn-navy press mt-4 w-full">
          {t.agree}
        </button>
      </div>
    </div>
  )
}
