import type { L } from '@/lib/site'

export type Category = 'arrest-bail' | 'cyber-bank' | 'money' | 'property' | 'family' | 'notice'

/** Lightweight fields — safe to import into client components (mobile bar, selector grid). */
export type SituationMeta = {
  slug: string
  category: Category
  /** urgent = liberty or money at stake within hours */
  urgency: 'urgent' | 'soon' | 'standard'
  /** Hinglish topic used in the WhatsApp pre-filled message */
  waTopic: string
  /** Card label */
  label: L
  /** The way people type it into Google, shown on cards */
  query: L
  /** draft = indexed only after the advocate reviews and expands it (renders noindex, kept out of sitemap) */
  draft?: boolean
  related?: string[]
}

export type Step = { title: string; body: string }
export type LawRow = { subject: string; newLaw: string; oldLaw: string }
export type Stage = { label: string; time: string; detail: string }
export type Faq = { q: string; a: string }

export type SituationContent = {
  /** H1 */
  title: string
  metaTitle: string
  metaDescription: string
  /** 2-line direct answer, extracted by featured snippets and AI engines */
  answer: string
  steps: Step[]
  /** Optional one-line warning shown above the steps */
  caution?: string
  law: LawRow[]
  documents: string[]
  processIntro: string
  stages: Stage[]
  localNote?: string
  faqs: Faq[]
}

export type Situation = SituationMeta & {
  keywords: string[]
  updated: string
  content: { en: SituationContent; hi: SituationContent }
}
