import type { Metadata } from 'next'
import { site, type Lang } from './site'
import { localePath } from './i18n'
import type { Situation } from '@/data/situations/types'

export const abs = (path: string) => `${site.url}${path === '/' ? '' : path}` || site.url

type MetaInput = {
  lang: Lang
  /** language-neutral path, e.g. '/about' */
  path: string
  title: string
  description: string
  noindex?: boolean
  keywords?: string[]
  type?: 'website' | 'article'
}

export function buildMetadata({ lang, path, title, description, noindex, keywords, type = 'website' }: MetaInput): Metadata {
  const enUrl = abs(localePath('en', path))
  const hiUrl = abs(localePath('hi', path))
  const url = lang === 'en' ? enUrl : hiUrl
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
      languages: { 'hi-IN': hiUrl, 'en-IN': enUrl, 'x-default': hiUrl },
    },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: site.name[lang],
      locale: lang === 'en' ? 'en_IN' : 'hi_IN',
      alternateLocale: lang === 'en' ? ['hi_IN'] : ['en_IN'],
      images: [{ url: '/og.png', width: 1200, height: 630, alt: site.name.en }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
    formatDetection: { telephone: true },
    // Search Console / Bing ownership tags, set as Vercel environment variables (nothing printed when empty)
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
      other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined,
    },
  }
}

const ATTORNEY_ID = `${site.url}/#attorney`
const WEBSITE_ID = `${site.url}/#website`

/** Enrolment and qualifications as schema.org credentials, only when filled in lib/site.ts. */
export function credentials() {
  const creds: Record<string, unknown>[] = []
  for (const r of site.registrations)
    creds.push({ '@type': 'EducationalOccupationalCredential', credentialCategory: 'license', name: `${r.en} ${r.number}`, identifier: r.number })
  if (site.qualifications.en)
    creds.push({ '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: site.qualifications.en })
  return creds.length ? { hasCredential: creds } : {}
}

export function attorneySchema(lang: Lang) {
  const c = site.chamber
  return {
    '@type': ['Attorney', 'LegalService'],
    '@id': ATTORNEY_ID,
    name: site.name.en,
    alternateName: site.name.hi,
    url: site.url,
    telephone: `+${site.phone}`,
    ...(site.email ? { email: site.email } : {}),
    image: site.photo ? `${site.url}${site.photo}` : `${site.url}/og.png`,
    ...(site.profiles.length ? { sameAs: [...site.profiles] } : {}),
    ...credentials(),
    description:
      lang === 'en'
        ? 'Advocate practising at District & Sessions Court, Durg, Chhattisgarh — bail, criminal defence, cyber/bank freeze, cheque bounce, land and family matters for Durg, Bhilai and nearby areas.'
        : 'जिला एवं सत्र न्यायालय, दुर्ग, छत्तीसगढ़ में प्रैक्टिस करने वाले अधिवक्ता — दुर्ग, भिलाई और आसपास के लिए जमानत, आपराधिक बचाव, साइबर/बैंक फ्रीज, चेक बाउंस, जमीन और पारिवारिक मामले।',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${site.office.line1.en}, ${site.office.locality}`,
      addressLocality: c.city,
      addressRegion: c.region,
      postalCode: site.office.postalCode,
      addressCountry: c.country,
    },
    areaServed: [
      { '@type': 'City', name: 'Durg' },
      { '@type': 'City', name: 'Bhilai' },
      { '@type': 'City', name: 'Risali' },
      { '@type': 'City', name: 'Kumhari' },
      { '@type': 'City', name: 'Bhilai-Charoda' },
      { '@type': 'AdministrativeArea', name: 'Durg district' },
      { '@type': 'State', name: 'Chhattisgarh' },
    ],
    knowsLanguage: ['hi', 'en'],
    knowsAbout: site.practiceAreas.en,
    openingHoursSpecification: site.hours.schema.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    geo: { '@type': 'GeoCoordinates', latitude: site.office.lat, longitude: site.office.lng },
    hasMap: `https://www.google.com/maps?cid=${site.office.cid}`,
  }
}

export function websiteSchema(lang: Lang) {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: site.url,
    name: site.name[lang],
    inLanguage: ['en-IN', 'hi-IN'],
    publisher: { '@id': ATTORNEY_ID },
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
  }
}

export function faqSchema(faqs: { q: string; a: string }[], lang: Lang) {
  return {
    '@type': 'FAQPage',
    inLanguage: lang === 'en' ? 'en-IN' : 'hi-IN',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
}

export function situationPageSchema(s: Situation, lang: Lang) {
  const c = s.content[lang]
  const url = abs(localePath(lang, `/situations/${s.slug}`))
  return {
    '@type': ['WebPage', 'Article'],
    '@id': `${url}#page`,
    url,
    headline: c.title,
    description: c.metaDescription,
    abstract: c.answer,
    inLanguage: lang === 'en' ? 'en-IN' : 'hi-IN',
    dateModified: s.updated,
    author: { '@id': ATTORNEY_ID },
    publisher: { '@id': ATTORNEY_ID },
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@type': 'Thing', name: s.label.en },
    spatialCoverage: { '@type': 'Place', name: 'Durg and Bhilai, Chhattisgarh, India' },
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#short-answer'] },
  }
}

export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes }
}
