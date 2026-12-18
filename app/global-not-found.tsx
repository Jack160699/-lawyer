import './globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page not found | Advocate Vinod Nirmalkar',
  robots: { index: false },
}

export default function GlobalNotFound() {
  return (
    <html lang="en-IN">
      <body>
        <main className="wrap py-20">
          <h1 className="text-3xl font-semibold">This page does not exist</h1>
          <p className="mt-2 text-slate">यह पेज उपलब्ध नहीं है।</p>
          <p className="mt-6 flex gap-4">
            <Link href="/situations" className="btn-navy">See all situations</Link>
            <Link href="/hi/situations" className="btn-ghost">सभी स्थितियां</Link>
          </p>
        </main>
      </body>
    </html>
  )
}
