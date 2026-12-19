import { ArticlesIndex } from '@/components/pages/ArticlesIndex'
import { staticMeta } from '@/lib/pageMeta'

export const metadata = staticMeta('articles', 'hi')
export default function Page() {
  return <ArticlesIndex lang="hi" />
}
