import Link from 'next/link'
import { localePath, ui } from '@/lib/i18n'
import { site, telHref, waHref, type Lang } from '@/lib/site'
import type { Article } from '@/data/articles/types'
import { articles } from '@/data/articles'
import { metaBySlug } from '@/data/situations/meta'
import { abs, breadcrumbSchema, faqSchema, graph } from '@/lib/seo'
import { Breadcrumbs } from '../Breadcrumbs'
import { CallbackForm } from '../CallbackForm'
import { JsonLd } from '../JsonLd'
import { PhoneIcon, PlusIcon, WhatsAppIcon } from '../Icons'

const L = {
  en: { articles: 'Articles', updated: 'Last reviewed', toc: 'In this article', related: 'Related guides', more: 'More articles', faqs: 'Common questions', note: 'General information only, not legal advice. Every case depends on its own facts.' },
  hi: { articles: 'लेख', updated: 'अंतिम समीक्षा', toc: 'इस लेख में', related: 'संबंधित गाइड', more: 'और लेख', faqs: 'आम सवाल', note: 'यह केवल सामान्य जानकारी है, कानूनी सलाह नहीं। हर मामला अपने तथ्यों पर निर्भर करता है।' },
}

const fmt = (iso: string, lang: Lang) =>
  new Date(iso + 'T00:00:00+05:30').toLocaleDateString(lang === 'en' ? 'en-IN' : 'hi-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' })

export function ArticlePage({ a, lang }: { a: Article; lang: Lang }) {
  const c = a.content[lang]
  const t = ui[lang]
  const l = L[lang]
  const path = `/articles/${a.slug}`
  const url = abs(localePath(lang, path))
  const crumbs = [
    { name: t.nav.home, href: localePath(lang, '/') },
    { name: l.articles, href: localePath(lang, '/articles') },
    { name: a.label[lang], href: localePath(lang, path) },
  ]
  const ids = c.sections.map((_, i) => `s${i + 1}`)
  const others = [...articles.filter((x) => x.slug !== a.slug && x.category === a.category), ...articles.filter((x) => x.category !== a.category)].slice(0, 5)
  const words = [c.answer, ...c.sections.flatMap((s) => [s.h, ...(s.p ?? []), ...(s.list ?? [])]), ...c.faqs.flatMap((f) => [f.q, f.a])].join(' ').split(/\s+/).length

  return (
    <article className="wrap py-6 sm:py-10">
      <JsonLd
        data={graph(
          {
            '@type': 'Article',
            '@id': `${url}#article`,
            mainEntityOfPage: url,
            headline: c.title,
            description: c.metaDescription,
            abstract: c.answer,
            inLanguage: lang === 'en' ? 'en-IN' : 'hi-IN',
            datePublished: a.updated,
            dateModified: a.updated,
            wordCount: words,
            keywords: a.keywords.join(', '),
            image: `${site.url}/og.png`,
            author: { '@type': 'Person', name: site.name.en, url: abs(localePath(lang, '/about')), image: `${site.url}${site.photo}` },
            publisher: { '@id': `${site.url}/#attorney` },
            isPartOf: { '@id': `${site.url}/#website` },
            spatialCoverage: { '@type': 'Place', name: 'Durg and Bhilai, Chhattisgarh, India' },
            speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#short-answer'] },
          },
          breadcrumbSchema(crumbs.map((b) => ({ name: b.name, path: b.href }))),
          faqSchema(c.faqs, lang),
        )}
      />
      <div aria-hidden="true" className="read-progress" />
      <Breadcrumbs items={crumbs} />

      <div className="mt-5 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="min-w-0">
          <header className="prose-col">
            <h1 className="text-[1.7rem] font-semibold tracking-tight sm:text-4xl">{c.title}</h1>
            <p className="mt-3 flex items-center gap-2.5 text-sm text-slate">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={site.photo} alt="" width={28} height={28} className="h-7 w-7 rounded-full object-cover" />
              <Link href={localePath(lang, '/about')} className="font-medium text-navy no-underline hover:underline">{site.name[lang]}</Link>
              <span aria-hidden="true">|</span>
              <span>{l.updated}: <time dateTime={a.updated}>{fmt(a.updated, lang)}</time></span>
            </p>
          </header>

          {c.intro && <p className="prose-col mt-5 text-[1.12rem] leading-relaxed text-ink">{c.intro}</p>}

          <section id="short-answer" aria-label={t.shortAnswer} className="prose-col mt-6 border-l-4 border-calm-rule bg-white py-4 pl-5 pr-4 shadow-[0_1px_0_var(--color-line)]">
            <h2 className="text-sm font-semibold text-calm">{t.shortAnswer}</h2>
            <p className="mt-1.5 text-[1.08rem] leading-relaxed text-ink">{c.answer}</p>
          </section>

          <div className="prose-col mt-8 space-y-10">
            {c.sections.map((s, i) => (
              <section key={s.h} id={ids[i]} aria-labelledby={`${ids[i]}-h`} data-reveal>
                <h2 id={`${ids[i]}-h`} className="h-section">{s.h}</h2>
                {s.p?.map((p) => <p key={p} className="mt-3 leading-[1.8]">{p}</p>)}
                {s.list &&
                  (s.ordered ? (
                    <ol className="mt-4 list-decimal space-y-2.5 pl-6 marker:font-semibold marker:text-navy">
                      {s.list.map((x) => <li key={x} className="pl-1 leading-relaxed">{x}</li>)}
                    </ol>
                  ) : (
                    <ul className="mt-4 list-disc space-y-2.5 pl-6 marker:text-calm-rule">
                      {s.list.map((x) => <li key={x} className="pl-1 leading-relaxed">{x}</li>)}
                    </ul>
                  ))}
                {i === 2 && (
                  <div className="mt-8">
                    <CallbackForm lang={lang} topic={a.waTopic} id="article-callback" />
                  </div>
                )}
              </section>
            ))}

            <section id="faqs" aria-labelledby="faqs-h" data-reveal>
              <h2 id="faqs-h" className="h-section">{l.faqs}</h2>
              <div className="mt-5 divide-y divide-line rounded-lg border border-line bg-white">
                {c.faqs.map((f, i) => (
                  <details key={f.q} className="faq group" open={i === 0}>
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4">
                      <h3 className="text-[1rem] font-semibold">{f.q}</h3>
                      <PlusIcon />
                    </summary>
                    <p className="px-5 pb-5 text-slate">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <div className="rounded-lg bg-night p-6 text-white">
              <p className="text-lg font-semibold">{site.name[lang]}</p>
              <p className="mt-1 text-white/80">{site.chamber.line1[lang]}, {site.chamber.landmark[lang]}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={telHref} className="btn press bg-brass font-bold text-night hover:bg-brass-light" data-cta="call-article"><PhoneIcon />{site.phoneDisplay}</a>
                <a href={waHref(a.waTopic)} target="_blank" rel="noopener" className="btn-wa" data-cta="wa-article"><WhatsAppIcon />{t.whatsappConsult}</a>
              </div>
            </div>

            {!!a.related?.length && (
              <nav aria-labelledby="rel-h">
                <h2 id="rel-h" className="text-lg font-semibold">{l.related}</h2>
                <ul className="mt-3 space-y-2">
                  {a.related.filter((r) => metaBySlug[r]).map((r) => (
                    <li key={r}><Link href={localePath(lang, `/situations/${r}`)}>{metaBySlug[r].label[lang]}</Link></li>
                  ))}
                </ul>
              </nav>
            )}
            <nav aria-labelledby="more-h">
              <h2 id="more-h" className="text-lg font-semibold">{l.more}</h2>
              <ul className="mt-3 space-y-2">
                {others.map((o) => (
                  <li key={o.slug}><Link href={localePath(lang, `/articles/${o.slug}`)}>{o.content[lang].title}</Link></li>
                ))}
              </ul>
            </nav>
            <p className="text-sm text-slate">{l.note}</p>
          </div>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-6 space-y-5">
            <nav aria-label={l.toc} className="rounded-lg border border-line bg-white p-5">
              <p className="text-sm font-semibold text-navy">{l.toc}</p>
              <ul className="mt-3 space-y-2 text-[0.92rem]">
                {c.sections.map((s, i) => (
                  <li key={s.h}><a href={`#${ids[i]}`} className="text-slate no-underline hover:text-navy">{s.h}</a></li>
                ))}
              </ul>
            </nav>
            <div className="space-y-2.5">
              <a href={telHref} className="btn w-full bg-brass font-bold text-night hover:bg-brass-light" data-cta="call-article-side"><PhoneIcon />{site.phoneDisplay}</a>
              <a href={waHref(a.waTopic)} target="_blank" rel="noopener" className="btn-wa w-full" data-cta="wa-article-side"><WhatsAppIcon />WhatsApp</a>
            </div>
          </div>
        </aside>
      </div>
    </article>
  )
}
