import { AboutPage } from '@/components/pages/AboutPage'
import { staticMeta } from '@/lib/pageMeta'

export const metadata = staticMeta('about', 'en')
export default function Page() {
  return <AboutPage lang="en" />
}
