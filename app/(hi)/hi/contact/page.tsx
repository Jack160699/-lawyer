import { ContactPage } from '@/components/pages/ContactPage'
import { staticMeta } from '@/lib/pageMeta'

export const metadata = staticMeta('contact', 'hi')
export default function Page() {
  return <ContactPage lang="hi" />
}
