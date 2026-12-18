import { SituationsIndex } from '@/components/pages/SituationsIndex'
import { staticMeta } from '@/lib/pageMeta'

export const metadata = staticMeta('situations', 'hi')
export default function Page() {
  return <SituationsIndex lang="hi" />
}
