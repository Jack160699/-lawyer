'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { basePath, localePath, ui } from '@/lib/i18n'
import { site, telHref, type Lang } from '@/lib/site'
import { PhoneIcon } from './Icons'
import { Emblem } from './Emblem'

const NUDGE_KEY = 'lang-nudge-session-v2'
const BCI_KEY = 'bci-disclaimer-ack-v1'

function safeGet(k: string, store: 'local' | 'session' = 'local') {
  try {
    return (store === 'local' ? window.localStorage : window.sessionStorage).getItem(k)
  } catch {
    return null
  }
}
function safeSet(k: string, v: string, store: 'local' | 'session' = 'local') {
  try {
    ;(store === 'local' ? window.localStorage : window.sessionStorage).setItem(k, v)
  } catch {
    /* private mode */
  }
}

/** हिंदी | EN pill with a sliding thumb. On a Hindi page's first visit it nudges towards English once. */
function LangToggle({ lang, base }: { lang: Lang; base: string }) {
  const [active, setActive] = useState<Lang>(lang)
  const [nudge, setNudge] = useState(false)

  // Every new visit (browser session) on a Hindi page: about 1s after load, the toggle glows, the gold
  // thumb peeks towards EN and a bubble explains it, for ~5.5s. Waits for the first-visit disclaimer.
  useEffect(() => {
    if (lang !== 'hi' || safeGet(NUDGE_KEY, 'session')) return
    let show: ReturnType<typeof setTimeout> | undefined
    let hide: ReturnType<typeof setTimeout> | undefined
    const start = () => {
      show = setTimeout(() => setNudge(true), 1000)
      hide = setTimeout(() => {
        setNudge(false)
        safeSet(NUDGE_KEY, '1', 'session')
      }, 6500)
    }
    if (safeGet(BCI_KEY)) start()
    else window.addEventListener('bci-accepted', start, { once: true })
    return () => {
      window.removeEventListener('bci-accepted', start)
      if (show) clearTimeout(show)
      if (hide) clearTimeout(hide)
    }
  }, [lang])

  function go(next: Lang) {
    if (next === lang) return
    setActive(next)
    setNudge(false)
    safeSet(NUDGE_KEY, '1', 'session')
    const href = localePath(next, base)
    // Let the thumb finish sliding, then switch (each language has its own root layout)
    window.setTimeout(() => window.location.assign(href), 220)
  }

  return (
    <div className="relative">
      <div
        role="group"
        aria-label="भाषा / Language"
        className={`relative grid h-8 grid-cols-2 rounded-full border border-white/20 bg-white/[0.06] p-[3px] text-[0.78rem] font-semibold leading-none ${
          nudge ? 'lang-attn' : ''
        }`}
      >
        <span
          aria-hidden="true"
          className={`absolute bottom-[3px] left-[3px] top-[3px] w-[calc(50%-3px)] rounded-full bg-brass shadow-[0_1px_6px_rgba(214,178,106,0.4)] transition-transform duration-200 ease-out ${
            active === 'en' ? 'translate-x-full' : 'translate-x-0'
          } ${nudge && active === 'hi' ? 'thumb-peek' : ''}`}
        />
        <a
          href={localePath('hi', base)}
          hrefLang="hi-IN"
          lang="hi"
          aria-current={lang === 'hi' ? 'true' : undefined}
          onClick={(e) => {
            e.preventDefault()
            go('hi')
          }}
          className={`relative z-10 flex w-9 items-center justify-center rounded-full pt-px no-underline transition-colors ${
            active === 'hi' ? 'text-night' : 'text-white/75'
          }`}
        >
          हिं
        </a>
        <a
          href={localePath('en', base)}
          hrefLang="en-IN"
          lang="en"
          aria-current={lang === 'en' ? 'true' : undefined}
          onClick={(e) => {
            e.preventDefault()
            go('en')
          }}
          className={`relative z-10 flex w-9 items-center justify-center rounded-full no-underline transition-colors ${
            active === 'en' ? 'text-night' : 'text-white/75'
          }`}
        >
          EN
        </a>
      </div>

      {nudge && (
        <button
          type="button"
          onClick={() => go('en')}
          className="lang-bubble absolute right-0 top-[calc(100%+10px)] z-50 w-max max-w-[15rem] rounded-xl bg-white px-3.5 py-2.5 text-left text-[0.88rem] leading-snug text-night shadow-[0_12px_30px_-8px_rgba(0,0,0,0.45)]"
        >
          <span aria-hidden="true" className="absolute -top-1.5 right-4 h-3 w-3 rotate-45 bg-white" />
          <span lang="en" className="relative block font-semibold">Prefer English? Tap EN</span>
          <span className="relative mt-0.5 block text-slate">पूरी वेबसाइट अंग्रेज़ी में पढ़ें</span>
        </button>
      )}
    </div>
  )
}

export function Header({ lang }: { lang: Lang }) {
  const pathname = usePathname() || '/'
  const base = basePath(pathname)
  const t = ui[lang]
  const nav = [
    { href: '/', label: t.nav.home },
    { href: '/situations', label: t.nav.situations },
    { href: '/about', label: t.nav.about },
    { href: '/contact', label: t.nav.contact },
  ]
  const isActive = (href: string) => (href === '/' ? base === '/' : base === href || base.startsWith(href + '/'))

  return (
    <header className="relative z-40 border-b border-white/10 bg-night text-white">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-night">
        {t.skip}
      </a>
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <Link href={localePath(lang, '/')} className="group flex min-w-0 items-center gap-2.5 no-underline">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-night ring-1 ring-brass/40">
            <Emblem className="h-8 w-8" />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate py-[2px] font-display text-[1.02rem] font-semibold leading-[1.45] text-white">
              <span className="sm:hidden">{site.shortName[lang]}</span>
              <span className="hidden sm:inline">{site.name[lang]}</span>
            </span>
            <span className="truncate pb-[2px] text-[0.75rem] leading-[1.45] text-white/60">
              {lang === 'en' ? 'District Court Durg' : 'जिला न्यायालय दुर्ग'}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 text-[0.95rem] md:flex">
          {nav.slice(1).map((n) => (
            <Link
              key={n.href}
              href={localePath(lang, n.href)}
              aria-current={isActive(n.href) ? 'page' : undefined}
              className={`no-underline hover:text-white ${isActive(n.href) ? 'font-semibold text-white' : 'text-white/70'}`}
            >
              {n.label}
            </Link>
          ))}
          <a href={telHref} className="inline-flex items-center gap-1.5 font-semibold text-brass no-underline">
            <PhoneIcon className="h-4 w-4" />
            {site.phoneDisplay}
          </a>
        </nav>

        <div className="flex shrink-0 items-center">
          <LangToggle lang={lang} base={base} />
        </div>
      </div>

    </header>
  )
}
