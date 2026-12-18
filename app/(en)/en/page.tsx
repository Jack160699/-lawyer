import { HomePage } from '@/components/pages/HomePage'
import { staticMeta } from '@/lib/pageMeta'

export const metadata = staticMeta('home', 'en')
export default function Page() {
  return <HomePage lang="en" />
}
