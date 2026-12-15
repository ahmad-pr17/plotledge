'use client'

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, MessageCircle } from 'lucide-react'
import { ButtonLink } from '@/components/shared/button-link'
import { Container } from '@/components/shared/container'
import { Magnetic } from '@/components/shared/magnetic'
import { DEMO_URL, whatsappLink } from '@/lib/site'
import { useLocale, useMessages } from '@/i18n/client'
import { HeroLeads, HeroLedger, HeroPlotMap } from './hero-visuals'

const SLIDE_MS = 7000
const SLIDES = ['ledger', 'leads', 'map'] as const

// How the old slide leaves. The matching entrance for the card is the .hx-arrive-N class in globals.css.
export const EXITS = [
  { opacity: 0, rotateY: 28, x: -50, scale: 0.94, filter: 'blur(6px)' },
  { opacity: 0, y: -40, scale: 0.96, filter: 'blur(8px)' },
  { opacity: 0, scale: 1.1, filter: 'blur(12px)' },
  { opacity: 0, x: -120, rotate: -3 },
  { opacity: 0, y: 40, rotateX: 18, scale: 0.94 },
]
export const exitVariants = { exit: (n: number) => EXITS[n] }

export function Hero() {
  const all = useMessages()
  const m = all.hero
  const s = all.heroSlides
  const common = all.common
  // Chinese is written without spaces between words, so its headline pieces are joined directly.
  const joiner = useLocale() === 'zh' ? '' : ' '
  const reduce = useReducedMotion()
  const [slide, setSlide] = useState(0)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)
  const [fx, setFx] = useState(0)
  const fxRef = useRef(0)
  // A different random transition each time, never the same one twice in a row.
  const pickFx = () => {
    let n = Math.floor(Math.random() * EXITS.length)
    if (n === fxRef.current) n = (n + 1) % EXITS.length
    fxRef.current = n
    setFx(n)
  }

  const start = () => {
    if (timer.current) clearInterval(timer.current)
    if (reduce) return
    timer.current = setInterval(() => { pickFx(); setSlide((n) => (n + 1) % SLIDES.length) }, SLIDE_MS)
  }
  useEffect(() => {
    start()
    return () => { if (timer.current) clearInterval(timer.current) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce])

  const kind = SLIDES[slide]
  const copy = kind === 'leads'
    ? { eyebrow: s.leads.eyebrow, words: s.leads.title.words, tail: s.leads.title.tail, lead: s.leads.lead, trust: s.leads.trust }
    : { eyebrow: m.eyebrow, words: m.title.words, tail: m.title.tail, lead: kind === 'map' ? s.map.lead : m.lead, trust: m.trust }
  const labels = [s.tabs.ledger, s.tabs.leads, s.tabs.map]

  return (
    <section className="relative isolate overflow-hidden pb-8 pt-10 sm:pb-10 sm:pt-14 lg:pt-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="hx-aurora absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_50%,transparent)]" />
        <div className="hx-dots absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_40%,transparent_92%)]" />
      </div>
      <Container>
        <AnimatePresence mode="wait" initial={false} custom={fx}>
        <motion.div
          key={kind}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          custom={fx}
          variants={reduce ? { exit: { opacity: 0 } } : exitVariants}
          exit="exit"
          transition={{ duration: 0.32, ease: 'easeIn' }}
          className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-10 lg:min-h-[600px]">
          <div className="hx-lc flex flex-col items-start gap-6">
            <p className="card-solid inline-flex items-center gap-2 !rounded-full px-3 py-1.5 text-xs font-semibold text-primary">
              <span className="pulse-dot relative size-2 rounded-full bg-paid text-paid" aria-hidden />
              {copy.eyebrow}
            </p>
            <h1 className="t-hero text-foreground">
              {copy.words.join(joiner)}{joiner}
              <span className="hx-mark">{copy.tail}</span>
            </h1>
            <p className="t-lead measure text-muted-foreground">{copy.lead}</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Magnetic>
                <ButtonLink href={DEMO_URL} size="lg" className="w-full sm:w-auto">
                  {m.cta.primary} <ArrowRight className="rtl:-scale-x-100" />
                </ButtonLink>
              </Magnetic>
              <ButtonLink href={whatsappLink(common.whatsappMessage)} target="_blank" rel="noopener noreferrer" variant="secondary" size="lg">
                <MessageCircle aria-hidden /> {m.cta.whatsapp}
              </ButtonLink>
            </div>
            <p className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted-foreground">
              {copy.trust.map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5">
                  <Check className="size-4 text-paid" aria-hidden /> {t}
                </span>
              ))}
            </p>
          </div>
          <div className={`hx-arrive-${fx}`}>
            {kind === 'ledger' && <HeroLedger m={s.ledger} status={common.status} />}
            {kind === 'leads' && <HeroLeads m={s.leads} status={common.status} />}
            {kind === 'map' && <HeroPlotMap m={s.map} />}
          </div>
        </motion.div>
        </AnimatePresence>
        <div role="group" aria-label={s.pagerLabel} className="mt-4 flex justify-center gap-1">
          {labels.map((label, i) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              aria-current={slide === i}
              onClick={() => { if (i !== slide) pickFx(); setSlide(i); start() }}
              className="grid size-11 place-items-center">
              <span className={`relative block h-1 overflow-hidden rounded-full bg-[var(--border-strong)] transition-[width] duration-300 ${slide === i ? 'w-9' : 'w-3'}`}>
                {slide === i && !reduce && <span key={`p${slide}`} className="hx-prog absolute inset-0 bg-foreground" />}
                {slide === i && reduce && <span className="absolute inset-0 bg-foreground" />}
              </span>
            </button>
          ))}
        </div>
      </Container>
    </section>
  )
}
