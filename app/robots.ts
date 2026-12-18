import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  return {
    // AI answer engines (GPTBot, OAI-SearchBot, PerplexityBot, Google-Extended, ClaudeBot…) are allowed
    // so the guides can be cited. Remove a bot here to opt out.
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  }
}
