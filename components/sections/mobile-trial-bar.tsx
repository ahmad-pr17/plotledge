'use client'

import { useEffect, useState } from 'react'
import { ButtonLink } from '@/components/shared/button-link'
import { useMessages } from '@/i18n/client'
import { CRM_SIGNUP_URL } from '@/lib/site'

/** Phones only: a bar with the sign-up button that appears once the visitor scrolls past the top of a long page. */
export function MobileTrialBar() {
  const m = useMessages()
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <div
      data-place="mobile-bar"
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card/95 p-3 pe-20 backdrop-blur transition-transform duration-300 md:hidden ${show ? 'translate-y-0' : 'translate-y-full'}`}
    >
      <ButtonLink href={CRM_SIGNUP_URL} size="lg" className="w-full" tabIndex={show ? 0 : -1}>{m.pricing.card.startTrial}</ButtonLink>
    </div>
  )
}
