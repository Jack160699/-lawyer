'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { basePath, ui } from '@/lib/i18n'
import { telHref, waHref, type Lang } from '@/lib/site'
import { metaBySlug } from '@/data/situations/meta'
import { PhoneIcon, WhatsAppIcon } from './Icons'

/** Fixed bottom bar on phones. WhatsApp message carries the topic of the page being read. */
export function MobileActionBar({ lang }: { lang: Lang }) {
  const base = basePath(usePathname() || '/')
  const slug = base.startsWith('/situations/') ? base.split('/')[2] : undefined
  const topic = slug ? metaBySlug[slug]?.waTopic : undefined
  const t = ui[lang]
  const isHome = base === '/'

  // On the homepage the banner already shows big Call/WhatsApp buttons: the bar arrives the moment they
  // leave the screen, so there is always exactly one way to call in view. It also steps aside while
  // someone is typing (the keyboard needs the space).
  const [ctaGone, setCtaGone] = useState(!isHome)
  const [typing, setTyping] = useState(false)
  useEffect(() => {
    if (!isHome) {
      setCtaGone(true)
      return
    }
    const cta = document.querySelector('[data-hero-cta]')
    if (!cta || !('IntersectionObserver' in window)) {
      setCtaGone(true)
      return
    }
    const io = new IntersectionObserver(([e]) => setCtaGone(!e.isIntersecting && e.boundingClientRect.top < 0))
    io.observe(cta)
    return () => io.disconnect()
  }, [isHome])
  useEffect(() => {
    const isField = (t: EventTarget | null) => t instanceof HTMLElement && t.matches('input, textarea, select')
    const onIn = (e: FocusEvent) => isField(e.target) && setTyping(true)
    const onOut = (e: FocusEvent) => isField(e.target) && setTyping(false)
    document.addEventListener('focusin', onIn)
    document.addEventListener('focusout', onOut)
    return () => {
      document.removeEventListener('focusin', onIn)
      document.removeEventListener('focusout', onOut)
    }
  }, [])
  const show = ctaGone && !typing

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/90 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_24px_rgba(14,27,51,0.10)] backdrop-blur-md md:hidden action-bar ${
        show ? 'is-shown' : 'pointer-events-none'
      }`}
    >
      <div className="grid grid-cols-2 gap-2 p-2">
        <a href={telHref} className="btn press bg-brass text-[0.95rem] font-bold text-night shadow-[0_6px_18px_-8px_rgba(169,132,58,0.8)]" data-cta="call-bar" tabIndex={show ? 0 : -1}>
          <PhoneIcon />
          {t.callNow}
        </a>
        <a href={waHref(topic)} target="_blank" rel="noopener" className="btn-wa press text-[0.95rem]" data-cta="wa-bar" tabIndex={show ? 0 : -1}>
          <WhatsAppIcon />
          {t.whatsapp}
        </a>
      </div>
    </div>
  )
}
