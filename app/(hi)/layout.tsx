import '../globals.css'
import '@fontsource-variable/anek-devanagari/wght.css'
import 'lenis/dist/lenis.css'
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
    <html lang="hi-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <Shell lang="hi">{children}</Shell>
    </html>
  )
}
