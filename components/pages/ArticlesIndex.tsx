import Link from 'next/link'
import { localePath, ui } from '@/lib/i18n'
import type { Lang } from '@/lib/site'
import { articles } from '@/data/articles'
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
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {articles.map((a) => (
          <li key={a.slug}>
            <Link href={localePath(lang, `/articles/${a.slug}`)} className="lift press group block h-full rounded-lg border border-line bg-white p-5 no-underline">
              <p className="text-sm font-medium text-calm">{a.label[lang]}</p>
              <h2 className="mt-1.5 text-lg font-semibold leading-snug text-ink group-hover:text-navy">{a.content[lang].title}</h2>
              <p className="mt-2 line-clamp-3 text-[0.95rem] text-slate">{a.content[lang].answer}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
