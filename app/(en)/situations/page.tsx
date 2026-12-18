import { SituationsIndex } from '@/components/pages/SituationsIndex'
import { staticMeta } from '@/lib/pageMeta'

export const metadata = staticMeta('situations', 'en')
export default function Page() {
  return <SituationsIndex lang="en" />
}
