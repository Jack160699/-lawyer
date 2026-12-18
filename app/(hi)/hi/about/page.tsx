import { AboutPage } from '@/components/pages/AboutPage'
import { staticMeta } from '@/lib/pageMeta'

export const metadata = staticMeta('about', 'hi')
export default function Page() {
  return <AboutPage lang="hi" />
}
