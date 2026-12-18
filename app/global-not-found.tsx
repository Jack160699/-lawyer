import './globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Page not found | Advocate Vinod Nirmal',
  robots: { index: false },
}

export default function GlobalNotFound() {
  return (
    <html lang="hi-IN">
      <body>
        <main className="wrap py-20">
          <h1 className="text-3xl font-semibold">यह पेज उपलब्ध नहीं है</h1>
          <p className="mt-2 text-slate" lang="en">This page does not exist.</p>
          <p className="mt-6 flex gap-4">
            <Link href="/situations" className="btn-navy">सभी स्थितियां</Link>
            <Link href="/en/situations" className="btn-ghost">See all situations</Link>
          </p>
        </main>
      </body>
    </html>
  )
}
