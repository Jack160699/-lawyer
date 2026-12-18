import { notFound } from 'next/navigation'
import { SituationPage } from '@/components/pages/SituationPage'
import { getSituation, situationsData } from '@/data/situations'
import { situationMeta } from '@/lib/pageMeta'

export const dynamicParams = false
export function generateStaticParams() {
  return situationsData.map((s) => ({ slug: s.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  return situationMeta(slug, 'en')
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const s = getSituation(slug)
  if (!s) notFound()
  return <SituationPage s={s} lang="en" />
}
