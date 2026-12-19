import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    globalNotFound: true,
  },
  // Hindi moved from /hi to the root; keep old links working.
  // The old vercel.app addresses send visitors and Google to durglawyer.in (one official address,
  // no duplicate pages in search results). Preview deployments keep their own addresses.
  async redirects() {
    const oldHosts = ['advocatevinodnirmal.vercel.app', 'advocatevinodnirmalkar.vercel.app', 'advocate-vinod-nirmalkar-swart.vercel.app']
    return [
      ...oldHosts.map((host) => ({
        source: '/:path*',
        has: [{ type: 'host' as const, value: host }],
        destination: 'https://durglawyer.in/:path*',
        permanent: true,
      })),
      { source: '/hi', destination: '/', permanent: true },
      { source: '/hi/:path*', destination: '/:path*', permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
}

export default nextConfig
