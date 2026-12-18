import '../globals.css'
import '@fontsource/martel/700.css'
import '@fontsource/martel/800.css'
import { Shell } from '@/components/Shell'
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
    <html lang="en-IN">
      <Shell lang="en">{children}</Shell>
    </html>
  )
}
