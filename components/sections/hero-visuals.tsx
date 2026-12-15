import { Bell, MessageCircle, Receipt } from 'lucide-react'
import type { Messages } from '@/i18n/messages'
import { fmt } from '@/i18n/text'
import { cn } from '@/lib/utils'
import { Tilt } from './hero-tilt'

type Slides = Messages['heroSlides']
type Status = Messages['common']['status']

const badge = { paid: 'bg-paid-soft text-paid-ink', pending: 'bg-pending-soft text-pending-ink', overdue: 'bg-overdue text-white' } as const

function Pill({ tone, className, children }: { tone: keyof typeof badge; className?: string; children: React.ReactNode }) {
  return <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-semibold', badge[tone], className)}>{children}</span>
}

/** Slide 1: a client statement. */
export function HeroLedger({ m, status }: { m: Slides['ledger']; status: Status }) {
  const rows: { no: string; due: string; tone: keyof typeof badge; label: string }[] = [
    { no: '07', due: '5 Oct 2026', tone: 'paid', label: status.paid },
    { no: '08', due: '5 Nov 2026', tone: 'paid', label: status.paid },
    { no: '09', due: '5 Dec 2026', tone: 'pending', label: status.pending },
    { no: '10', due: '5 Jan 2027', tone: 'overdue', label: status.overdue },
  ]
  return (
    <div className="relative pb-14 ps-0 sm:ps-6" dir="ltr">
      <Tilt className="rounded-2xl">
      <div className="card-solid overflow-hidden !rounded-2xl shadow-[0_24px_60px_-28px_rgb(6_56_42/.35)]">
        <div className="flex items-center justify-between border-b border-border bg-card/70 px-5 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{m.sample}</p>
            <p className="font-display text-lg font-bold leading-tight">{m.file}</p>
          </div>
          <Pill tone="paid" className="bg-paid-soft">{m.live}</Pill>
        </div>
        <div className="grid grid-cols-3 border-b border-border text-sm">
          {[
            [m.price, m.priceValue, ''],
            [m.received, m.receivedValue, 'text-primary'],
            [m.outstanding, m.outstandingValue, 'text-overdue'],
          ].map(([label, value, tone], i) => (
            <div key={label} className={cn('px-5 py-3', i < 2 && 'border-e border-border')}>
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className={cn('num font-mono text-lg font-semibold', tone)}>{value}</p>
            </div>
          ))}
        </div>
        <div className="px-5 pb-1 pt-3">
          <div className="h-2 overflow-hidden rounded-full bg-muted"><div className="hx-bar h-full w-[66%] bg-primary" /></div>
          <div className="mt-1.5 flex justify-between text-xs text-muted-foreground"><span>{m.collected}</span><span>{m.nextDue}</span></div>
        </div>
        <div className="px-5 pb-4 pt-1">
          <div className="grid grid-cols-[2.5rem_1fr_6.5rem_5.5rem] gap-2 border-b-2 border-foreground py-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            <span>{m.colNo}</span><span>{m.colDue}</span><span className="text-end">{m.colAmount}</span><span className="text-end">{m.colStatus}</span>
          </div>
          {rows.map((r, i) => (
            <div key={r.no} style={{ '--i': i + 1 } as React.CSSProperties} className="hx-row grid grid-cols-[2.5rem_1fr_6.5rem_5.5rem] items-center gap-2 border-b border-border/70 py-2.5 text-sm last:border-0">
              <span className="font-mono">{r.no}</span>
              <span>{r.due}</span>
              <span className="num text-end font-mono">2,00,000</span>
              <span className="text-end"><Pill tone={r.tone} className={r.tone === 'overdue' ? 'hx-ring' : ''}>{r.label}</Pill></span>
            </div>
          ))}
        </div>
      </div>
      <div className="hx-z absolute -bottom-14 -start-2 sm:-start-4"><div className="hx-flt flex items-center gap-3 rounded-xl bg-deep px-4 py-3 text-white shadow-xl">
        <span className="grid size-9 place-items-center rounded-lg bg-amber-400 text-emerald-950"><Receipt className="size-4" aria-hidden /></span>
        <div><p className="text-sm font-semibold">{m.receipt}</p><p className="font-mono text-xs text-emerald-200/80">{m.receiptSub}</p></div>
      </div></div>
      </Tilt>
    </div>
  )
}

const sourceTone = { facebook: 'bg-[#e6eefb] text-[#1a3f8f]', whatsapp: 'bg-[#e3f5e8] text-[#0b5a2a]', instagram: 'bg-[#fbe8f1] text-[#8a1f55]' } as const

/** Slide 2: the leads inbox. */
export function HeroLeads({ m, status }: { m: Slides['leads']; status: Status }) {
  void status
  return (
    <div className="relative pb-10 pe-0 pt-4 sm:pe-4">
      <Tilt className="rounded-2xl">
      <div className="card-solid overflow-hidden !rounded-2xl shadow-[0_30px_60px_-30px_rgb(6_56_42/.4)]">
        <div className="flex items-center justify-between border-b border-border bg-card/70 px-5 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{m.sample}</p>
            <p className="font-display text-lg font-bold leading-tight">{m.inbox}</p>
          </div>
          <Pill tone="paid">{m.autoAssign}</Pill>
        </div>
        <ul className="px-5">
          {m.items.map((it, i) => (
            <li key={it.name} style={{ '--i': i + 1 } as React.CSSProperties} className="hx-row flex gap-3.5 border-b border-border/70 py-3.5 last:border-0">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-paid-soft font-display font-bold text-paid-ink">{it.name[0]}</span>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-semibold">{it.name}</span>
                  <Pill tone={it.status === 'New' ? 'paid' : 'pending'} className={it.status === 'New' ? 'hx-ringg' : ''}>{it.status}</Pill>
                </div>
                <p className="text-sm text-muted-foreground">{it.message}</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                  <span className={cn('rounded-md px-2 py-0.5 font-semibold', sourceTone[it.kind as keyof typeof sourceTone])}>{it.source}</span>
                  <span className="text-muted-foreground">{fmt(m.assigned, { agent: it.agent })}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="grid grid-cols-3 border-t border-border bg-card/70">
          {[
            [m.stats.leads, m.stats.leadsValue, ''],
            [m.stats.cost, m.stats.costValue, ''],
            [m.stats.customers, m.stats.customersValue, 'text-primary'],
          ].map(([label, value, tone], i) => (
            <div key={label} className={cn('px-5 py-3', i < 2 && 'border-e border-border')}>
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className={cn('num font-mono text-xl font-semibold', tone)}>{value}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="hx-z absolute -top-4 end-0 sm:-end-4"><div className="hx-flt flex items-center gap-2.5 rounded-xl bg-amber-400 px-3.5 py-2.5 text-emerald-950 shadow-lg">
        <Bell className="size-[18px]" aria-hidden />
        <div><p className="text-sm font-bold leading-tight">{m.followups}</p><p className="font-mono text-xs">{m.followupsSub}</p></div>
      </div></div>
      <div className="hx-z absolute -bottom-10 -start-2 sm:-start-4"><div className="hx-pop flex items-center gap-2.5 rounded-xl bg-deep px-4 py-3 text-sm text-white shadow-xl [--d:1.6s]">
        <span className="hx-blink size-2 rounded-full bg-emerald-300" aria-hidden />{m.converted}
      </div></div>
      </Tilt>
    </div>
  )
}

// A = open, S = sold, B = booked. Plot numbers run 101 to 140 across eight columns.
export const PLOT_ROWS = ['SSSSBSAS', 'SSSBSSAB', 'SSBAABSS', 'SBSSSASB', 'BSAASBSS']
export const SELECTED = 9

/** Slide 3: a block of plots with one buyer's card on top. */
export function HeroPlotMap({ m }: { m: Slides['map'] }) {
  const cells = PLOT_ROWS.join('').split('')
  return (
    <div className="relative pt-4 sm:pe-4" dir="ltr">
      <Tilt dark className="rounded-3xl">
      <div className="relative rounded-3xl bg-[#06382a] p-5 pb-4 shadow-[0_36px_70px_-34px_rgb(6_56_42/.6)] sm:p-6 sm:pb-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-200/70">{m.sample}</p>
            <p className="font-display text-lg font-bold text-white">{m.block}</p>
          </div>
          <div className="flex gap-3 text-xs text-emerald-100/80">
            <span className="flex items-center gap-1.5"><i className="size-2.5 rounded-[3px] bg-[#0f7a56]" />{m.legend.sold}</span>
            <span className="flex items-center gap-1.5"><i className="size-2.5 rounded-[3px] border-[1.5px] border-dashed border-amber-400" />{m.legend.booked}</span>
            <span className="flex items-center gap-1.5"><i className="size-2.5 rounded-[3px] border-[1.5px] border-[#2f6a55]" />{m.legend.open}</span>
          </div>
        </div>
        <div className="grid grid-cols-8 gap-1.5 sm:gap-2" aria-hidden>
          {cells.map((c, i) => {
            const selected = i === SELECTED
            return (
              <span
                key={i}
                style={{ '--i': i } as React.CSSProperties}
                className={cn(
                  'hx-cell grid h-8 place-items-center rounded-md font-mono text-[10px] font-semibold sm:h-10 sm:rounded-lg sm:text-[11px]',
                  selected && 'hx-sel bg-amber-400 text-emerald-950',
                  !selected && c === 'S' && 'bg-[#0f7a56] text-[#d6f1e4]',
                  !selected && c === 'B' && 'hx-bk border-[1.5px] border-dashed border-amber-400 bg-[#2b5a49] text-amber-200',
                  !selected && c === 'A' && 'border-[1.5px] border-[#2f6a55] text-emerald-200/70',
                )}>
                {101 + i}
              </span>
            )
          })}
        </div>
        <div className="hx-pop mt-4 rounded-2xl bg-white p-4 text-foreground shadow-2xl [--d:1.1s]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-display text-lg font-bold leading-tight">{m.plot}</p>
              <p className="text-sm text-muted-foreground">{m.buyer}</p>
            </div>
            <Pill tone="overdue" className="hx-ring whitespace-nowrap">{m.overdue}</Pill>
          </div>
          <div className="mt-3 flex justify-between text-xs text-muted-foreground"><span>{m.receivedOf}</span><span>{m.percent}</span></div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted"><div className="hx-bar h-full w-[66%] bg-primary [animation-delay:1.4s]" /></div>
          <div className="mt-3 flex gap-2">
            <span className="flex min-h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-3 text-sm font-semibold text-white"><MessageCircle className="size-4" aria-hidden />{m.remind}</span>
            <span className="hidden min-h-10 items-center rounded-lg border border-[var(--border-strong)] px-4 text-sm font-semibold sm:flex">{m.pdf}</span>
          </div>
        </div>
      </div>
      <div className="hx-z absolute -top-4 end-0 sm:-end-4"><div className="hx-flt flex items-center gap-2.5 rounded-xl bg-amber-400 px-3.5 py-2.5 text-emerald-950 shadow-lg">
        <Receipt className="size-[18px]" aria-hidden />
        <div><p className="text-sm font-bold leading-tight">{m.receipt}</p><p className="font-mono text-xs">{m.receiptSub}</p></div>
      </div></div>
      </Tilt>
    </div>
  )
}
