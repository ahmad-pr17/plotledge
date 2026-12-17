'use client'

import { motion, useScroll, useSpring } from 'motion/react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ButtonLink } from '@/components/shared/button-link'
import { LanguageSwitcher } from '@/components/shared/language-switcher'
import { LocaleLink } from '@/components/shared/locale-link'
import { Logo } from '@/components/shared/logo'
import { MegaMenuList, MegaMenuPanel } from './mega-menu'
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { useDir, useMessages } from '@/i18n/client'
import { CRM_LOGIN_URL, CRM_SIGNUP_URL, DEMO_URL, NAV_LINKS } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Navbar() {
  const m = useMessages()
  const dir = useDir()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [feat, setFeat] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const open = () => setFeat(true)
    window.addEventListener('open-features-menu', open)
    return () => window.removeEventListener('open-features-menu', open)
  }, [])

  useEffect(() => {
    if (!feat) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setFeat(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [feat])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300',
        scrolled
          ? 'border-border bg-background/80 shadow-[0_8px_30px_-18px_rgb(var(--shadow-color)/.35)] backdrop-blur-xl'
          : 'border-transparent bg-background/40 backdrop-blur-sm',
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />
        <nav aria-label={m.common.nav.ariaMain} className="hidden items-center gap-1 lg:flex">
          <button
            type="button"
            aria-expanded={feat}
            aria-controls="mega-menu"
            onClick={() => setFeat((v) => !v)}
            className={cn('inline-flex min-h-11 items-center gap-1 whitespace-nowrap rounded-lg px-2 text-sm font-semibold transition-colors hover:bg-muted xl:px-3', feat ? 'bg-paid-soft text-paid-ink' : 'text-foreground')}>
            {m.common.nav.features}
            <ChevronDown className={cn('size-4 transition-transform', feat && 'rotate-180')} aria-hidden />
          </button>
          {NAV_LINKS.filter((l) => l.key !== 'features').map((l) => (
            <LocaleLink key={l.href} href={l.href} onClick={() => setFeat(false)} className="inline-flex min-h-11 items-center whitespace-nowrap rounded-lg px-2 text-sm font-medium xl:px-3 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
              {m.common.nav[l.key]}
            </LocaleLink>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          {/* One main button. Existing customers get a quiet text link; demo booking lives in the hero, the pricing page and the mobile menu. */}
          <ButtonLink href={CRM_LOGIN_URL} variant="link" className="text-muted-foreground hover:text-foreground">{m.common.header.login}</ButtonLink>
          <ButtonLink href={CRM_SIGNUP_URL}>{m.common.header.signup}</ButtonLink>
          <LanguageSwitcher />
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={<button type="button" aria-label={m.common.nav.openMenu} className="inline-grid size-11 place-items-center rounded-xl text-foreground transition-colors hover:bg-muted [&_svg]:size-5" />}
            >
              <Menu />
            </SheetTrigger>
            <SheetContent side={dir === 'rtl' ? 'left' : 'right'} className="p-0" showCloseButton={false}>
              <SheetHeader className="flex-row items-center justify-between border-b border-border px-5 py-3">
                <SheetTitle render={<div />}>
                  <Logo />
                </SheetTitle>
                <SheetClose
                  render={<button type="button" aria-label={m.common.nav.closeMenu} className="inline-grid size-11 place-items-center rounded-xl text-foreground transition-colors hover:bg-muted [&_svg]:size-5" />}
                >
                  <X />
                </SheetClose>
              </SheetHeader>
              <nav aria-label={m.common.nav.ariaMobile} className="flex flex-col px-5 py-4">
                <details className="group border-b border-border">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-lg font-medium text-foreground [&::-webkit-details-marker]:hidden">
                    {m.common.nav.features}
                    <ChevronDown className="size-5 text-primary transition-transform group-open:rotate-180" aria-hidden />
                  </summary>
                  <div className="pb-2"><MegaMenuList onNavigate={() => setOpen(false)} /></div>
                </details>
                {NAV_LINKS.filter((l) => l.key !== 'features').map((l) => (
                  <LocaleLink key={l.href} href={l.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center rounded-lg text-lg font-medium text-foreground transition-colors hover:text-primary">
                    {m.common.nav[l.key]}
                  </LocaleLink>
                ))}
                <div className="mt-5 flex flex-col gap-3 border-t border-border pt-5">
                  <ButtonLink href={CRM_SIGNUP_URL} size="lg" onClick={() => setOpen(false)}>{m.common.header.signup}</ButtonLink>
                  <ButtonLink href={DEMO_URL} variant="secondary" size="lg" onClick={() => setOpen(false)}>{m.common.header.demoFree}</ButtonLink>
                  <ButtonLink href={CRM_LOGIN_URL} variant="ghost" size="lg" onClick={() => setOpen(false)}>{m.common.header.login}</ButtonLink>
                  <LanguageSwitcher variant="inline" className="self-start" />
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      {feat && (
        <>
          <div aria-hidden onClick={() => setFeat(false)} className="fixed inset-x-0 bottom-0 top-16 z-[-1] hidden bg-foreground/25 lg:block" />
          <div id="mega-menu" role="region" aria-label={m.megaMenu.ariaLabel} className="absolute inset-x-0 top-full hidden border-b border-border bg-card shadow-[0_30px_50px_-30px_rgb(var(--shadow-color)/.45)] lg:block">
            <MegaMenuPanel onNavigate={() => setFeat(false)} />
          </div>
        </>
      )}
      <motion.div aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 origin-left rtl:origin-right bg-gradient-to-r rtl:bg-gradient-to-l from-emerald-500 to-amber-400" style={{ scaleX: progress }} />
    </header>
  )
}
