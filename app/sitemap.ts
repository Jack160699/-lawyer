import type { MetadataRoute } from 'next'
import { publishedSituations } from '@/data/situations'
import { articles } from '@/data/articles'
import { localePath } from '@/lib/i18n'
import { abs } from '@/lib/seo'
import { site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: { path: string; lastModified: string; priority: number }[] = [
    { path: '/', lastModified: site.lastReviewed, priority: 1 },
    { path: '/situations', lastModified: site.lastReviewed, priority: 0.8 },
    ...publishedSituations.map((s) => ({ path: `/situations/${s.slug}`, lastModified: s.updated, priority: 0.9 })),
    { path: '/articles', lastModified: site.lastReviewed, priority: 0.7 },
    ...articles.map((a) => ({ path: `/articles/${a.slug}`, lastModified: a.updated, priority: 0.7 })),
    { path: '/about', lastModified: site.lastReviewed, priority: 0.6 },
    { path: '/contact', lastModified: site.lastReviewed, priority: 0.7 },
  ]
  return entries.flatMap((e) =>
    (['hi', 'en'] as const).map((lang) => ({
      url: abs(localePath(lang, e.path)),
      lastModified: e.lastModified,
      changeFrequency: 'monthly' as const,
      priority: lang === 'hi' ? e.priority : Math.round(Math.max(0.1, e.priority - 0.1) * 10) / 10,
      alternates: { languages: { 'hi-IN': abs(localePath('hi', e.path)), 'en-IN': abs(localePath('en', e.path)) } },
    })),
  )
}
