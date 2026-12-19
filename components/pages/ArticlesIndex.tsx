import Link from 'next/link'
import { localePath, ui } from '@/lib/i18n'
import type { Lang } from '@/lib/site'
import { articles, categoryOrder } from '@/data/articles'
import type { ArticleCategory } from '@/data/articles/types'

const CAT: Record<ArticleCategory, { en: string; hi: string }> = {
  criminal: { en: 'Police, FIR and criminal cases', hi: 'पुलिस, FIR और आपराधिक मामले' },
  cyber: { en: 'Cyber fraud and online harassment', hi: 'साइबर फ्रॉड और ऑनलाइन उत्पीड़न' },
  family: { en: 'Marriage, divorce and family', hi: 'विवाह, तलाक और परिवार' },
  property: { en: 'Land, house and inheritance', hi: 'जमीन, मकान और विरासत' },
  money: { en: 'Money, banks and loans', hi: 'पैसा, बैंक और लोन' },
  civil: { en: 'Consumer, documents and everyday law', hi: 'उपभोक्ता, दस्तावेज़ और रोज़मर्रा का कानून' },
  courts: { en: 'Courts and procedure', hi: 'न्यायालय और प्रक्रिया' },
}
import { abs, breadcrumbSchema, graph } from '@/lib/seo'
import { Breadcrumbs } from '../Breadcrumbs'
import { JsonLd } from '../JsonLd'

export function ArticlesIndex({ lang }: { lang: Lang }) {
  const t = ui[lang]
  const title = lang === 'en' ? 'Legal articles for Durg and Bhilai' : 'दुर्ग और भिलाई के लिए कानूनी लेख'
  const crumbs = [
    { name: t.nav.home, href: localePath(lang, '/') },
    { name: t.nav.articles, href: localePath(lang, '/articles') },
  ]
  return (
    <div className="wrap py-6 sm:py-10">
      <JsonLd
        data={graph(breadcrumbSchema(crumbs.map((b) => ({ name: b.name, path: b.href }))), {
          '@type': 'CollectionPage',
          url: abs(localePath(lang, '/articles')),
          name: title,
          inLanguage: lang === 'en' ? 'en-IN' : 'hi-IN',
          hasPart: articles.map((a) => ({ '@type': 'Article', headline: a.content[lang].title, url: abs(localePath(lang, `/articles/${a.slug}`)) })),
        })}
      />
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-5 text-[1.7rem] font-semibold tracking-tight sm:text-4xl">{title}</h1>
      <p className="prose-col mt-3 text-slate">
        {lang === 'en'
          ? 'Answers to what people in Durg, Bhilai and nearby areas most often search for: court case status, court marriage, divorce, Lok Adalat, certificates, consumer complaints and more.'
          : 'दुर्ग, भिलाई और आसपास के लोग सबसे ज़्यादा जो खोजते हैं, उनके जवाब: कोर्ट केस स्टेटस, कोर्ट मैरिज, तलाक, लोक अदालत, प्रमाण पत्र, उपभोक्ता शिकायत और बहुत कुछ।'}
      </p>
      <nav aria-label={lang === 'en' ? 'Topics' : 'विषय'} className="mt-6 flex flex-wrap gap-2">
        {categoryOrder.filter((c) => articles.some((a) => a.category === c)).map((c) => (
          <a key={c} href={`#${c}`} className="press rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-navy no-underline hover:border-navy">{CAT[c][lang]}</a>
        ))}
      </nav>
      {categoryOrder.filter((c) => articles.some((a) => a.category === c)).map((c) => (
        <section key={c} id={c} aria-labelledby={`${c}-h`} className="mt-12 scroll-mt-6">
          <h2 id={`${c}-h`} className="h-section">{CAT[c][lang]}</h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {articles.filter((a) => a.category === c).map((a) => (
              <li key={a.slug}>
                <Link href={localePath(lang, `/articles/${a.slug}`)} className="lift press group block h-full rounded-lg border border-line bg-white p-5 no-underline">
                  <h3 className="text-lg font-semibold leading-snug text-ink group-hover:text-navy">{a.content[lang].title}</h3>
                  <p className="mt-2 line-clamp-2 text-[0.95rem] text-slate">{a.content[lang].answer}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
