import Link from 'next/link'
import { localePath, ui } from '@/lib/i18n'
import type { Lang } from '@/lib/site'
import { situationsData } from '@/data/situations'
import type { Category } from '@/data/situations/types'
import { breadcrumbSchema, graph } from '@/lib/seo'
import { Breadcrumbs } from '../Breadcrumbs'
import { JsonLd } from '../JsonLd'

const groups: { id: Category; en: string; hi: string }[] = [
  { id: 'arrest-bail', en: 'Arrest and bail', hi: 'गिरफ्तारी और जमानत' },
  { id: 'notice', en: 'Police and court notices', hi: 'पुलिस और कोर्ट नोटिस' },
  { id: 'cyber-bank', en: 'Cyber fraud and bank accounts', hi: 'साइबर फ्रॉड और बैंक अकाउंट' },
  { id: 'money', en: 'Money and cheque disputes', hi: 'पैसे और चेक के विवाद' },
  { id: 'family', en: 'Marriage and family', hi: 'विवाह और परिवार' },
  { id: 'property', en: 'Land and property', hi: 'जमीन और संपत्ति' },
]

export function SituationsIndex({ lang }: { lang: Lang }) {
  const t = ui[lang]
  const crumbs = [
    { name: t.nav.home, href: localePath(lang, '/') },
    { name: t.nav.situations, href: localePath(lang, '/situations') },
  ]
  return (
    <div className="wrap py-6 sm:py-10">
      <JsonLd data={graph(breadcrumbSchema(crumbs.map((b) => ({ name: b.name, path: b.href }))))} />
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-5 text-[1.7rem] font-semibold tracking-tight sm:text-4xl">
        {lang === 'en' ? 'Legal situations — Durg and Bhilai' : 'कानूनी स्थितियां — दुर्ग और भिलाई'}
      </h1>
      <p className="prose-col mt-3 text-slate">
        {lang === 'en'
          ? 'Pick the situation closest to yours. Each guide gives a short answer, the next steps, the new and old law sections, documents and how the matter runs in Durg courts.'
          : 'अपनी स्थिति से सबसे मिलती स्थिति चुनें। हर गाइड में सीधा जवाब, अगले कदम, नई और पुरानी धाराएं, दस्तावेज़ और दुर्ग कोर्ट में प्रक्रिया दी गई है।'}
      </p>

      <div className="mt-8 grid gap-10 md:grid-cols-2">
        {groups.map((g) => {
          const items = situationsData.filter((s) => s.category === g.id)
          if (!items.length) return null
          return (
            <section key={g.id} aria-labelledby={`g-${g.id}`}>
              <h2 id={`g-${g.id}`} className="border-b-2 border-navy pb-2 text-lg font-semibold">{lang === 'en' ? g.en : g.hi}</h2>
              <ul className="mt-3 space-y-4">
                {items.map((s) => (
                  <li key={s.slug}>
                    <Link href={localePath(lang, `/situations/${s.slug}`)} className="font-semibold text-navy">{s.query[lang]}</Link>
                    <p className="mt-0.5 text-[0.95rem] text-slate">{s.content[lang].answer.split(/(?<=[.।])\s/)[0]}</p>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}
