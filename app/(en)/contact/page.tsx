import { ContactPage } from '@/components/pages/ContactPage'
import { staticMeta } from '@/lib/pageMeta'

export const metadata = staticMeta('contact', 'en')
export default function Page() {
  return <ContactPage lang="en" />
}
