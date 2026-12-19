'use client'

import { useState } from 'react'
import { track } from '@vercel/analytics'
import { gaEvent } from '@/lib/ga'
import { usePathname } from 'next/navigation'
import { ui } from '@/lib/i18n'
import { waHref, type Lang } from '@/lib/site'
import { WhatsAppIcon } from './Icons'

export function normalisePhone(raw: string) {
  const d = raw.replace(/\D/g, '')
  const ten = d.length === 12 && d.startsWith('91') ? d.slice(2) : d.length === 11 && d.startsWith('0') ? d.slice(1) : d
  return /^[6-9]\d{9}$/.test(ten) ? ten : null
}

type Props = { lang: Lang; topic?: string; id?: string; tone?: 'panel' | 'plain' }

/** Two fields, one button. Sends the callback request to the advocate on WhatsApp. */
export function CallbackForm({ lang, topic, id = 'callback', tone = 'panel' }: Props) {
  const t = ui[lang].form
  const page = usePathname() || '/'
  const [state, setState] = useState<'idle' | 'ok'>('idle')
  const [err, setErr] = useState<{ name?: string; phone?: string; general?: string }>({})
  const [sentTo, setSentTo] = useState('')
  const [fallbackHref, setFallbackHref] = useState('')

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const name = String(fd.get('name') || '').trim()
    const phone = normalisePhone(String(fd.get('phone') || ''))
    const next: typeof err = {}
    if (name.length < 2) next.name = t.errName
    if (!phone) next.phone = t.errPhone
    setErr(next)
    if (next.name || next.phone) return

    // No server inbox: the request goes to the advocate's WhatsApp with name and number filled in.
    // window.open runs inside the submit gesture, so popup blockers allow it.
    const href = waHref(topic, `Kripya mujhe call back karein.\nNaam: ${name}\nPhone: ${phone}`)
    const win = window.open(href, '_blank', 'noopener')
    track('callback_request', { page: window.location.pathname })
    gaEvent('generate_lead', { method: 'callback_form', page_path: page })
    if (win === null && !/Android|iPhone|iPad/i.test(navigator.userAgent)) {
      setFallbackHref(href)
      setErr({ general: t.fallback })
      return
    }
    setSentTo(`+91 ${phone!.slice(0, 5)} ${phone!.slice(5)}`)
    setFallbackHref(href)
    setState('ok')
  }

  const shell = tone === 'panel' ? 'rounded-lg border border-line bg-white p-5 sm:p-6' : ''

  if (state === 'ok') {
    return (
      <div id={id} className={shell} role="status">
        <p className="font-semibold text-navy">
          {t.ok} {sentTo}
        </p>
        <a href={fallbackHref} target="_blank" rel="noopener" className="btn-wa mt-3 w-full sm:w-auto">
          <WhatsAppIcon />
          {ui[lang].whatsappConsult}
        </a>
      </div>
    )
  }

  return (
    <form id={id} onSubmit={onSubmit} noValidate className={shell} aria-describedby={`${id}-sub`}>
      <h2 className="text-lg font-semibold">{t.title}</h2>
      <p id={`${id}-sub`} className="mt-1 text-[0.95rem] text-slate">{t.sub}</p>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-start">
        <div>
          <label htmlFor={`${id}-name`} className="sr-only">{t.name}</label>
          <input id={`${id}-name`} name="name" autoComplete="name" placeholder={t.name} className="field" aria-invalid={!!err.name} aria-describedby={err.name ? `${id}-name-err` : undefined} />
          {err.name && <p id={`${id}-name-err`} className="mt-1 text-sm text-red-700">{err.name}</p>}
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className="sr-only">{t.phone}</label>
          <input id={`${id}-phone`} name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder={t.phonePh} className="field" aria-invalid={!!err.phone} aria-describedby={err.phone ? `${id}-phone-err` : undefined} />
          {err.phone && <p id={`${id}-phone-err`} className="mt-1 text-sm text-red-700">{err.phone}</p>}
        </div>
        {/* Honeypot: hidden from people, filled by bots */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Website <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <button type="submit" className="btn-navy w-full sm:w-auto">
          {t.submit}
        </button>
      </div>

      {err.general && (
        <div className="mt-3 rounded-md bg-mist p-3 text-sm" role="alert">
          <p>{err.general}</p>
          {fallbackHref && (
            <a href={fallbackHref} target="_blank" rel="noopener" className="btn-wa mt-2 w-full sm:w-auto">
              <WhatsAppIcon />
              {ui[lang].whatsappConsult}
            </a>
          )}
        </div>
      )}
      <p className="mt-3 text-xs text-slate">{t.consent}</p>
    </form>
  )
}
