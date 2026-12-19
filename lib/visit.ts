'use client'

/**
 * Every page load (first visit, refresh, new tab) is treated as a brand-new visit:
 * the BCI disclaimer shows, the language nudge plays, the page starts at the top.
 * Nothing is remembered in localStorage. State lives in memory only, so it survives moving between
 * pages inside the site (no reload) but is wiped by a refresh.
 *
 * One exception: switching Hindi/English reloads the page, and the visitor has just agreed seconds
 * earlier, so that single navigation carries the acceptance across (a one-time sessionStorage flag,
 * consumed on arrival and ignored if the arrival is itself a refresh).
 */
const CARRY_KEY = 'intro-carry-once'
let accepted = false
let carried = false
let initialised = false

function isReload() {
  try {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    return nav?.type === 'reload'
  } catch {
    return false
  }
}

function init() {
  if (initialised || typeof window === 'undefined') return
  initialised = true
  try {
    // Old builds stored a permanent acknowledgement; clear it so it can never hide the disclaimer.
    window.localStorage.removeItem('bci-disclaimer-ack-v1')
    window.sessionStorage.removeItem('lang-nudge-session-v2')
    const flag = window.sessionStorage.getItem(CARRY_KEY) === '1'
    window.sessionStorage.removeItem(CARRY_KEY)
    if (flag && !isReload()) {
      carried = true
      accepted = true
    }
  } catch {
    /* storage blocked: behave as a fresh visit */
  }
}

export function disclaimerAccepted() {
  init()
  return accepted
}

export function markDisclaimerAccepted() {
  accepted = true
}

/** True when this load came from the language toggle (no nudge needed: they just chose). */
export function cameFromLanguageSwitch() {
  init()
  return carried
}

/** Call right before the language toggle reloads into the other language. */
export function carryAcceptanceOnce() {
  try {
    if (accepted) window.sessionStorage.setItem(CARRY_KEY, '1')
  } catch {
    /* ignore */
  }
}
