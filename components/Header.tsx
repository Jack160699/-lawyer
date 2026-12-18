'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { basePath, localePath, ui } from '@/lib/i18n'
import { site, telHref, type Lang } from '@/lib/site'
import { PhoneIcon } from './Icons'
import { Emblem } from './Emblem'

export function Header({ lang }: { lang: Lang }) {
  const pathname = usePathname() || '/'
  const base = basePath(pathname)
  const t = ui[lang]
  const other: Lang = lang === 'en' ? 'hi' : 'en'
  const nav = [
    { href: '/situations', label: t.nav.situations },
    { href: '/about', label: t.nav.about },
    { href: '/contact', label: t.nav.contact },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">
        {t.skip}
      </a>
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <Link href={localePath(lang, '/')} className="group flex min-w-0 items-center gap-2.5 no-underline">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-board">
            <Emblem className="h-8 w-8" />
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className={`truncate text-[1.02rem] font-bold text-navy ${lang === 'en' ? 'font-display' : 'font-semibold'}`}>
              <span className="sm:hidden">{site.shortName[lang]}</span>
              <span className="hidden sm:inline">{site.name[lang]}</span>
            </span>
            <span className="truncate text-xs text-slate">
              {lang === 'en' ? 'District Court Durg, Chhattisgarh' : 'जिला न्यायालय दुर्ग, छत्तीसगढ़'}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 text-[0.95rem] md:flex">
          {nav.map((n) => {
            const active = base === n.href || base.startsWith(n.href + '/')
            return (
              <Link
                key={n.href}
                href={localePath(lang, n.href)}
                aria-current={active ? 'page' : undefined}
                className={`no-underline hover:text-navy ${active ? 'font-semibold text-navy' : 'text-slate'}`}
              >
                {n.label}
              </Link>
            )
          })}
          <a href={telHref} className="inline-flex items-center gap-1.5 font-semibold text-navy no-underline">
            <PhoneIcon className="h-4 w-4" />
            {site.phoneDisplay}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={localePath(other, base)}
            hrefLang={other === 'en' ? 'en-IN' : 'hi-IN'}
            lang={other}
            aria-label={t.langSwitchLabel}
            className="inline-flex h-10 items-center rounded-md border border-line bg-white px-3 text-sm font-semibold text-navy no-underline hover:border-navy"
          >
            <span className={lang === 'en' ? 'text-navy underline decoration-gold-rule decoration-2' : 'font-medium text-slate'}>EN</span>
            <span className="mx-1.5 text-line" aria-hidden="true">|</span>
            <span className={lang === 'hi' ? 'text-navy underline decoration-gold-rule decoration-2' : 'font-medium text-slate'}>हिंदी</span>
          </Link>
        </div>
      </div>

      {/* Mobile secondary nav — two taps max to anything */}
      <nav aria-label="Sections" className="border-t border-line md:hidden">
        <div className="wrap flex h-11 items-center gap-5 overflow-x-auto text-[0.95rem]">
          {nav.map((n) => {
            const active = base === n.href || base.startsWith(n.href + '/')
            return (
              <Link
                key={n.href}
                href={localePath(lang, n.href)}
                aria-current={active ? 'page' : undefined}
                className={`shrink-0 no-underline ${active ? 'font-semibold text-navy' : 'text-slate'}`}
              >
                {n.label}
              </Link>
            )
          })}
        </div>
      </nav>
    </header>
  )
}
