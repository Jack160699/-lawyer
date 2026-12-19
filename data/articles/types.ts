import type { L } from '@/lib/site'
import type { Faq } from '@/data/situations/types'

export type ArticleSection = {
  h: string
  p?: string[]
  list?: string[]
  /** true = numbered steps */
  ordered?: boolean
}

export type ArticleCategory = 'criminal' | 'cyber' | 'money' | 'property' | 'family' | 'civil' | 'courts'

export type ArticleContent = {
  title: string
  /** Two warm, plain sentences speaking to the reader's situation (shown as the lead) */
  intro?: string
  metaTitle: string
  metaDescription: string
  /** Direct 2–3 line answer: featured snippet and AI extraction target */
  answer: string
  sections: ArticleSection[]
  faqs: Faq[]
}

export type Article = {
  slug: string
  category: ArticleCategory
  updated: string
  /** Card and breadcrumb label */
  label: L
  /** Hinglish topic for the WhatsApp pre-filled message */
  waTopic: string
  /** Search phrases this article answers (from Google autocomplete for Durg/Bhilai) */
  keywords: string[]
  /** Related situation guide slugs */
  related?: string[]
  content: { en: ArticleContent; hi: ArticleContent }
}
