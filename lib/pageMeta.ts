import { buildMetadata } from './seo'
import type { Lang } from './site'
import { getSituation } from '@/data/situations'
import { getArticle } from '@/data/articles'

const T = {
  home: {
    en: ['Advocate Vinod Nirmal | Legal Guidance — District Court Durg & Bhilai', 'Plain-language guidance for urgent legal situations in Durg and Bhilai: anticipatory bail, bail after arrest, bank account freeze, cheque bounce, land and family disputes. Advocate at District Court Durg.'],
    hi: ['अधिवक्ता विनोद निर्मल | कानूनी मार्गदर्शन — जिला न्यायालय दुर्ग व भिलाई', 'दुर्ग और भिलाई में अर्जेंट कानूनी स्थितियों की आसान जानकारी: अग्रिम जमानत, गिरफ्तारी के बाद जमानत, बैंक अकाउंट फ्रीज, चेक बाउंस, जमीन और पारिवारिक विवाद। जिला न्यायालय दुर्ग में अधिवक्ता।'],
  },
  situations: {
    en: ['Legal Situations in Durg & Bhilai — Step-by-Step Guides', 'Arrest, bail, police notice, bank freeze, cheque bounce, land and family disputes — what to do next, with BNS/BNSS and old IPC/CrPC sections, for Durg and Bhilai.'],
    hi: ['दुर्ग और भिलाई की कानूनी स्थितियां — कदम-दर-कदम गाइड', 'गिरफ्तारी, जमानत, पुलिस नोटिस, बैंक फ्रीज, चेक बाउंस, जमीन और पारिवारिक विवाद — आगे क्या करें, BNS/BNSS और पुरानी IPC/CrPC धाराओं के साथ, दुर्ग और भिलाई के लिए।'],
  },
  articles: {
    en: ['Legal Articles for Durg & Bhilai — Court Case Status, Court Marriage, Divorce, Lok Adalat', 'Plain-language answers for Durg and Bhilai: check court case status online, court marriage process, mutual divorce, Lok Adalat, legal heir and succession certificates, consumer complaints and more.'],
    hi: ['दुर्ग और भिलाई के लिए कानूनी लेख — केस स्टेटस, कोर्ट मैरिज, तलाक, लोक अदालत', 'दुर्ग और भिलाई के लिए आसान जवाब: ऑनलाइन कोर्ट केस स्टेटस, कोर्ट मैरिज की प्रक्रिया, आपसी सहमति से तलाक, लोक अदालत, वारिस और उत्तराधिकार प्रमाण पत्र, उपभोक्ता शिकायत और बहुत कुछ।'],
  },
  about: {
    en: ['About Advocate Vinod Nirmal — District Court Durg, Chhattisgarh', 'Advocate practising at the District & Sessions Court, Durg. Areas of practice, courts, areas covered (Durg, Bhilai, Patan, Dhamdha), chamber timings and directions near Patel Chowk.'],
    hi: ['अधिवक्ता विनोद निर्मल का परिचय — जिला न्यायालय दुर्ग, छत्तीसगढ़', 'जिला एवं सत्र न्यायालय, दुर्ग में प्रैक्टिस करने वाले अधिवक्ता। प्रैक्टिस के क्षेत्र, न्यायालय, सेवा क्षेत्र (दुर्ग, भिलाई, पाटन, धमधा), चैंबर का समय और पटेल चौक के पास रास्ता।'],
  },
  contact: {
    en: ['Contact Advocate Vinod Nirmal — Durg | Call, WhatsApp, Emergency Guide', 'Call or WhatsApp for legal guidance in Durg and Bhilai. Chamber at District Court Durg near Patel Chowk, timings, map, and what to do if someone has just been arrested.'],
    hi: ['अधिवक्ता विनोद निर्मल से संपर्क — दुर्ग | कॉल, WhatsApp, आपात मार्गदर्शन', 'दुर्ग और भिलाई में कानूनी मार्गदर्शन के लिए कॉल या WhatsApp करें। पटेल चौक के पास जिला न्यायालय दुर्ग में चैंबर, समय, नक्शा, और गिरफ्तारी होने पर क्या करें।'],
  },
} as const

type Key = keyof typeof T
const PATHS: Record<Key, string> = { home: '/', situations: '/situations', articles: '/articles', about: '/about', contact: '/contact' }

export function staticMeta(key: Key, lang: Lang) {
  const [title, description] = T[key][lang]
  return buildMetadata({ lang, path: PATHS[key], title, description })
}

export function situationMeta(slug: string, lang: Lang) {
  const s = getSituation(slug)
  if (!s) return {}
  const c = s.content[lang]
  return buildMetadata({
    lang,
    path: `/situations/${slug}`,
    title: c.metaTitle,
    description: c.metaDescription,
    keywords: s.keywords,
    noindex: s.draft,
    type: 'article',
  })
}

export function articleMeta(slug: string, lang: Lang) {
  const a = getArticle(slug)
  if (!a) return {}
  const c = a.content[lang]
  return buildMetadata({ lang, path: `/articles/${slug}`, title: c.metaTitle, description: c.metaDescription, keywords: a.keywords, type: 'article' })
}
