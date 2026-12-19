import sitemap from '@/app/sitemap'
import { site } from '@/lib/site'

/**
 * Notifies IndexNow (Bing, Yandex, Seznam, Naver and other engines) of every URL in the sitemap.
 * Open /api/indexnow?token=<INDEXNOW_PING_TOKEN> after publishing or updating pages.
 * The key file /20fe9801e25ad0582bace915f3a8710e.txt proves ownership of the domain.
 */
const KEY = '20fe9801e25ad0582bace915f3a8710e'

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  const token = new URL(req.url).searchParams.get('token')
  if (!process.env.INDEXNOW_PING_TOKEN || token !== process.env.INDEXNOW_PING_TOKEN) {
    return Response.json({ ok: false, error: 'forbidden' }, { status: 403 })
  }
  const urlList = sitemap().map((e) => e.url)
  const host = new URL(site.url).host
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key: KEY, keyLocation: `${site.url}/${KEY}.txt`, urlList }),
  })
  return Response.json({ ok: res.ok, status: res.status, submitted: urlList.length, urls: urlList })
}
