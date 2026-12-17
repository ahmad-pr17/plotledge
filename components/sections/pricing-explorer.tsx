'use client'

import { useEffect, useState } from 'react'
import { PricingCard } from '@/components/cards/pricing-card'
import { PricingTable } from '@/components/sections/pricing-table'
import { Reveal } from '@/components/shared/reveal'
import { detectCurrency, type Rates } from '@/lib/currency'
import { useMessages } from '@/i18n/client'
import { fmt } from '@/i18n/text'
import { cn } from '@/lib/utils'
import { plans, trialPlan, YEARLY_SAVING_PERCENT } from '@/data/pricing'

const all = [trialPlan, ...plans]

/** The /pricing page body: billing toggle, all four plans side by side (Enterprise included) and the full comparison table. */
export function PricingExplorer({ rates, compareTitle, compareLead }: { rates: Rates; compareTitle: string; compareLead: string }) {
  const m = useMessages().pricing
  const [yearly, setYearly] = useState(true)
  // Render PKR first so server and client markup match, then switch to the visitor's region.
  const [currency, setCurrency] = useState('PKR')
  useEffect(() => { setCurrency(detectCurrency(rates)) }, [rates])
  const goCompare = () => document.getElementById('compare')?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <>
      <Reveal className="flex flex-col items-center gap-4">
        <div role="radiogroup" aria-label={m.billing.label} className="inline-flex rounded-full border border-border bg-card p-1">
          {[{ v: false, label: m.billing.monthly }, { v: true, label: m.billing.yearly }].map((opt) => (
            <button
              key={String(opt.v)}
              type="button"
              role="radio"
              aria-checked={yearly === opt.v}
              onClick={() => setYearly(opt.v)}
              className={cn(
                'inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors',
                yearly === opt.v ? 'bg-brand text-white' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {opt.label}
              {opt.v && (
                <span className={cn('rounded-full px-2 py-0.5 text-xs font-bold', yearly ? 'bg-amber-400 text-emerald-950' : 'bg-pending-soft text-pending-ink')}>
                  {fmt(m.billing.save, { pct: YEARLY_SAVING_PERCENT })}
                </span>
              )}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">{currency !== 'PKR' ? m.currencyNote.converted : m.currencyNote.pkr}</p>
      </Reveal>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:items-stretch lg:gap-5">
        {all.map((plan, i) => (
          <Reveal key={plan.id} delay={i * 0.06} className="h-full">
            <PricingCard plan={plan} yearly={yearly} currency={currency} rates={rates} onCompare={plan.id === 'enterprise' ? undefined : goCompare} />
          </Reveal>
        ))}
      </div>

      <section id="compare" aria-labelledby="compare-title" className="mx-auto mt-20 max-w-4xl scroll-mt-24">
        <h2 id="compare-title" className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{compareTitle}</h2>
        <p className="mt-2 text-muted-foreground">{compareLead}</p>
        <PricingTable />
      </section>
    </>
  )
}
