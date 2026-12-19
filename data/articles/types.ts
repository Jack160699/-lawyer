import type { L } from '@/lib/site'
import type { Faq } from '@/data/situations/types'

export type ArticleSection = {
  h: string
  p?: string[]
  list?: string[]
  /** true = numbered steps */
  ordered?: boolean
}

export type ArticleContent = {
  title: string
  metaTitle: string
  metaDescription: string
  /** Direct 2–3 line answer: featured snippet and AI extraction target */
  answer: string
  sections: ArticleSection[]
  faqs: Faq[]
}

export type Article = {
  slug: string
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
