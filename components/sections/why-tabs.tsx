'use client'

import { ArrowRight, BarChart3, CheckCircle2, ImageIcon, LayoutGrid, Megaphone, MessageSquareWarning, PieChart, Receipt, type LucideIcon } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { collectionsM, monthLabels } from '@/data/showcase'
import { useLocale, useMessages } from '@/i18n/client'
import { cn } from '@/lib/utils'
import { PLOT_ROWS, SELECTED } from './hero-visuals'
import { Tilt } from './hero-tilt'

const ORDER = ['ledger', 'leads', 'plots', 'investors', 'reports'] as const
type Tab = (typeof ORDER)[number]
const ICONS: Record<Tab, LucideIcon> = { ledger: Receipt, leads: Megaphone, plots: LayoutGrid, investors: PieChart, reports: BarChart3 }
const sourceTone = { facebook: 'bg-[#e6eefb] text-[#1a3f8f]', whatsapp: 'bg-[#e3f5e8] text-[#0b5a2a]', instagram: 'bg-[#fbe8f1] text-[#8a1f55]' } as const

/** The messy "before" card: tilted, with loose files and a quote. */
function Before({ heading, chips, quote }: { heading: string; chips: string[]; quote: string }) {
  return (
    <div className="card-solid flex h-full flex-col p-6 transition-transform duration-300 sm:p-8 lg:-rotate-[1.2deg] lg:hover:rotate-0">
      <p className="flex items-center gap-2 text-sm font-semibold text-overdue-ink"><MessageSquareWarning className="size-4" aria-hidden /> {heading}</p>
      <ul className="mt-6 flex flex-wrap gap-2" aria-hidden>
        {chips.map((c, i) => (
          <li key={c} className={cn('flex items-center gap-2 rounded-lg border border-border bg-muted px-3 py-2 text-xs text-muted-foreground shadow-sm', ['-rotate-2', 'rotate-1', '-rotate-1'][i % 3])}>
            <ImageIcon className="size-3.5" /> {c}
          </li>
        ))}
      </ul>
      <p className="mt-auto max-w-[92%] rounded-2xl rounded-es-sm bg-[#e3f5e8] px-4 py-3 pt-3 text-sm italic leading-6 text-[#0b3d22] shadow-sm">{quote}</p>
    </div>
  )
}

/** The clean "after" card: glossy and tilting like the hero cards. */
function After({ heading, sample, note, children }: { heading: string; sample: string; note: string; children: ReactNode }) {
  return (
    <Tilt className="h-full rounded-2xl">
      <div className="card-solid flex h-full flex-col !rounded-2xl p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-sm font-semibold text-paid-ink"><CheckCircle2 className="size-4" aria-hidden /> {heading}</p>
          <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground">{sample}</span>
        </div>
        <div className="mt-5 flex-1">{children}</div>
        <p className="mt-5 text-sm leading-6 text-muted-foreground">{note}</p>
      </div>
    </Tilt>
  )
}

function Pair({ before, after, beforeW = 'lg:basis-[42%]', afterW = 'lg:basis-[58%]' }: { before: ReactNode; after: ReactNode; beforeW?: string; afterW?: string }) {
  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-stretch lg:gap-0">
      <div className={cn('min-w-0', beforeW)}>{before}</div>
      <div aria-hidden className="hidden shrink-0 self-center rounded-full bg-amber-400 p-4 text-emerald-950 shadow-[0_10px_30px_-8px_rgb(251_191_36/.7)] ring-8 ring-[#073b2c] lg:z-10 lg:mx-3 lg:block"><ArrowRight className="size-6 rtl:-scale-x-100" /></div>
      <div className={cn('min-w-0', afterW)}>{after}</div>
    </div>
  )
}

function LeadsBoard() {
  const m = useMessages().whyTabs
  const t = m.leads
  return (
    <Pair
      beforeW="lg:basis-[34%]"
      afterW="lg:basis-[66%]"
      before={<Before heading={t.beforeHeading} chips={t.chips} quote={t.quote} />}
      after={
        <After heading={t.afterHeading} sample={m.sample} note={t.note}>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {t.columns.map((col, ci) => (
              <div key={col} className="rounded-xl bg-muted/70 p-2">
                <p className="mb-2 flex items-center justify-between px-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  {col}<span className="num rounded-full bg-card px-1.5 py-px">{t.cards.filter((c) => c.col === ci).length}</span>
                </p>
                <div className="flex flex-col gap-2">
                  {t.cards.filter((c) => c.col === ci).map((c) => (
                    <div key={c.name} className={cn('rounded-lg border border-border bg-card p-2.5 shadow-sm', 'lifted' in c && c.lifted && 'relative z-10 -rotate-2 scale-[1.04] border-amber-400 shadow-[0_14px_24px_-10px_rgb(6_56_42/.5)]', ci === 3 && 'border-paid/50')}>
                      <p className="text-[13px] font-semibold leading-tight">{c.name}</p>
                      <span className={cn('mt-1.5 inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold', sourceTone[c.kind as keyof typeof sourceTone])}>{c.source}</span>
                      <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-muted-foreground"><span className="grid size-4 place-items-center rounded-full bg-paid-soft text-[9px] font-bold text-paid-ink">{c.owner[0]}</span>{c.owner}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </After>
      }
    />
  )
}

function PlotsPanel() {
  const m = useMessages().whyTabs
  const t = m.plots
  const cells = PLOT_ROWS.join('').split('')
  const count = (k: string) => cells.filter((c) => c === k).length
  return (
    <Pair
      before={<Before heading={t.beforeHeading} chips={t.chips} quote={t.quote} />}
      after={
        <After heading={t.afterHeading} sample={m.sample} note={t.note}>
          <div dir="ltr" className="rounded-2xl bg-[#06382a] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-100/80">
              <span className="font-display text-sm font-bold text-white">{t.block}</span>
              <span className="flex gap-3">
                <span className="flex items-center gap-1.5"><i className="size-2.5 rounded-[3px] bg-[#0f7a56]" />{t.legend.sold} {count('S')}</span>
                <span className="flex items-center gap-1.5"><i className="size-2.5 rounded-[3px] border-[1.5px] border-dashed border-amber-400" />{t.legend.booked} {count('B')}</span>
                <span className="flex items-center gap-1.5"><i className="size-2.5 rounded-[3px] border-[1.5px] border-[#2f6a55]" />{t.legend.open} {count('A')}</span>
              </span>
            </div>
            <div className="grid grid-cols-8 gap-1.5" aria-hidden>
              {cells.map((c, i) => (
                <span key={i} className={cn('grid h-8 place-items-center rounded-md font-mono text-[10px] font-semibold',
                  i === SELECTED ? 'bg-amber-400 text-emerald-950 shadow-[0_0_0_2px_#06382a,0_0_0_4px_#fbbf24]' : c === 'S' ? 'bg-[#0f7a56] text-[#d6f1e4]' : c === 'B' ? 'border-[1.5px] border-dashed border-amber-400 bg-[#2b5a49] text-amber-200' : 'border-[1.5px] border-[#2f6a55] text-emerald-200/70')}>
                  {101 + i}
                </span>
              ))}
            </div>
          </div>
        </After>
      }
    />
  )
}

function InvestorsPanel() {
  const m = useMessages().whyTabs
  const t = m.investors
  const shares = [45, 30, 15, 10]
  const total = 1200000
  const number = new Intl.NumberFormat('en-IN')
  const colors = ['bg-primary', 'bg-[#16a34a]', 'bg-amber-400', 'bg-[#86efac]']
  return (
    <Pair
      before={<Before heading={t.beforeHeading} chips={t.chips} quote={t.quote} />}
      after={
        <After heading={t.afterHeading} sample={m.sample} note={t.note}>
          <div className="flex items-baseline justify-between rounded-xl bg-paid-soft px-4 py-3">
            <span className="text-sm text-paid-ink">{t.profit}</span>
            <span className="num font-mono text-lg font-semibold text-paid-ink">{t.profitValue}</span>
          </div>
          <ul className="mt-4 space-y-3">
            {shares.map((s, i) => (
              <li key={i}>
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-medium">{t.names[i]}</span>
                  <span className="num font-mono text-muted-foreground">{s}% · Rs {number.format((total * s) / 100)}</span>
                </div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-muted"><div className={cn('hx-bar h-full rounded-full', colors[i])} style={{ width: `${s * 2}%` }} /></div>
              </li>
            ))}
          </ul>
        </After>
      }
    />
  )
}

function ReportsPanel() {
  const m = useMessages().whyTabs
  const t = m.reports
  const locale = useLocale()
  const labels = monthLabels(locale)
  const max = Math.max(...collectionsM)
  return (
    <Pair
      before={<Before heading={t.beforeHeading} chips={t.chips} quote={t.quote} />}
      after={
        <After heading={t.afterHeading} sample={m.sample} note={t.note}>
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold">{t.title}</p>
            <span className="flex gap-1.5 text-xs font-semibold">
              {t.exports.map((x) => <span key={x} className="rounded-md bg-primary/10 px-2.5 py-1 text-primary">{x}</span>)}
            </span>
          </div>
          <div dir="ltr" className="mt-4 flex h-44 items-end gap-2 rounded-xl border border-border bg-background p-4">
            {collectionsM.map((v, i) => (
              <div key={i} className="flex h-full flex-1 flex-col justify-end gap-1.5">
                <span className="hx-bar block origin-bottom rounded-t-md bg-primary" style={{ height: `${(v / max) * 100}%`, transformOrigin: 'bottom', animationName: 'hx-grow', animationDelay: `${i * 0.07}s` }} />
                <span className="text-center text-[10px] text-muted-foreground">{labels[i]}</span>
              </div>
            ))}
          </div>
        </After>
      }
    />
  )
}

/** Tabs for the "Why Plot Ledge" section. The client ledger tab is built on the server and passed in; the others render here. */
export function WhyTabs({ ledger }: { ledger: ReactNode }) {
  const m = useMessages().whyTabs
  const [tab, setTab] = useState<Tab>('ledger')
  return (
    <div className="mt-10">
      <div role="tablist" aria-label={m.tabsLabel} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {ORDER.map((id) => {
          const Icon = ICONS[id]
          const active = tab === id
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`why-tab-${id}`}
              aria-selected={active}
              aria-controls="why-panel"
              onClick={() => setTab(id)}
              className={cn('inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors',
                active ? 'border-amber-400 bg-amber-400 text-emerald-950 shadow-[0_8px_20px_-8px_rgb(251_191_36/.7)]' : 'border-white/20 bg-white/5 text-emerald-50 hover:bg-white/10')}>
              <Icon className="size-4" aria-hidden /> {m.tabs[id]}
            </button>
          )
        })}
      </div>
      <div id="why-panel" role="tabpanel" aria-labelledby={`why-tab-${tab}`} key={tab} className="hx-lc mt-6 lg:min-h-[470px]">
        {tab === 'ledger' && ledger}
        {tab === 'leads' && <LeadsBoard />}
        {tab === 'plots' && <PlotsPanel />}
        {tab === 'investors' && <InvestorsPanel />}
        {tab === 'reports' && <ReportsPanel />}
      </div>
    </div>
  )
}
