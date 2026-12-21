import { situationsData } from '@/data/situations'
import { articles } from '@/data/articles'
import { localePath } from '@/lib/i18n'
import { abs } from '@/lib/seo'
import { site } from '@/lib/site'

export const dynamic = 'force-static'

/** llms.txt — a plain summary for AI answer engines (see llmstxt.org). */
export function GET() {
  const lines = [
    `# ${site.name.en} (${site.name.hi})`,
    '',
    `> Advocate practising at the District & Sessions Court, Durg, Chhattisgarh, India. Plain-language legal guides for people in Durg, Bhilai and nearby areas, in English and Hindi, referencing the new criminal laws (BNS 2023, BNSS 2023, in force from 1 July 2024) alongside old IPC/CrPC sections. Informational only; not advertising or solicitation under BCI Rule 36.`,
    '',
    `Phone/WhatsApp: +${site.phone}`,
    `Office: ${site.office.line1.en}, ${site.office.area.en}, ${site.chamber.region} ${site.office.postalCode} (Plus code ${site.office.plusCode}) — Google Maps: ${site.office.mapUrl}`,
    `Chamber: ${site.chamber.line1.en}, ${site.chamber.landmark.en}, ${site.chamber.region} ${site.chamber.postalCode}`,
    `Areas: ${site.areas.en.join(', ')}`,
    '',
    '## Situation guides',
    ...situationsData
      .filter((s) => !s.draft)
      .flatMap((s) => [
        `- [${s.content.en.title}](${abs(localePath('en', `/situations/${s.slug}`))}): ${s.content.en.answer}`,
        `- [${s.content.hi.title}](${abs(localePath('hi', `/situations/${s.slug}`))}) (Hindi)`,
      ]),
    '',
    '## Articles',
    ...articles.flatMap((a) => [
      `- [${a.content.en.title}](${abs(localePath('en', `/articles/${a.slug}`))}): ${a.content.en.answer}`,
      `- [${a.content.hi.title}](${abs(localePath('hi', `/articles/${a.slug}`))}) (Hindi)`,
    ]),
    '',
    '## Pages',
    `- [About](${abs('/about')})`,
    `- [Contact and emergency guide](${abs('/contact')})`,
    `- [All situations](${abs('/situations')})`,
    '',
  ]
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
