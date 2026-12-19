'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { basePath, localePath, ui } from '@/lib/i18n'
import { site, telHref, type Lang } from '@/lib/site'
import { PhoneIcon } from './Icons'
import { Emblem } from './Emblem'
import { cameFromLanguageSwitch, carryAcceptanceOnce, disclaimerAccepted } from '@/lib/visit'

/** In memory only: a refresh resets it, moving between pages inside the site does not. */
let nudgePlayed = false

/** हिंदी | EN pill with a sliding thumb. On a Hindi page's first visit it nudges towards English once. */
function LangToggle({ lang, base }: { lang: Lang; base: string }) {
  const [active, setActive] = useState<Lang>(lang)
  const [nudge, setNudge] = useState(false)

  // Every page load (refresh included), in both languages: about 0.8s after the disclaimer is accepted the
  // toggle demonstrates itself for ~6s. The white thumb slides across to the other language and back three
  // times, the labels swap colour as it passes, a teal ring pulses and a bubble says what to tap.
  // Plays once per load; skipped when the visitor has just switched language with this toggle
  // (then the thumb instead slides in from the old side, see .lang-arrived in globals.css).
  useEffect(() => {
    if (cameFromLanguageSwitch() || nudgePlayed) return
    let show: ReturnType<typeof setTimeout> | undefined
    let hide: ReturnType<typeof setTimeout> | undefined
    const start = () => {
      show = setTimeout(() => setNudge(true), 800)
      hide = setTimeout(() => {
        setNudge(false)
      }, 7200)
      nudgePlayed = true
    }
    if (disclaimerAccepted()) start()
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
    nudgePlayed = true
    carryAcceptanceOnce()
    const href = localePath(next, base)
    // Let the thumb finish sliding, then switch (each language has its own root layout)
    document.documentElement.classList.add('is-leaving')
    window.setTimeout(() => window.location.assign(href), 240)
  }

  return (
    <div className="relative">
      <div
        role="group"
        aria-label="भाषा / Language"
        style={{ ['--to' as string]: lang === 'hi' ? '100%' : '-100%' }}
        className={`relative grid h-8 grid-cols-2 rounded-full border border-white/20 bg-white/[0.06] p-[3px] text-[0.78rem] font-semibold leading-none ${
          nudge && active === lang ? 'lang-attn lang-demo' : ''
        }`}
      >
        <span
          aria-hidden="true"
          className={`lang-thumb absolute bottom-[3px] left-[3px] top-[3px] w-[calc(50%-3px)] rounded-full bg-white shadow-[0_1px_6px_rgba(0,0,0,0.25)] transition-transform duration-300 ease-out ${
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
          className={`relative z-10 flex w-9 items-center justify-center rounded-full pt-px no-underline transition-colors ${
            active === 'hi' ? 'text-night' : 'text-white/75'
          } ${lang === 'hi' ? 'lang-current' : 'lang-target'}`}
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
          } ${lang === 'en' ? 'lang-current' : 'lang-target'}`}
        >
          EN
        </a>
      </div>

      {nudge && (
        <button
          type="button"
          onClick={() => go(lang === 'hi' ? 'en' : 'hi')}
          className="lang-bubble absolute right-0 top-[calc(100%+12px)] z-50 w-max max-w-[15.5rem] rounded-xl bg-white px-3.5 py-2.5 text-left text-[0.88rem] leading-snug text-night shadow-[0_14px_34px_-8px_rgba(0,0,0,0.5)]"
        >
          <span aria-hidden="true" className={`lang-bubble-arrow absolute -top-1.5 h-3 w-3 rotate-45 bg-white ${lang === 'hi' ? 'right-[15px]' : 'right-[51px]'}`} />
          {lang === 'hi' ? (
            <>
              <span lang="en" className="relative block font-semibold">Prefer English? Tap EN</span>
              <span className="relative mt-0.5 block text-slate">पूरी वेबसाइट अंग्रेज़ी में पढ़ें</span>
            </>
          ) : (
            <>
              <span lang="hi" className="relative block font-semibold">हिंदी में पढ़ें? हिं दबाएं</span>
              <span className="relative mt-0.5 block text-slate">Read the full website in Hindi</span>
            </>
          )}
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
    { href: '/articles', label: t.nav.articles },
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
          <Emblem className="h-10 w-10 shrink-0 drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]" animate />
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
          <a href={telHref} className="inline-flex items-center gap-1.5 font-semibold text-white no-underline">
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
