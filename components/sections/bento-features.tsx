'use client'

import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, HandCoins, LayoutDashboard, Link2, Receipt } from 'lucide-react'
import { Section } from '@/components/shared/container'
import { Reveal } from '@/components/shared/reveal'
import { SectionHeading } from '@/components/shared/section-heading'
import { deal, plots, receipt } from '@/data/showcase'
import { useMessages } from '@/i18n/client'
import { cn } from '@/lib/utils'

const inView = { once: true, margin: '0px 0px -10% 0px' } as const
const plotColor = { available: 'var(--paid)', booked: 'var(--pending)', sold: 'var(--primary)' } as const

function InventoryVisual() {
  const reduce = useReducedMotion()
  return (
    <div className="grid grid-cols-10 gap-1.5" aria-hidden="true">
      {plots.slice(0, 40).map((p, i) => (
        <motion.span
          key={p.id}
          className="h-4 rounded"
          style={{ background: plotColor[p.status], opacity: p.status === 'sold' ? 0.55 : 0.9 }}
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: p.status === 'sold' ? 0.55 : 0.9 }}
          viewport={inView}
          transition={{ duration: 0.4, delay: i * 0.015 }}
        />
      ))}
    </div>
  )
}

function InstallmentsVisual() {
  const reduce = useReducedMotion()
  return (
    <div className="flex flex-wrap gap-2" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => {
        const state = i < deal.installmentsPaid ? 'paid' : i === deal.installmentsPaid ? 'due' : 'later'
        return (
          <motion.span
            key={i}
            className="size-5 rounded-full border-2 border-border"
            style={{ background: state === 'paid' ? 'var(--paid)' : state === 'due' ? 'var(--pending)' : 'transparent', borderColor: state === 'paid' ? 'var(--paid)' : state === 'due' ? 'var(--pending)' : undefined }}
            initial={reduce ? false : { scale: 0.6, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={inView}
            transition={{ delay: 0.1 + i * 0.05, duration: 0.3 }}
          />
        )
      })}
    </div>
  )
}

function ReceiptVisual() {
  const m = useMessages().features
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs" aria-hidden="true">
      <span className="num rounded-lg bg-paid-soft px-2.5 py-1.5 font-semibold text-paid-ink">{receipt.id} · {m.visuals.paid}</span>
      <Link2 className="size-4 shrink-0 text-primary" />
      <span className="num rounded-lg border border-dashed border-[var(--border-strong)] px-2.5 py-1.5 font-medium">{receipt.slipRef}</span>
      <span className="num rounded-lg bg-primary/10 px-2.5 py-1.5 font-semibold text-primary">{deal.plot}</span>
    </div>
  )
}

const bold = [
  { icon: LayoutDashboard, visual: <InventoryVisual /> },
  { icon: HandCoins, visual: <InstallmentsVisual /> },
  { icon: Receipt, visual: <ReceiptVisual /> },
]

/** The three main features, bold, on a dark blueprint band. The rest of the product is in the header's Features menu. */
export function BentoFeatures() {
  const all = useMessages()
  const m = all.features
  return (
    <Section id="features" tone="deep" className="hx-blueprint">
      <SectionHeading tone="deep" eyebrow={m.eyebrow} title={m.title} description={m.description} />
      <ul className="mt-12 grid gap-5 md:grid-cols-3">
        {bold.map((f, i) => {
          const Icon = f.icon
          const text = m.items[i]
          return (
            <Reveal as="li" key={i} delay={i * 0.08} className="flex">
              <div className={cn('flex w-full flex-col rounded-3xl border border-white/15 bg-white/[.06] p-6 backdrop-blur-sm sm:p-7', i === 0 && 'md:border-amber-400/40')}>
                <span className="mb-5 grid size-12 place-items-center rounded-2xl bg-amber-400 text-emerald-950">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="t-h3 text-white">{text.title}</h3>
                <p className="mt-2 text-sm leading-6 text-emerald-100/80">{text.desc}</p>
                <div className="mt-auto pt-6"><div className="rounded-2xl bg-card p-4">{f.visual}</div></div>
              </div>
            </Reveal>
          )
        })}
      </ul>
      <p className="mt-9 text-center">
        <button
          type="button"
          onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); window.dispatchEvent(new Event('open-features-menu')) }}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10">
          {all.megaMenu.browseAll} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
        </button>
      </p>
    </Section>
  )
}
