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
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  function accept() {
    try {
      window.localStorage.setItem(KEY, '1')
    } catch {
      /* private mode: just close */
    }
    setOpen(false)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/55 p-3 sm:items-center" role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bci-title"
        className="max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-lg border-t-4 border-gold-rule bg-white p-5 shadow-xl sm:p-6"
        onKeyDown={(e) => {
          if (e.key === 'Tab') {
            e.preventDefault()
            btn.current?.focus()
          }
        }}
      >
        <h2 id="bci-title" className="text-lg font-semibold">{t.title}</h2>
        <div className="mt-3 space-y-3 text-[0.95rem] text-slate">
          {t.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <button ref={btn} type="button" onClick={accept} className="btn-navy mt-5 w-full">
          {t.agree}
        </button>
      </div>
    </div>
  )
}
