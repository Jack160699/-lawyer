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

  // On the homepage the hero already shows big Call/WhatsApp buttons; reveal the bar once they scroll away.
  const [show, setShow] = useState(!isHome)
  useEffect(() => {
    if (!isHome) {
      setShow(true)
      return
    }
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.75)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/97 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(14,27,51,0.08)] transition-transform duration-200 md:hidden ${
        show ? 'translate-y-0' : 'pointer-events-none translate-y-full'
      }`}
    >
      <div className="grid grid-cols-2 gap-2 p-2">
        <a href={telHref} className="btn press bg-brass text-[0.95rem] font-bold text-night" data-cta="call-bar" tabIndex={show ? 0 : -1}>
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
