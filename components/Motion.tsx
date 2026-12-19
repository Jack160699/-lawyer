'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import { track } from '@vercel/analytics'
import { gaEvent } from '@/lib/ga'

declare global {
  interface Window {
    __lenis?: Lenis
  }
}

/**
 * Site-wide motion.
 * - Inertial smooth scrolling for mouse wheels and trackpads. Phones keep their own native touch scroll,
 *   which people already trust; faking it on touch feels laggy.
 * - Reveal-on-scroll for elements marked data-reveal (once only, never on the way back up).
 * - A 10ms haptic tick on Android when Call or WhatsApp is tapped: the press is felt, not just seen.
 * Everything is skipped for reduced-motion users.
 */
export function Motion() {
  const pathname = usePathname()

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let lenis: Lenis | undefined
    if (!reduce) {
      lenis = new Lenis({
        autoRaf: true,
        anchors: { offset: -16 },
        lerp: 0.1,
        wheelMultiplier: 0.95,
        smoothWheel: true,
        syncTouch: false,
      })
      window.__lenis = lenis
    }

    const onTap = (e: Event) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href^="tel:"], a[href*="wa.me"]')
      if (a && 'vibrate' in navigator) {
        try {
          navigator.vibrate(10)
        } catch {
          /* not allowed */
        }
      }
    }
    document.addEventListener('pointerdown', onTap, { passive: true })

    // Count taps on every Call / WhatsApp / callback button by its data-cta name (e.g. call-hero,
    // wa-bar) and the page it was on. Shows under Events in Vercel Analytics (needs a Pro plan).
    const onCta = (e: Event) => {
      const el = (e.target as HTMLElement | null)?.closest?.<HTMLElement>('[data-cta]')
      const name = el?.dataset.cta
      if (!name) return
      track('cta', { name, page: window.location.pathname })
      // GA4: phone and WhatsApp taps as their own events (mark them as key events in GA4)
      gaEvent(name.startsWith('call') ? 'click_to_call' : name.startsWith('wa') ? 'whatsapp_click' : 'cta_click', {
        cta: name,
        page_path: window.location.pathname,
      })
    }
    document.addEventListener('click', onCta)

    // Back/forward cache: undo the language-switch fade if the page is restored
    const onShow = () => document.documentElement.classList.remove('is-leaving')
    window.addEventListener('pageshow', onShow)

    return () => {
      lenis?.destroy()
      window.__lenis = undefined
      document.removeEventListener('pointerdown', onTap)
      document.removeEventListener('click', onCta)
      window.removeEventListener('pageshow', onShow)
    }
  }, [])

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)'))
    if (!els.length) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          } else if (e.boundingClientRect.top < 0) {
            // already scrolled past (e.g. jumped to an anchor): show without animating
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  return null
}
