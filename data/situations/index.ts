import type { Situation } from './types'
import { situationsMeta } from './meta'

import anticipatoryBail from './content/anticipatory-bail-durg'
import bailAfterFir from './content/bail-after-fir-durg'
import bankFreeze from './content/bank-account-freeze-cyber-crime-durg'
import chequeBounce from './content/cheque-bounce-notice-durg'
import landDispute from './content/land-property-dispute-durg-bhilai'
import matrimonial from './content/domestic-violence-498a-durg'
import noticeSummon from './content/court-notice-summon-durg'

/**
 * situationsData — the complete array that drives every situation route.
 * To add a page: 1) add a row to meta.ts, 2) create content/<slug>.ts, 3) import it below.
 * Order follows meta.ts so the homepage grid order is controlled in one place.
 */
const registry: Record<string, Situation> = Object.fromEntries(
  [anticipatoryBail, bailAfterFir, bankFreeze, chequeBounce, landDispute, matrimonial, noticeSummon].map((s) => [s.slug, s]),
)

export const situationsData: Situation[] = situationsMeta.map((m) => {
  const s = registry[m.slug]
  if (!s) throw new Error(`Missing content file for situation "${m.slug}"`)
  return s
})

export function getSituation(slug: string) {
  return registry[slug]
}

export const publishedSituations = situationsData.filter((s) => !s.draft)

export type { Situation } from './types'
