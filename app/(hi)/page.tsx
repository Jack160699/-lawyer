import { HomePage } from '@/components/pages/HomePage'
import { staticMeta } from '@/lib/pageMeta'

export const metadata = staticMeta('home', 'hi')
export default function Page() {
  return <HomePage lang="hi" />
}
