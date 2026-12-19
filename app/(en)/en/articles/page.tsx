import { ArticlesIndex } from '@/components/pages/ArticlesIndex'
import { staticMeta } from '@/lib/pageMeta'

export const metadata = staticMeta('articles', 'en')
export default function Page() {
  return <ArticlesIndex lang="en" />
}
