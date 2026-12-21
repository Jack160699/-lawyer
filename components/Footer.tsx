import Link from 'next/link'
import { localePath, ui } from '@/lib/i18n'
import { officeMapLink, site, telHref, waHref, type Lang } from '@/lib/site'
import { situationsMeta } from '@/data/situations/meta'

export function Footer({ lang }: { lang: Lang }) {
  const t = ui[lang]
  const c = site.chamber
  return (
    <footer className="mt-16 border-t border-line bg-navy pb-24 text-white/85 md:pb-0">
      <div className="wrap grid gap-10 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="text-lg font-semibold text-white">{site.name[lang]}</p>
          <address className="mt-3 not-italic leading-relaxed">
            <a href={officeMapLink} target="_blank" rel="noopener" className="text-white">
              {site.office.line1[lang]}, {site.office.area[lang]} {site.office.postalCode}
            </a>
            <br />
            {c.line1[lang]}
            <br />
            {c.landmark[lang]}, {lang === 'en' ? 'Chhattisgarh' : 'छत्तीसगढ़'} {c.postalCode}
          </address>
          <p className="mt-3">
            <a href={telHref} className="font-semibold text-white">{site.phoneDisplay}</a>
            <span className="mx-2 text-white/40" aria-hidden="true">/</span>
            <a href={waHref()} target="_blank" rel="noopener" className="text-white">WhatsApp</a>
          </p>
          <p className="mt-3 text-sm text-white/70">{site.hours.court[lang]}</p>
          <p className="mt-2 text-sm text-white/70">
            {site.qualifications[lang]}
            {site.registrations.map((r) => (
              <span key={r.number} className="block">{r[lang]} {r.number}</span>
            ))}
          </p>
        </div>

        <nav aria-label={t.nav.situations}>
          <p className="font-semibold text-white">{t.nav.situations}</p>
          <ul className="mt-3 space-y-2 text-[0.95rem]">
            {situationsMeta.map((s) => (
              <li key={s.slug}>
                <Link href={localePath(lang, `/situations/${s.slug}`)} className="text-white/85 no-underline hover:text-white hover:underline">
                  {s.label[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-semibold text-white">{lang === 'en' ? 'Courts' : 'न्यायालय'}</p>
          <ul className="mt-3 space-y-2 text-[0.95rem]">
            {site.courts[lang].map((ct) => (
              <li key={ct}>{ct}</li>
            ))}
          </ul>
          <ul className="mt-6 flex gap-5 text-[0.95rem]">
            <li><Link href={localePath(lang, '/articles')} className="text-white">{t.nav.articles}</Link></li>
            <li><Link href={localePath(lang, '/about')} className="text-white">{t.nav.about}</Link></li>
            <li><Link href={localePath(lang, '/contact')} className="text-white">{t.nav.contact}</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="wrap space-y-3 py-6 text-sm text-white/65">
          <p>{t.footer.disclaimer}</p>
          <p>{t.footer.legalAid}</p>
          <p>© {new Date().getFullYear()} {site.name[lang]}</p>
        </div>
      </div>
    </footer>
  )
}
