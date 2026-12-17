import { Fragment } from 'react'
import { Check, Minus } from 'lucide-react'
import { comparisonRows, type Cell } from '@/data/pricing'
import { useLocale, useMessages } from '@/i18n/client'
import { formatNumber } from '@/lib/format'
import { cn } from '@/lib/utils'

function CellView({ value }: { value: Cell }) {
  const m = useMessages().pricing.table
  const locale = useLocale()
  if (value === true) return <><Check className="mx-auto size-5 text-paid" aria-hidden="true" /><span className="sr-only">{m.included}</span></>
  if (value === false) return <><Minus className="mx-auto size-5 text-muted-foreground/60" aria-hidden="true" /><span className="sr-only">{m.notIncluded}</span></>
  if (typeof value === 'number') return <span className="num text-sm font-medium">{formatNumber(value, locale)}</span>
  if (value === 'unlimited') {
    // A symbol on phones (the word does not fit a narrow column in every language); screen readers always get the word.
    return <><span aria-hidden="true" className="text-lg font-medium sm:hidden">∞</span><span className="hidden text-sm font-medium sm:inline">{m.unlimited}</span><span className="sr-only sm:hidden">{m.unlimited}</span></>
  }
  const text = m.support[value]
  return <span className="text-[11px] font-medium leading-tight [overflow-wrap:anywhere] hyphens-auto sm:text-sm">{text}</span>
}

export function PricingTable() {
  const m = useMessages().pricing.table
  const cols = [
    { key: 'silver', label: 'Silver' }, // plan names are not translated
    { key: 'gold', label: 'Gold' },
    { key: 'enterprise', label: 'Enterprise' },
  ] as const
  return (
    <div className="card-solid mt-6 overflow-clip">
      <div className="table-scroll pricing-scroll">
        <table className="w-full table-fixed border-collapse text-start">
          <caption className="sr-only">{m.caption}</caption>
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="sticky start-0 top-16 z-30 w-[32%] bg-card px-2 py-4 text-start text-xs font-semibold sm:w-auto sm:px-6 sm:text-sm">{m.feature}</th>
              {cols.map((c) => (
                <th key={c.key} scope="col" className={cn('sticky top-16 z-20 bg-card px-1 py-4 text-center font-display text-[11px] font-bold min-[360px]:text-[13px] sm:px-4 sm:text-base', c.key === 'gold' && 'bg-amber-50')}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((row, i) => (
              <Fragment key={row.id}>
                {row.group !== 'support' && row.group !== comparisonRows[i - 1]?.group && (
                  <tr className="bg-secondary">
                    <th scope="colgroup" colSpan={4} className="sticky start-0 px-2 py-2.5 text-start font-mono text-xs font-semibold uppercase tracking-widest text-[var(--eyebrow)] sm:px-6">{m.groups[row.group]}</th>
                  </tr>
                )}
              <tr className="border-b border-border/70 last:border-0 hover:bg-muted/40">
                <th scope="row" className="sticky start-0 z-10 bg-card px-2 py-3 text-start text-[13px] font-medium leading-snug sm:px-6 sm:py-3.5 sm:text-sm">{m.rows[row.id as keyof typeof m.rows]}</th>
                {cols.map((c) => (
                  <td key={c.key} className={cn('px-1 py-3 text-center sm:px-4 sm:py-3.5', c.key === 'gold' && 'bg-amber-500/10')}>
                    <CellView value={row[c.key]} />
                  </td>
                ))}
              </tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
