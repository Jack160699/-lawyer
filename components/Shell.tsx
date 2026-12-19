import type { Lang } from '@/lib/site'
import { Analytics } from '@vercel/analytics/next'
import { GoogleAnalytics } from '@next/third-parties/google'
import { Header } from './Header'
import { Footer } from './Footer'
import { MobileActionBar } from './MobileActionBar'
import { DisclaimerModal } from './DisclaimerModal'
import { JsonLd } from './JsonLd'
import { Motion } from './Motion'
import { attorneySchema, graph, websiteSchema } from '@/lib/seo'

/** Shared <body> contents for the English and Hindi root layouts. */
export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <body>
      <JsonLd data={graph(attorneySchema(lang), websiteSchema(lang))} />
      <Header lang={lang} />
      <main id="main">{children}</main>
      <Footer lang={lang} />
      <MobileActionBar lang={lang} />
      <DisclaimerModal lang={lang} />
      <Motion />
      <Analytics />
      {/* Google Analytics 4: switched on by the NEXT_PUBLIC_GA_ID environment variable (G-XXXXXXX) */}
      {process.env.NEXT_PUBLIC_GA_ID ? <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} /> : null}
    </body>
  )
}
