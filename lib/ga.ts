/** Send a GA4 event when Google Analytics is loaded (does nothing otherwise). */
export function gaEvent(name: string, params: Record<string, string | number> = {}) {
  if (typeof window === 'undefined') return
  const w = window as unknown as { gtag?: (...args: unknown[]) => void }
  try {
    w.gtag?.('event', name, params)
  } catch {
    /* ignore */
  }
}
