import Link from 'next/link'
import { localePath, ui } from '@/lib/i18n'
import { site, telHref, waHref, type Lang } from '@/lib/site'
import type { Situation } from '@/data/situations/types'
import { metaBySlug } from '@/data/situations/meta'
import { articles } from '@/data/articles'
import { breadcrumbSchema, faqSchema, graph, situationPageSchema } from '@/lib/seo'
import { Breadcrumbs } from '../Breadcrumbs'
import { CallbackForm } from '../CallbackForm'
import { JsonLd } from '../JsonLd'
import { PhoneIcon, PlusIcon, WhatsAppIcon } from '../Icons'

function fmtDate(iso: string, lang: Lang) {
  return new Date(iso + 'T00:00:00+05:30').toLocaleDateString(lang === 'en' ? 'en-IN' : 'hi-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  })
}

export function SituationPage({ s, lang }: { s: Situation; lang: Lang }) {
  const c = s.content[lang]
  const t = ui[lang]
  const path = `/situations/${s.slug}`
  const crumbs = [
    { name: t.nav.home, href: localePath(lang, '/') },
    { name: t.nav.situations, href: localePath(lang, '/situations') },
    { name: s.label[lang], href: localePath(lang, path) },
  ]
  const toc = [
    { id: 'next-24-hours', label: t.next24 },
    { id: 'law', label: t.lawTable },
    { id: 'documents', label: t.documents },
    { id: 'process', label: t.process },
    { id: 'faqs', label: t.faqs },
  ]

  return (
    <article className="wrap py-6 sm:py-10">
      <JsonLd
        data={graph(
          situationPageSchema(s, lang),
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
            <p className="mt-3 text-sm text-slate">
              {t.updated}: <time dateTime={s.updated}>{fmtDate(s.updated, lang)}</time>
            </p>
          </header>

          {/* Direct answer — featured snippet / AI extraction target */}
          <section id="short-answer" aria-label={t.shortAnswer} className="prose-col mt-6 border-l-4 border-calm-rule bg-white py-4 pl-5 pr-4 shadow-[0_1px_0_var(--color-line)]">
            <h2 className="text-sm font-semibold text-calm">{t.shortAnswer}</h2>
            <p className="mt-1.5 text-[1.08rem] leading-relaxed text-ink">{c.answer}</p>
          </section>

          <div className="mt-5 hidden flex-wrap gap-3 md:flex">
            <a href={telHref} className="btn breathe press bg-brass font-bold text-night hover:bg-brass-light" data-cta="call-answer"><PhoneIcon />{t.callNow}</a>
            <a href={waHref(s.waTopic)} target="_blank" rel="noopener" className="btn-wa" data-cta="wa-answer"><WhatsAppIcon />{t.whatsappConsult}</a>
          </div>

          {s.draft && <p className="prose-col mt-5 rounded-md bg-mist p-3 text-sm text-slate">{t.draftNote}</p>}

          {/* Next 24 hours */}
          <section id="next-24-hours" data-reveal aria-labelledby="next-24-h" className="prose-col mt-10">
            <h2 id="next-24-h" className="h-section">{t.next24}</h2>
            {c.caution && <p className="mt-3 rounded-md bg-calm-wash px-4 py-3 text-[0.97rem] font-medium text-ink">{c.caution}</p>}
            <ol className="mt-5 space-y-5">
              {c.steps.map((st, i) => (
                <li key={st.title} className="grid grid-cols-[2.25rem_1fr] gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">{i + 1}</span>
                  <div>
                    <h3 className="font-semibold">{st.title}</h3>
                    <p className="mt-1 text-[0.98rem] text-slate">{st.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <div data-reveal className="prose-col mt-10">
            <CallbackForm lang={lang} topic={s.waTopic} id="situation-callback" />
          </div>

          {/* Law table */}
          <section id="law" data-reveal aria-labelledby="law-h" className="mt-12">
            <h2 id="law-h" className="h-section">{t.lawTable}</h2>
            <div className="mt-5 rounded-lg border border-line bg-white">
              <table className="law-table w-full border-collapse text-left text-[0.95rem]">
                <caption className="sr-only">{t.lawTable}</caption>
                <thead className="bg-mist text-navy">
                  <tr>
                    {t.lawCols.map((col) => (
                      <th key={col} scope="col" className="px-4 py-3 font-semibold">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {c.law.map((r) => (
                    <tr key={r.subject}>
                      <th scope="row" className="px-4 py-3 font-normal sm:font-normal">{r.subject}</th>
                      <td data-label={t.lawShort[0]} className="px-4 py-3 font-semibold text-navy">{r.newLaw}</td>
                      <td data-label={t.lawShort[1]} className="px-4 py-3 text-slate">{r.oldLaw}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Documents */}
          <section id="documents" data-reveal aria-labelledby="docs-h" className="prose-col mt-12">
            <h2 id="docs-h" className="h-section">{t.documents}</h2>
            <ul className="mt-5 space-y-3">
              {c.documents.map((d) => (
                <li key={d} className="grid grid-cols-[1.25rem_1fr] gap-2">
                  <span aria-hidden="true" className="mt-[0.55em] h-2.5 w-2.5 rounded-sm border-2 border-calm" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Process timeline */}
          <section id="process" data-reveal aria-labelledby="process-h" className="prose-col mt-12">
            <h2 id="process-h" className="h-section">{t.process}</h2>
            <p className="mt-3 text-slate">{c.processIntro}</p>
            <ol className="mt-6 border-l-2 border-line">
              {c.stages.map((st) => (
                <li key={st.label} className="relative pb-6 pl-6 last:pb-0">
                  <span aria-hidden="true" className="absolute -left-[7px] top-[0.55em] h-3 w-3 rounded-full border-2 border-navy bg-paper" />
                  <h3 className="font-semibold">{st.label}</h3>
                  <p className="text-sm font-medium text-calm">{st.time}</p>
                  <p className="mt-1 text-[0.97rem] text-slate">{st.detail}</p>
                </li>
              ))}
            </ol>
            {c.localNote && <p className="mt-6 rounded-md bg-mist p-4 text-[0.97rem]">{c.localNote}</p>}
          </section>

          {/* FAQs */}
          <section id="faqs" data-reveal aria-labelledby="faqs-h" className="faq prose-col mt-12">
            <h2 id="faqs-h" className="h-section">{t.faqs}</h2>
            <div className="mt-5 divide-y divide-line rounded-lg border border-line bg-white">
              {c.faqs.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary className="flex items-start justify-between gap-4 px-4 py-4 font-semibold text-navy">
                    <h3 className="text-base font-semibold">{f.q}</h3>
                    <PlusIcon className="chev mt-1 h-5 w-5 shrink-0 text-slate" />
                  </summary>
                  <p className="px-4 pb-4 text-[0.98rem] text-slate">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Closing CTA */}
          <section data-reveal className="prose-col mt-10 rounded-2xl bg-night p-6 text-white">
            <p className="text-lg font-semibold text-white">{site.name[lang]}</p>
            <p className="mt-1 text-white/80">{site.chamber.line1[lang]}, {site.chamber.landmark[lang]}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={telHref} className="btn press bg-brass font-bold text-night hover:bg-brass-light" data-cta="call-end"><PhoneIcon />{site.phoneDisplay}</a>
              <a href={waHref(s.waTopic)} target="_blank" rel="noopener" className="btn-wa" data-cta="wa-end"><WhatsAppIcon />{t.whatsappConsult}</a>
            </div>
          </section>

          {s.related && s.related.length > 0 && (
            <nav aria-labelledby="related-h" className="prose-col mt-10">
              <h2 id="related-h" className="text-lg font-semibold">{t.related}</h2>
              <ul className="mt-3 space-y-2">
                {s.related.filter((r) => metaBySlug[r]).map((r) => (
                  <li key={r}>
                    <Link href={localePath(lang, `/situations/${r}`)} className="font-medium text-navy">{metaBySlug[r].query[lang]}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {(() => {
            const rel = articles.filter((a) => a.related?.includes(s.slug))
            return rel.length ? (
              <nav aria-labelledby="rel-articles-h" className="prose-col mt-8">
                <h2 id="rel-articles-h" className="text-lg font-semibold">{lang === 'en' ? 'Related articles' : 'संबंधित लेख'}</h2>
                <ul className="mt-3 space-y-2">
                  {rel.map((a) => (
                    <li key={a.slug}><Link href={localePath(lang, `/articles/${a.slug}`)} className="font-medium text-navy">{a.content[lang].title}</Link></li>
                  ))}
                </ul>
              </nav>
            ) : null
          })()}

          <p className="prose-col mt-8 text-sm text-slate">{t.infoOnly}</p>
        </div>

        {/* Desktop rail */}
        <aside className="hidden lg:block">
          <div className="sticky top-6 space-y-6">
            <nav aria-label={t.onThisPage} className="rounded-lg border border-line bg-white p-5">
              <p className="text-sm font-semibold text-navy">{t.onThisPage}</p>
              <ul className="mt-3 space-y-2 text-[0.93rem]">
                {toc.map((x) => (
                  <li key={x.id}><a href={`#${x.id}`} className="text-slate no-underline hover:text-navy hover:underline">{x.label}</a></li>
                ))}
              </ul>
            </nav>
            <div className="space-y-2">
              <a href={telHref} className="btn press w-full bg-brass font-bold text-night hover:bg-brass-light" data-cta="call-rail"><PhoneIcon />{site.phoneDisplay}</a>
              <a href={waHref(s.waTopic)} target="_blank" rel="noopener" className="btn-wa w-full" data-cta="wa-rail"><WhatsAppIcon />{t.whatsapp}</a>
            </div>
          </div>
        </aside>
      </div>
    </article>
  )
}
