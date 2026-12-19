import '../../globals.css'
import '@fontsource-variable/anek-devanagari/wght.css'
import 'lenis/dist/lenis.css'
import { Shell } from '@/components/Shell'
import { HEAD_SCRIPT } from '@/lib/headScript'
import { site } from '@/lib/site'
import type { Metadata } from 'next'

export { viewport } from '@/lib/viewport'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name.en,
  icons: { icon: '/favicon.svg' },
}

export default function EnglishRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
      </head>
      <Shell lang="en">{children}</Shell>
    </html>
  )
}
