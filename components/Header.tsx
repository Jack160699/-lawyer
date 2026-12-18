'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { basePath, localePath, ui } from '@/lib/i18n'
import { site, telHref, waHref, type Lang } from '@/lib/site'
import { situationsMeta } from '@/data/situations/meta'
import { PhoneIcon, WhatsAppIcon } from './Icons'
import { Emblem } from './Emblem'

const NUDGE_KEY = 'lang-nudge-seen-v1'
const BCI_KEY = 'bci-disclaimer-ack-v1'

function safeGet(k: string) {
  try {
    return window.localStorage.getItem(k)
  } catch {
    return null
  }
}
function safeSet(k: string, v: string) {
  try {
    window.localStorage.setItem(k, v)
  } catch {
    /* private mode */
  }
}

/** हिंदी | EN pill with a sliding thumb. On a Hindi page's first visit it nudges towards English once. */
function LangToggle({ lang, base }: { lang: Lang; base: string }) {
  const [active, setActive] = useState<Lang>(lang)
  const [nudge, setNudge] = useState(false)

  useEffect(() => {
    if (lang !== 'hi' || safeGet(NUDGE_KEY)) return
    let show: ReturnType<typeof setTimeout> | undefined
    let hide: ReturnType<typeof setTimeout> | undefined
    const start = () => {
      show = setTimeout(() => setNudge(true), 900)
      hide = setTimeout(() => {
        setNudge(false)
        safeSet(NUDGE_KEY, '1')
      }, 9000)
    }
    // Wait until the first-visit disclaimer is accepted, so the nudge is not hidden behind it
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
    safeSet(NUDGE_KEY, '1')
    const href = localePath(next, base)
    // Let the thumb finish sliding, then switch (each language has its own root layout)
    window.setTimeout(() => window.location.assign(href), 220)
  }

  return (
    <div className="relative">
      <div
        role="group"
        aria-label="भाषा / Language"
        className={`relative grid h-10 grid-cols-2 rounded-full border border-white/20 bg-white/[0.06] p-1 text-sm font-semibold ${
          nudge ? 'lang-attn' : ''
        }`}
      >
        <span
          aria-hidden="true"
          className={`absolute bottom-1 left-1 top-1 w-[calc(50%-0.25rem)] rounded-full bg-brass shadow-[0_2px_10px_rgba(214,178,106,0.45)] transition-transform duration-200 ease-out ${
            active === 'en' ? 'translate-x-full' : 'translate-x-0'
          }`}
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
          className={`relative z-10 flex w-[3.4rem] items-center justify-center rounded-full no-underline transition-colors ${
            active === 'hi' ? 'text-night' : 'text-white/75'
          }`}
        >
          हिंदी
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
          className={`relative z-10 flex w-[3.4rem] items-center justify-center rounded-full no-underline transition-colors ${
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
          <span aria-hidden="true" className="absolute -top-1.5 right-6 h-3 w-3 rotate-45 bg-white" />
          <span lang="en" className="relative block font-semibold">Prefer English? Tap EN</span>
          <span className="relative mt-0.5 block text-slate">पूरी वेबसाइट अंग्रेज़ी में पढ़ें</span>
        </button>
      )}
    </div>
  )
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}
    </svg>
  )
}

export function Header({ lang }: { lang: Lang }) {
  const pathname = usePathname() || '/'
  const base = basePath(pathname)
  const t = ui[lang]
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const menuBtnRef = useRef<HTMLButtonElement>(null)

  const nav = [
    { href: '/', label: t.nav.home },
    { href: '/situations', label: t.nav.situations },
    { href: '/about', label: t.nav.about },
    { href: '/contact', label: t.nav.contact },
  ]
  const isActive = (href: string) => (href === '/' ? base === '/' : base === href || base.startsWith(href + '/'))

  // Close the drawer on navigation
  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      menuBtnRef.current?.focus()
    }
  }, [open])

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
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-display text-[1.05rem] font-semibold text-white">
              <span className="sm:hidden">{site.shortName[lang]}</span>
              <span className="hidden sm:inline">{site.name[lang]}</span>
            </span>
            <span className="truncate text-xs text-white/60">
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

        <div className="flex shrink-0 items-center gap-2">
          <LangToggle lang={lang} base={base} />
          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="site-drawer"
            aria-label={lang === 'en' ? 'Open menu' : 'मेनू खोलें'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white md:hidden"
          >
            <MenuIcon open={false} />
          </button>
        </div>
      </div>

      {/* Side drawer (phones) */}
      <div
        className={`fixed inset-0 z-50 md:hidden ${open ? '' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-night/60 transition-opacity duration-200 ${open ? 'opacity-100' : 'opacity-0'}`}
        />
        <aside
          id="site-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'en' ? 'Menu' : 'मेनू'}
          className={`banner-bg absolute right-0 top-0 flex h-full w-[84%] max-w-sm flex-col overflow-y-auto shadow-2xl transition-transform duration-250 ease-out ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
            <span className="flex items-center gap-2.5">
              <Emblem className="h-8 w-8" />
              <span className="font-display font-semibold">{site.shortName[lang]}</span>
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label={lang === 'en' ? 'Close menu' : 'मेनू बंद करें'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20"
              tabIndex={open ? 0 : -1}
            >
              <MenuIcon open />
            </button>
          </div>

          <nav aria-label={lang === 'en' ? 'Site' : 'साइट'} className="px-3 py-4">
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={localePath(lang, n.href)}
                    tabIndex={open ? 0 : -1}
                    aria-current={isActive(n.href) ? 'page' : undefined}
                    className={`block rounded-lg px-3 py-3 font-display text-[1.25rem] font-semibold no-underline ${
                      isActive(n.href) ? 'bg-white/10 text-brass' : 'text-white hover:bg-white/5'
                    }`}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-white/10 px-6 py-4">
            <p className="text-sm text-white/55">{lang === 'en' ? 'Guides' : 'गाइड'}</p>
            <ul className="mt-2 space-y-1">
              {situationsMeta.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={localePath(lang, `/situations/${s.slug}`)}
                    tabIndex={open ? 0 : -1}
                    className="block py-1.5 text-[0.95rem] text-white/80 no-underline hover:text-white"
                  >
                    {s.label[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto grid gap-2.5 border-t border-white/10 p-5">
            <a href={telHref} tabIndex={open ? 0 : -1} className="btn min-h-12 bg-brass font-bold text-night hover:bg-brass-light">
              <PhoneIcon />
              {lang === 'en' ? 'Call' : 'कॉल'} {site.phoneDisplay}
            </a>
            <a href={waHref()} target="_blank" rel="noopener" tabIndex={open ? 0 : -1} className="btn glass min-h-12 text-white">
              <WhatsAppIcon className="h-5 w-5 text-[#3ddc84]" />
              {t.whatsapp}
            </a>
          </div>
        </aside>
      </div>
    </header>
  )
}
