'use client'

import { LocaleLink } from '@/components/shared/locale-link'
import { useMessages } from '@/i18n/client'
import { rich } from '@/i18n/text'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { closeConsent, getServerConsent, getServerReopened, isReopened, readConsent, saveConsent, subscribe } from '@/lib/consent'

/**
 * Asks once whether Google Analytics cookies may be used. Accept and Reject are the same size and weight, and nothing
 * non-essential loads until the visitor chooses. "Cookie settings" links call reopenConsent() to show it again.
 */
export function CookieBanner() {
  const m = useMessages()
  const choice = useSyncExternalStore(subscribe, readConsent, getServerConsent)
  const reopened = useSyncExternalStore(subscribe, isReopened, getServerReopened)
  const ref = useRef<HTMLDivElement>(null)
  // A first-time visitor sees the page first: the banner comes after a few seconds or at the first scroll, tap or key press.
  // It is the biggest block of text on some pages, so showing it at once made it the "largest paint" and slowed that score.
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (ready) return
    const go = () => setReady(true)
    const t = window.setTimeout(go, 6000)
    const events = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const
    events.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }))
    return () => {
      window.clearTimeout(t)
      events.forEach((e) => window.removeEventListener(e, go))
    }
  }, [ready])
  const visible = (choice === 'none' && ready) || (reopened && choice !== 'unknown')

  // A reopened banner can be dismissed with Escape; the first-visit banner needs an answer.
  useEffect(() => {
    if (!visible || choice === 'none') return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeConsent() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [visible, choice])

  // Move focus into a banner the visitor opened on purpose, so keyboard and screen reader users land on it.
  useEffect(() => {
    if (visible && reopened) ref.current?.querySelector<HTMLButtonElement>('button')?.focus()
  }, [visible, reopened])

  if (!visible) return null

  const btn = 'inline-flex min-h-11 flex-1 items-center justify-center rounded-full border px-3 text-sm font-semibold transition-colors sm:px-5'

  return (
    <div className="cookie-banner fixed inset-x-0 bottom-0 z-[60] p-2 sm:inset-x-auto sm:bottom-4 sm:start-4 sm:max-w-md sm:p-0">
      <div
        ref={ref}
        role="region"
        aria-labelledby="cookie-banner-title"
        className="rounded-2xl border border-[var(--border-strong)] bg-card p-4 text-card-foreground sm:p-5 shadow-[0_20px_50px_-20px_rgb(var(--shadow-color)/.45)]"
      >
        <h2 id="cookie-banner-title" className="sr-only font-display text-base font-bold text-foreground sm:not-sr-only">{m.common.cookieBanner.title}</h2>
        <p className="text-xs leading-5 text-muted-foreground sm:mt-2 sm:text-sm sm:leading-6">
          {rich(m.common.cookieBanner.body, {
            link: (c) => <LocaleLink href="/cookie-policy" className="font-semibold text-primary underline underline-offset-2">{c}</LocaleLink>,
          })}
        </p>
        <div className="mt-3 flex gap-2 sm:mt-4">
          <button type="button" onClick={() => saveConsent('rejected')} className={`${btn} border-[var(--border-strong)] bg-card text-foreground hover:bg-secondary`}>
            {m.common.cookieBanner.reject}
          </button>
          <button type="button" onClick={() => saveConsent('accepted')} className={`${btn} border-transparent bg-brand text-white hover:bg-primary`}>
            {m.common.cookieBanner.accept}
          </button>
        </div>
      </div>
    </div>
  )
}
