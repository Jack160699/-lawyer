import type { SituationMeta } from './types'

/**
 * Lightweight index of every situation page. Add a row here + a content file in ./content
 * and register it in ./index.ts — routes, sitemap, hreflang, schema and the homepage grid
 * all update automatically. Designed to scale to hundreds of pages.
 */
export const situationsMeta: SituationMeta[] = [
  {
    slug: 'anticipatory-bail-durg',
    category: 'arrest-bail',
    urgency: 'urgent',
    waTopic: 'Anticipatory Bail (agrim jamanat)',
    label: { en: 'Fear of arrest — anticipatory bail', hi: 'गिरफ्तारी का डर — अग्रिम जमानत' },
    query: { en: 'Anticipatory bail in Durg court', hi: 'दुर्ग कोर्ट में अग्रिम जमानत कैसे मिलेगी?' },
    related: ['bail-after-fir-durg', 'court-notice-summon-durg', 'domestic-violence-498a-durg'],
  },
  {
    slug: 'bail-after-fir-durg',
    category: 'arrest-bail',
    urgency: 'urgent',
    waTopic: 'arrest ke baad bail',
    label: { en: 'Family member arrested — bail after FIR', hi: 'परिवार का सदस्य गिरफ्तार — FIR के बाद जमानत' },
    query: { en: 'What to do in 24 hours after arrest', hi: 'FIR या गिरफ्तारी के बाद अगले 24 घंटे में क्या करें?' },
    related: ['anticipatory-bail-durg', 'court-notice-summon-durg', 'domestic-violence-498a-durg'],
  },
  {
    slug: 'bank-account-freeze-cyber-crime-durg',
    category: 'cyber-bank',
    urgency: 'urgent',
    waTopic: 'bank account freeze / cyber cell lien',
    label: { en: 'Bank account frozen by cyber cell', hi: 'साइबर सेल ने बैंक अकाउंट फ्रीज किया' },
    query: { en: 'How to unfreeze a bank account', hi: 'बैंक अकाउंट फ्रीज हो जाए तो अनफ्रीज कैसे कराएं?' },
    related: ['court-notice-summon-durg', 'cheque-bounce-notice-durg', 'anticipatory-bail-durg'],
  },
  {
    slug: 'cheque-bounce-notice-durg',
    category: 'money',
    urgency: 'soon',
    waTopic: 'cheque bounce notice',
    label: { en: 'Cheque bounce notice or case', hi: 'चेक बाउंस नोटिस या केस' },
    query: { en: 'Received a cheque bounce notice', hi: 'चेक बाउंस नोटिस मिलने पर क्या करें?' },
    draft: true,
    related: ['court-notice-summon-durg', 'bank-account-freeze-cyber-crime-durg'],
  },
  {
    slug: 'land-property-dispute-durg-bhilai',
    category: 'property',
    urgency: 'standard',
    waTopic: 'zameen / namantaran vivad',
    label: { en: 'Land, mutation and partition dispute', hi: 'जमीन, नामांतरण और बंटवारा विवाद' },
    query: { en: 'Land and namantaran disputes in Durg-Bhilai', hi: 'जमीन विवाद, नामांतरण और बंटवारा मामले' },
    draft: true,
    related: ['court-notice-summon-durg'],
  },
  {
    slug: 'domestic-violence-498a-durg',
    category: 'family',
    urgency: 'soon',
    waTopic: '498A / dahej pratadna case',
    label: { en: '498A, dowry or family dispute case', hi: '498A, दहेज प्रताड़ना या पारिवारिक केस' },
    query: { en: '498A case filed against family', hi: 'दहेज प्रताड़ना या पारिवारिक विवाद केस' },
    draft: true,
    related: ['anticipatory-bail-durg', 'court-notice-summon-durg', 'bail-after-fir-durg'],
  },
  {
    slug: 'court-notice-summon-durg',
    category: 'notice',
    urgency: 'soon',
    waTopic: 'police notice / court summon',
    label: { en: 'Police notice or court summons received', hi: 'पुलिस नोटिस या कोर्ट समन आया' },
    query: { en: 'Police notice under BNSS 35 or court summons', hi: 'पुलिस या कोर्ट से नोटिस आए तो क्या करें?' },
    draft: true,
    related: ['anticipatory-bail-durg', 'bail-after-fir-durg', 'cheque-bounce-notice-durg'],
  },
]

export const metaBySlug = Object.fromEntries(situationsMeta.map((s) => [s.slug, s])) as Record<string, SituationMeta>
