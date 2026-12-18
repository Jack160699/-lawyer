import '../../globals.css'
import '@fontsource/martel/700.css'
import '@fontsource/martel/800.css'
import { Shell } from '@/components/Shell'
import { site } from '@/lib/site'
import type { Metadata } from 'next'

export { viewport } from '@/lib/viewport'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name.hi,
  icons: { icon: '/favicon.svg' },
}

export default function HindiRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi-IN">
      <Shell lang="hi">{children}</Shell>
    </html>
  )
}
