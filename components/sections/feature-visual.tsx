import { Bell, Building2, Check, FileText, Lock, MessageCircle, Megaphone, Receipt, Upload, UserRound } from 'lucide-react'
import type { FeatureSlug } from '@/data/feature-pages'
import { cn } from '@/lib/utils'
import { Tilt } from './hero-tilt'

/**
 * A drawn product screen for each feature page. It carries no sentences, only names, plot numbers and amounts,
 * so the same picture serves every language and never claims a number as real data.
 */

type Tone = 'paid' | 'pending' | 'overdue' | 'idle'
const dot: Record<Tone, string> = { paid: 'bg-paid', pending: 'bg-amber-400', overdue: 'bg-overdue', idle: 'bg-border-strong' }
const chip: Record<Tone, string> = { paid: 'bg-paid-soft text-paid-ink', pending: 'bg-pending-soft text-pending-ink', overdue: 'bg-overdue-soft text-overdue-ink', idle: 'bg-muted text-muted-foreground' }

type Row = [name: string, sub: string, amount: string, tone: Tone]
const PEOPLE: Row[] = [
  ['Bilal Ahmed', '#214 · C', '2,00,000', 'paid'],
  ['Sana Malik', '#087 · A', '1,50,000', 'paid'],
  ['Usman Raza', '#312 · D', '2,00,000', 'pending'],
  ['Hina Tariq', '#019 · B', '75,000', 'overdue'],
  ['Kamran Shah', '#145 · C', '3,00,000', 'paid'],
]

type Spec =
  | { kind: 'rows'; url: string; rows?: Row[]; bar?: number; stamp?: boolean }
  | { kind: 'map'; url: string; booked?: boolean }
  | { kind: 'board'; url: string; source: 'meta' | 'whatsapp' | 'followup' }
  | { kind: 'bars'; url: string; split?: boolean }
  | { kind: 'phone'; url: string }
  | { kind: 'doc'; url: string }
  | { kind: 'sheet'; url: string }
  | { kind: 'keys'; url: string }

const SPECS: Record<FeatureSlug, Spec> = {
  'projects-blocks-plots': { kind: 'map', url: 'app.plotledge.com/inventory' },
  'plan-map': { kind: 'map', url: 'app.plotledge.com/plan', booked: true },
  'bulk-import': { kind: 'sheet', url: 'app.plotledge.com/settings/import' },
  'deals-customers': { kind: 'rows', url: 'app.plotledge.com/deals' },
  'payment-plan-templates': { kind: 'rows', url: 'app.plotledge.com/templates', bar: 40, rows: [['20 %', '', '4,00,000', 'paid'], ['24 ×', '', '75,000', 'pending'], ['1 ×', '', '2,00,000', 'idle'], ['+', '', '25,000', 'idle']] },
  'deal-changes': { kind: 'rows', url: 'app.plotledge.com/deals/1042', bar: 70, rows: [['#1042', '12 Mar', '', 'paid'], ['#1042 → Sana Malik', '02 Jun', '', 'pending'], ['REF-000007', '19 Aug', '1,20,000', 'overdue'], ['ALT-000046', '30 Aug', '', 'paid']] },
  'salesperson-wallet': { kind: 'rows', url: 'app.plotledge.com/wallet', rows: [['Zain Abbas', '× 6', '4,80,000', 'paid'], ['Mehwish Noor', '× 4', '3,10,000', 'paid'], ['Adeel Khan', '× 3', '1,95,000', 'pending'], ['Rabia Saeed', '× 1', '40,000', 'idle']] },
  'installment-plans': { kind: 'rows', url: 'app.plotledge.com/deals/1042/plan', bar: 66, rows: [['07 / 24', '5 Oct', '2,00,000', 'paid'], ['08 / 24', '5 Nov', '2,00,000', 'paid'], ['09 / 24', '5 Dec', '2,00,000', 'pending'], ['10 / 24', '5 Jan', '2,00,000', 'overdue']] },
  'receipts-slips': { kind: 'rows', url: 'app.plotledge.com/receipts', stamp: true, rows: [['RCPT-000412', 'Bilal Ahmed', '2,00,000', 'paid'], ['RCPT-000411', 'Sana Malik', '1,50,000', 'paid'], ['RCPT-000410', 'Usman Raza', '75,000', 'paid'], ['RCPT-000409', 'Hina Tariq', '50,000', 'paid']] },
  'client-ledger': { kind: 'rows', url: 'app.plotledge.com/ledger', bar: 66, rows: [['5 Oct 2026', 'RCPT-000412 · #07', '2,00,000', 'paid'], ['5 Sep 2026', 'RCPT-000391 · #06', '2,00,000', 'paid'], ['4 Aug 2026', 'RCPT-000367 · #05', '2,00,000', 'paid'], ['5 Jul 2026', 'RCPT-000340 · #04', '2,00,000', 'paid']] },
  'overdue-reminders': { kind: 'rows', url: 'app.plotledge.com/overdue', rows: [['Hina Tariq', '#019 · +12', '75,000', 'overdue'], ['Faisal Mir', '#233 · +9', '1,00,000', 'overdue'], ['Noor Fatima', '#071 · +4', '2,00,000', 'pending'], ['Imran Dar', '#190 · +2', '50,000', 'pending']] },
  'investors-profit-split': { kind: 'bars', url: 'app.plotledge.com/investors', split: true },
  'dealer-mutuals': { kind: 'rows', url: 'app.plotledge.com/dealers', rows: [['Al-Noor Estates', '+', '3,20,000', 'paid'], ['City Dealers', '−', '1,10,000', 'overdue'], ['Rehman Associates', '0', '0', 'idle'], ['Gulshan Traders', '+', '85,000', 'paid']] },
  'reports-exports': { kind: 'bars', url: 'app.plotledge.com/reports' },
  'general-ledger': { kind: 'rows', url: 'app.plotledge.com/general-ledger', rows: [['1001', 'Dr', '4,00,000', 'paid'], ['2001', 'Cr', '2,40,000', 'idle'], ['2100', 'Cr', '10,00,000', 'idle'], ['4001', 'Cr', '1,60,000', 'idle']] },
  'meta-lead-ads': { kind: 'board', url: 'app.plotledge.com/leads', source: 'meta' },
  'whatsapp-capture': { kind: 'board', url: 'app.plotledge.com/leads', source: 'whatsapp' },
  'follow-up-reminders': { kind: 'board', url: 'app.plotledge.com/leads', source: 'followup' },
  'agreements-letters': { kind: 'doc', url: 'app.plotledge.com/documents' },
  'customer-portal': { kind: 'phone', url: 'portal' },
  'roles-branches': { kind: 'keys', url: 'app.plotledge.com/team' },
  'white-label-domain': { kind: 'keys', url: 'crm.yourcompany.com' },
  'phone-app': { kind: 'phone', url: 'app' },
  'audit-log': { kind: 'rows', url: 'app.plotledge.com/audit', rows: [['DEAL-1042', 'Farhan · 10:42', '', 'pending'], ['PAY-0412', 'Saira · 10:15', '', 'overdue'], ['EXP-0031', 'Farhan · 09:50', '', 'idle'], ['PERM-0007', 'Farhan · 09:12', '', 'pending']] },
}

function Frame({ url, children, className }: { url: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('card-solid overflow-hidden !rounded-2xl shadow-[0_24px_60px_-28px_rgb(6_56_42/.35)]', className)}>
      <div className="flex items-center gap-1.5 border-b border-border bg-card/70 px-4 py-3">
        <span className="size-2.5 rounded-full bg-overdue/70" /><span className="size-2.5 rounded-full bg-amber-400" /><span className="size-2.5 rounded-full bg-paid" />
        <span className="ms-3 truncate rounded-md bg-muted px-3 py-0.5 font-mono text-[11px] text-muted-foreground">{url}</span>
      </div>
      {children}
    </div>
  )
}

function Rows({ s }: { s: Extract<Spec, { kind: 'rows' }> }) {
  const rows = s.rows ?? PEOPLE
  return (
    <Frame url={s.url}>
      {s.bar !== undefined && (
        <div className="border-b border-border px-5 py-4">
          <div className="h-2 overflow-hidden rounded-full bg-muted"><div className="hx-bar h-full bg-primary" style={{ width: `${s.bar}%` }} /></div>
        </div>
      )}
      <ul className="px-5 py-2">
        {rows.map(([name, sub, amount, tone], i) => (
          <li key={name} style={{ '--i': i + 1 } as React.CSSProperties} className="hx-row flex items-center gap-3 border-b border-border/70 py-3 last:border-0">
            <span className={cn('grid size-9 shrink-0 place-items-center rounded-full text-xs font-bold', chip[tone])}>{/^\p{L}/u.test(name) ? name.slice(0, 1) : '·'}</span>
            <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-foreground">{name}</span><span className="block truncate text-xs text-muted-foreground">{sub}</span></span>
            {amount && <span className="num font-mono text-sm font-semibold">{amount}</span>}
            <span className={cn('size-2.5 shrink-0 rounded-full', dot[tone])} />
          </li>
        ))}
      </ul>
      {s.stamp && <div className="mx-5 mb-4 flex items-center gap-3 rounded-xl bg-deep px-4 py-3 text-white"><span className="grid size-9 place-items-center rounded-lg bg-amber-400 text-emerald-950"><Receipt className="size-4" /></span><span className="font-mono text-xs text-emerald-100">RCPT-000413</span><Check className="ms-auto size-4 text-emerald-300" /></div>}
    </Frame>
  )
}

const MAP = [
  'bbbbaaaaa', 'bbaabbaaa', 'aaabbbcaa', 'aabbbcccb', 'baaabbaab',
]
function PlotMap({ s }: { s: Extract<Spec, { kind: 'map' }> }) {
  const tone = { a: 'bg-paid-soft border-paid/40', b: 'bg-amber-100 border-amber-400/50', c: 'bg-overdue-soft border-overdue/40' }
  return (
    <Frame url={s.url}>
      <div className="bg-[radial-gradient(circle_at_80%_10%,rgb(251_191_36/.12),transparent_50%)] p-5">
        <div className="grid grid-cols-9 gap-1.5">
          {MAP.flatMap((r, ri) => r.split('').map((c, ci) => (
            <span key={`${ri}-${ci}`} className={cn('grid aspect-square place-items-center rounded-md border font-mono text-[9px] text-foreground/50', tone[c as 'a'], ri === 2 && ci === 4 && 'hx-ring ring-2 ring-primary')}>{ri * 9 + ci + 1}</span>
          )))}
        </div>
        <div className="mt-4 flex gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><i className="size-3 rounded bg-paid-soft ring-1 ring-paid/40" /></span>
          <span className="flex items-center gap-1.5"><i className="size-3 rounded bg-amber-100 ring-1 ring-amber-400/50" /></span>
          <span className="flex items-center gap-1.5"><i className="size-3 rounded bg-overdue-soft ring-1 ring-overdue/40" /></span>
          {s.booked && <span className="ms-auto rounded-full bg-deep px-3 py-1 font-mono text-[11px] text-white">#21</span>}
        </div>
      </div>
    </Frame>
  )
}

function Board({ s }: { s: Extract<Spec, { kind: 'board' }> }) {
  const Icon = s.source === 'whatsapp' ? MessageCircle : s.source === 'followup' ? Bell : Megaphone
  const src = s.source === 'whatsapp' ? 'bg-[#e3f5e8] text-[#0b5a2a]' : s.source === 'followup' ? 'bg-pending-soft text-pending-ink' : 'bg-[#e6eefb] text-[#1a3f8f]'
  const cols = [
    [['Ayesha Khan', '0300 ••• 4821'], ['Tariq Mehmood', '0321 ••• 9033']],
    [['Rashid Ali', '0333 ••• 1170']],
    [['Sadia Iqbal', '0345 ••• 7782'], ['Omar Farooq', '0312 ••• 5546']],
  ]
  return (
    <Frame url={s.url}>
      <div className="grid grid-cols-3 gap-3 p-4">
        {cols.map((c, ci) => (
          <div key={ci} className="rounded-xl bg-muted/60 p-2">
            <div className="mb-2 flex items-center gap-1.5 px-1"><i className={cn('size-2 rounded-full', ['bg-[#1a3f8f]', 'bg-amber-400', 'bg-paid'][ci])} /><i className="h-1.5 w-10 rounded bg-border-strong" /></div>
            <div className="flex flex-col gap-2">
              {c.map(([n, p], i) => (
                <div key={n} style={{ '--i': ci + i + 1 } as React.CSSProperties} className="hx-row rounded-lg bg-card p-2.5 shadow-sm ring-1 ring-border">
                  <span className={cn('mb-1.5 grid size-6 place-items-center rounded-md', src)}><Icon className="size-3.5" /></span>
                  <p className="truncate text-[13px] font-semibold text-foreground">{n}</p>
                  <p className="font-mono text-[11px] text-muted-foreground">{p}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {s.source === 'followup' && <div className="mx-4 mb-4 flex items-center gap-2 rounded-lg bg-deep px-3 py-2 text-white"><Bell className="size-4 text-amber-300" /><span className="rounded-full bg-overdue px-2 py-px font-mono text-[11px] font-bold">5</span></div>}
    </Frame>
  )
}

function Bars({ s }: { s: Extract<Spec, { kind: 'bars' }> }) {
  const h = [38, 52, 44, 66, 58, 80, 72, 92]
  return (
    <Frame url={s.url}>
      <div className="grid grid-cols-3 border-b border-border">
        {['1.24 Cr', '86.0 L', '38.5 L'].map((v, i) => <div key={v} className={cn('px-5 py-3', i < 2 && 'border-e border-border')}><i className="mb-1 block h-1.5 w-10 rounded bg-border-strong" /><p className={cn('num font-mono text-lg font-semibold', i === 2 && 'text-overdue', i === 1 && 'text-primary')}>{v}</p></div>)}
      </div>
      {s.split ? (
        <div className="p-5">
          <div className="flex h-4 overflow-hidden rounded-full"><span className="w-[45%] bg-primary" /><span className="w-[30%] bg-amber-400" /><span className="w-[25%] bg-emerald-300" /></div>
          <ul className="mt-4 grid gap-2.5">
            {[['Farhan Ejaz', '45%', 'bg-primary'], ['Mubashir Co.', '30%', 'bg-amber-400'], ['Saira Butt', '25%', 'bg-emerald-300']].map(([n, p, c]) => <li key={n} className="flex items-center gap-3 text-sm"><i className={cn('size-3 rounded', c)} /><span className="flex-1 font-semibold">{n}</span><span className="num font-mono">{p}</span></li>)}
          </ul>
        </div>
      ) : (
        <div className="flex h-40 items-end gap-2.5 px-5 pb-5 pt-6">
          {h.map((v, i) => <span key={i} style={{ height: `${v}%` }} className={cn('flex-1 rounded-t-md', i === 7 ? 'bg-primary' : 'bg-emerald-200')} />)}
        </div>
      )}
    </Frame>
  )
}

function Doc({ s }: { s: Extract<Spec, { kind: 'doc' }> }) {
  return (
    <Frame url={s.url}>
      <div className="bg-muted/50 p-6">
        <div className="mx-auto max-w-[17rem] rounded-md bg-white p-5 shadow-md ring-1 ring-border">
          <div className="flex items-center gap-2 border-b-2 border-foreground pb-2"><FileText className="size-4 text-primary" /><i className="h-2 w-24 rounded bg-foreground/80" /><span className="ms-auto font-mono text-[11px] text-muted-foreground">ALT-000045</span></div>
          {[100, 92, 96, 70, 100, 88, 60].map((w, i) => <i key={i} style={{ width: `${w}%` }} className="mt-2.5 block h-1.5 rounded bg-border-strong/70" />)}
          <div className="mt-5 flex items-end justify-between"><i className="h-px w-16 bg-foreground" /><span className="grid size-10 rotate-[-12deg] place-items-center rounded-full border-2 border-primary text-primary"><Check className="size-5" /></span></div>
        </div>
      </div>
    </Frame>
  )
}

function Sheet({ s }: { s: Extract<Spec, { kind: 'sheet' }> }) {
  return (
    <Frame url={s.url}>
      <div className="p-5">
        <div className="grid grid-cols-[1.4fr_1fr_1fr] overflow-hidden rounded-lg border border-border text-xs">
          {PEOPLE.slice(0, 4).flatMap((r, ri) => [r[0], r[1].split(' · ')[0], r[2]].map((c, ci) => <span key={`${ri}${ci}`} className={cn('truncate border-b border-e border-border px-2.5 py-2', ri === 3 && 'bg-pending-soft', ci === 2 && 'num font-mono')}>{c}</span>))}
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-xl bg-deep px-4 py-3 text-white"><Upload className="size-4 text-amber-300" /><i className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/20"><b className="hx-bar block h-full w-[75%] rounded-full bg-amber-400" /></i><Check className="size-4 text-emerald-300" /></div>
      </div>
    </Frame>
  )
}

function Keys({ s }: { s: Extract<Spec, { kind: 'keys' }> }) {
  const people = [['', 'Farhan', 'bg-deep text-white'], ['', 'Saira', 'bg-primary text-white'], ['', 'Zain', 'bg-amber-400 text-emerald-950']]
  return (
    <Frame url={s.url}>
      <div className="grid gap-3 p-5">
        {people.map(([role, name, c], i) => (
          <div key={name} style={{ '--i': i + 1 } as React.CSSProperties} className="hx-row flex items-center gap-3 rounded-xl bg-card p-3 ring-1 ring-border">
            <span className={cn('grid size-10 place-items-center rounded-full', c)}><UserRound className="size-5" /></span>
            <span className="flex-1"><span className="block text-sm font-semibold">{name}</span><i className="mt-1 block h-1.5 w-14 rounded bg-border-strong" data-role={role} /></span>
            <span className="flex gap-1">{[0, 1, 2, 3].map((k) => <i key={k} className={cn('h-1.5 w-5 rounded', k < 4 - i ? 'bg-primary' : 'bg-border-strong')} />)}</span>
            {i === 0 ? <Building2 className="size-4 text-primary" /> : <Lock className="size-4 text-muted-foreground" />}
          </div>
        ))}
      </div>
    </Frame>
  )
}

function Phone({ s }: { s: Extract<Spec, { kind: 'phone' }> }) {
  return (
    <div className="mx-auto w-[15rem] rounded-[2.2rem] bg-deep p-2.5 shadow-[0_24px_60px_-24px_rgb(6_56_42/.55)]">
      <div className="overflow-hidden rounded-[1.8rem] bg-card">
        <div className="mx-auto mt-2 h-4 w-16 rounded-full bg-deep" />
        <div className="px-4 pb-5 pt-3">
          <div className="flex items-center justify-between"><i className="h-2 w-16 rounded bg-foreground/80" /><span className="rounded-full bg-paid-soft px-2 py-px font-mono text-[11px] text-paid-ink">{s.url}</span></div>
          <div className="mt-3 rounded-xl bg-deep p-3 text-white"><i className="block h-1.5 w-10 rounded bg-white/40" /><p className="num mt-1 font-mono text-xl font-semibold">1,24,00,000</p><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/20"><b className="hx-bar block h-full w-[66%] rounded-full bg-amber-400" /></div></div>
          {PEOPLE.slice(0, 3).map(([n, sub, a, t]) => (
            <div key={n} className="mt-2.5 flex items-center gap-2 border-b border-border/70 pb-2.5 last:border-0">
              <i className={cn('size-2.5 rounded-full', dot[t])} /><span className="min-w-0 flex-1"><span className="block truncate text-xs font-semibold">{sub.split(' · ')[0]}</span><span className="block font-mono text-[11px] text-muted-foreground">{a}</span></span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function FeatureVisual({ slug }: { slug: FeatureSlug }) {
  const s = SPECS[slug]
  return (
    <div aria-hidden className="w-full" dir="ltr">
      <Tilt className="rounded-2xl">
        {s.kind === 'rows' && <Rows s={s} />}
        {s.kind === 'map' && <PlotMap s={s} />}
        {s.kind === 'board' && <Board s={s} />}
        {s.kind === 'bars' && <Bars s={s} />}
        {s.kind === 'doc' && <Doc s={s} />}
        {s.kind === 'sheet' && <Sheet s={s} />}
        {s.kind === 'keys' && <Keys s={s} />}
        {s.kind === 'phone' && <Phone s={s} />}
      </Tilt>
    </div>
  )
}
