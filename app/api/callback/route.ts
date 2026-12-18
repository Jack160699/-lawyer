import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

// Best-effort in-memory rate limit (per server instance). Enough to stop casual abuse.
const hits = new Map<string, number[]>()
function limited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > 5
}

const clean = (v: unknown, max: number) => String(v ?? '').replace(/[\u0000-\u001f<>]/g, ' ').trim().slice(0, max)

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'bad_request' }, { status: 400 })
  }

  // Honeypot filled → pretend success, drop silently
  if (clean(body.website, 100)) return NextResponse.json({ ok: true })

  const name = clean(body.name, 80)
  const digits = String(body.phone ?? '').replace(/\D/g, '')
  const phone = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits
  if (name.length < 2 || !/^[6-9]\d{9}$/.test(phone)) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 422 })
  }

  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown'
  if (limited(ip)) return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429 })

  const topic = clean(body.topic, 120) || 'General'
  const page = clean(body.page, 200)
  const lang = body.lang === 'hi' ? 'hi' : 'en'
  const when = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
  const lead = { name, phone: `+91${phone}`, topic, page, lang, receivedAt: when }

  const tasks: Promise<Response>[] = []
  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, CALLBACK_WEBHOOK_URL } = process.env

  if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) {
    const text = `New callback request\nName: ${name}\nPhone: +91 ${phone}\nTopic: ${topic}\nPage: ${page}\nLanguage: ${lang}\nTime: ${when}`
    tasks.push(
      fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text }),
      }),
    )
  }
  if (CALLBACK_WEBHOOK_URL) {
    tasks.push(fetch(CALLBACK_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead) }))
  }

  if (!tasks.length) {
    // Nothing configured: tell the client to fall back to WhatsApp
    return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 })
  }

  const results = await Promise.allSettled(tasks)
  const delivered = results.some((r) => r.status === 'fulfilled' && r.value.ok)
  if (!delivered) {
    console.error('[callback] delivery failed', results)
    return NextResponse.json({ ok: false, error: 'delivery_failed' }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
