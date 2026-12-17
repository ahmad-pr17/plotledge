'use client'

import { ArrowRight, BarChart3, CheckCircle2, ImageIcon, LayoutGrid, Megaphone, MessageSquareWarning, PieChart, Receipt, Sheet, type LucideIcon } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { collectionsM, installments, monthLabels, receipt } from '@/data/showcase'
import { CURRENCY_PREFIX } from '@/lib/format'
import { useLocale, useMessages } from '@/i18n/client'
import { cn } from '@/lib/utils'
import { EXITS, exitVariants } from './hero'
import { PLOT_ROWS, SELECTED } from './hero-visuals'
import { Tilt } from './hero-tilt'

const ORDER = ['ledger', 'leads', 'plots', 'investors', 'reports'] as const
type Tab = (typeof ORDER)[number]
const ICONS: Record<Tab, LucideIcon> = { ledger: Receipt, leads: Megaphone, plots: LayoutGrid, investors: PieChart, reports: BarChart3 }
const sourceTone = { facebook: 'bg-[#e6eefb] text-[#1a3f8f]', whatsapp: 'bg-[#e3f5e8] text-[#0b5a2a]', instagram: 'bg-[#fbe8f1] text-[#8a1f55]' } as const

/** The messy "before" card: tilted, with loose files and a quote. */
function Before({ heading, chips, quote, children }: { heading: string; chips: string[]; quote: string; children?: ReactNode }) {
  return (
    <div className="card-solid flex h-full flex-col p-6 transition-transform duration-300 sm:p-8 lg:-rotate-[1.2deg] lg:hover:rotate-0">
      <p className="flex items-center gap-2 text-sm font-semibold text-overdue-ink"><MessageSquareWarning className="size-4" aria-hidden /> {heading}</p>
      {children}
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
function After({ heading, note, children }: { heading: string; note: string; children: ReactNode }) {
  return (
    <Tilt className="h-full rounded-2xl">
      <div className="card-solid flex h-full flex-col !rounded-2xl p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-sm font-semibold text-paid-ink"><CheckCircle2 className="size-4" aria-hidden /> {heading}</p>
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

const badgeStyle = { Paid: 'bg-paid-soft text-paid-ink', Pending: 'bg-pending-soft text-pending-ink', Overdue: 'bg-overdue-soft text-overdue-ink' } as const
const badgeDot = { Paid: 'bg-paid', Pending: 'bg-pending', Overdue: 'bg-overdue' } as const

/** The client ledger tab: the messy spreadsheet on the left, the clear ledger with its receipt on the right. */
function LedgerPanel() {
  const m = useMessages().problem
  const locale = useLocale()
  const number = new Intl.NumberFormat(`${locale}-u-nu-latn`)
  const rs = (amount: number) => `${CURRENCY_PREFIX} ${number.format(Math.round(amount))}`
  const rows = installments.filter((i) => ['i1', 'i2', 'i5', 'i7'].includes(i.id))
  const badge = (status: keyof typeof m.clear.status) => (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold', badgeStyle[status])}>
      <span aria-hidden className={cn('size-1.5 rounded-full', badgeDot[status])} />
      {m.clear.status[status]}
    </span>
  )
  return (
    <Pair
      before={
        <Before heading={m.messy.heading} chips={['IMG-4471.jpg', 'Screenshot (3).png', 'slip final2.jpg']} quote={m.messy.quote}>
          <div className="mt-5 overflow-hidden rounded-xl border border-border bg-background">
            <div className="flex items-center gap-2 border-b border-border bg-muted px-3 py-2 text-xs text-muted-foreground" dir="ltr"><Sheet className="size-3.5" aria-hidden /> payments_FINAL_v7(1).xlsx</div>
            <table role="presentation" className="w-full text-start text-xs">
              <tbody>
                {m.messy.rows.map((r, i) => (
                  <tr key={i} className="border-b border-border last:border-0">
                    {r.map((c, j) => <td key={j} className={cn('px-3 py-2.5 text-muted-foreground', (c.includes('?') || !c) && 'underline decoration-wavy decoration-overdue/60 decoration-1 underline-offset-4')}>{c || <span className="text-overdue-ink">?</span>}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Before>
      }
      after={
        <After heading={m.clear.heading} note={m.clear.note}>
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <table className="w-full text-start text-sm">
              <caption className="sr-only">{m.clear.tableCaption}</caption>
              <thead className="bg-muted text-xs tracking-normal text-muted-foreground">
                <tr><th scope="col" className="px-1.5 min-[360px]:px-3 py-2">{m.clear.columns.plot}</th><th scope="col" className="px-1.5 min-[360px]:px-3 py-2">{m.clear.columns.amount}</th><th scope="col" className="px-1.5 min-[360px]:px-3 py-2">{m.clear.columns.status}</th></tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-t border-border">
                    <td className="num px-1.5 min-[360px]:px-3 py-2.5 font-medium text-foreground">{r.plot}</td>
                    <td className="num px-1.5 min-[360px]:px-3 py-2.5 text-muted-foreground">{rs(r.amount)}</td>
                    <td className="px-1.5 min-[360px]:px-3 py-2.5">{badge(r.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex items-center gap-3 rounded-xl bg-paid-soft px-4 py-3 text-sm">
            <CheckCircle2 className="size-6 shrink-0 text-paid" aria-hidden />
            <div className="me-auto">
              <p className="font-semibold text-paid-ink">{m.clear.receiptIssued}</p>
              <p className="num text-xs text-paid-ink/80">{receipt.id}</p>
            </div>
            {badge('Paid')}
          </div>
        </After>
      }
    />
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
        <After heading={t.afterHeading} note={t.note}>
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
                      <span className={cn('mt-1.5 inline-block rounded px-1.5 py-0.5 text-[11px] font-semibold', sourceTone[c.kind as keyof typeof sourceTone])}>{c.source}</span>
                      <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-muted-foreground"><span className="grid size-4 place-items-center rounded-full bg-paid-soft text-[11px] font-bold text-paid-ink">{c.owner[0]}</span>{c.owner}</p>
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
        <After heading={t.afterHeading} note={t.note}>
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
        <After heading={t.afterHeading} note={t.note}>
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
        <After heading={t.afterHeading} note={t.note}>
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
                <span className="text-center text-[11px] text-muted-foreground">{labels[i]}</span>
              </div>
            ))}
          </div>
        </After>
      }
    />
  )
}

const AUTO_MS = 6500

/**
 * Tabs for the "Why Plot Ledge" section. 
 * They switch by themselves every few seconds with a random transition (the same ones as the hero) while the section is on screen.
 * Hovering, focusing or choosing a tab yourself stops it for good, so nobody is moved away from what they are reading.
 */
export function WhyTabs() {
  const m = useMessages().whyTabs
  const reduce = useReducedMotion()
  const rootRef = useRef<HTMLDivElement>(null)
  const fxRef = useRef(0)
  const [tab, setTab] = useState<Tab>('ledger')
  const [fx, setFx] = useState(0)
  const [visible, setVisible] = useState(false)
  const [hold, setHold] = useState(false)
  const [stopped, setStopped] = useState(false)
  const auto = !reduce && !stopped

  const go = (next: Tab) => {
    let n = Math.floor(Math.random() * EXITS.length)
    if (n === fxRef.current) n = (n + 1) % EXITS.length
    fxRef.current = n
    setFx(n)
    setTab(next)
  }

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!auto || !visible || hold) return
    const t = setTimeout(() => go(ORDER[(ORDER.indexOf(tab) + 1) % ORDER.length]), AUTO_MS)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto, visible, hold, tab])

  return (
    <div
      ref={rootRef}
      className="mt-10"
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHold(true) }}
      onPointerLeave={() => setHold(false)}
      onFocusCapture={() => setStopped(true)}>
      <div role="tablist" aria-label={m.tabsLabel} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden">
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
              onClick={() => { setStopped(true); if (!active) go(id) }}
              className={cn('relative inline-flex min-h-11 shrink-0 items-center gap-2 overflow-hidden rounded-full border px-4 text-sm font-semibold transition-colors',
                active ? 'border-amber-400 bg-amber-400 text-emerald-950 shadow-[0_8px_20px_-8px_rgb(251_191_36/.7)]' : 'border-white/20 bg-white/5 text-emerald-50 hover:bg-white/10')}>
              <Icon className="size-4" aria-hidden /> {m.tabs[id]}
              {active && auto && visible && (
                <span key={`p${tab}`} aria-hidden className="hx-prog absolute inset-x-4 bottom-1 h-0.5 rounded-full bg-emerald-950/45" style={{ animationDuration: `${AUTO_MS}ms`, animationPlayState: hold ? 'paused' : 'running' }} />
              )}
            </button>
          )
        })}
      </div>
      <div id="why-panel" role="tabpanel" aria-labelledby={`why-tab-${tab}`} className="mt-6 lg:min-h-[470px]">
        <AnimatePresence mode="wait" initial={false} custom={fx}>
          <motion.div
            key={tab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            custom={fx}
            variants={reduce ? { exit: { opacity: 0 } } : exitVariants}
            exit="exit"
            transition={{ duration: 0.3, ease: 'easeIn' }}>
            <div className={`hx-arrive-${fx}`}>
              {tab === 'ledger' && <LedgerPanel />}
              {tab === 'leads' && <LeadsBoard />}
              {tab === 'plots' && <PlotsPanel />}
              {tab === 'investors' && <InvestorsPanel />}
              {tab === 'reports' && <ReportsPanel />}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
