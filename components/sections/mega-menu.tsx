'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { ComponentProps } from 'react'
import { ButtonLink } from '@/components/shared/button-link'
import { LocaleLink } from '@/components/shared/locale-link'
import { FEATURE_GROUPS, FEATURE_LOCALES } from '@/data/feature-pages'
import { MEGA_MENU_ICONS } from '@/data/mega-menu'
import { useLocale, useMessages } from '@/i18n/client'
import { DEMO_URL } from '@/lib/site'

/** Link to a feature page. The pages are English only for now, so other languages go to the English address. */
function FeatureLink({ slug, ...props }: { slug: string } & Omit<ComponentProps<typeof Link>, 'href'>) {
  const locale = useLocale()
  const href = `/features/${slug}`
  return FEATURE_LOCALES.includes(locale) ? <LocaleLink href={href} {...props} /> : <Link href={href} {...props} />
}

/** The panel under the header's Features button: every feature of the product, grouped. */
export function MegaMenuPanel({ onNavigate }: { onNavigate: () => void }) {
  const m = useMessages().megaMenu
  return (
    <div className="mx-auto grid w-full max-w-[1200px] gap-x-9 gap-y-8 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
      {m.groups.map((g, gi) => (
        <div key={g.title} className="flex flex-col gap-1">
          <p className="mb-2 flex items-center gap-2 border-b border-border pb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--eyebrow)]">
            {g.title}
            {'gold' in g && g.gold && <span className="rounded-full bg-pending-soft px-2 py-px text-[10px] font-bold normal-case tracking-normal text-pending-ink">{m.goldTag}</span>}
          </p>
          {g.items.map((it, ii) => {
            const Icon = MEGA_MENU_ICONS[gi][ii]
            return (
              <FeatureLink key={it.title} slug={FEATURE_GROUPS[gi].slugs[ii]} onClick={onNavigate} className="group -mx-2 flex items-start gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-muted">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-paid-soft text-paid-ink"><Icon className="size-[18px]" aria-hidden /></span>
                <span className="flex flex-col">
                  <span className="text-[15px] font-semibold leading-snug text-foreground">{it.title}</span>
                  <span className="text-[13px] leading-snug text-muted-foreground">{it.desc}</span>
                </span>
              </FeatureLink>
            )
          })}
        </div>
      ))}
      <div className="flex flex-col justify-between gap-4 rounded-2xl bg-deep p-6 text-white">
        <div>
          <p className="font-display text-2xl font-bold leading-tight tracking-tight">{m.promo.title}</p>
          <p className="mt-2 text-sm text-emerald-100/80">{m.promo.text}</p>
        </div>
        <ButtonLink href={DEMO_URL} onClick={onNavigate}>{m.promo.cta} <ArrowRight className="rtl:-scale-x-100" /></ButtonLink>
      </div>
    </div>
  )
}

/** The same groups as a plain list for the phone menu. */
export function MegaMenuList({ onNavigate }: { onNavigate: () => void }) {
  const m = useMessages().megaMenu
  return (
    <div className="flex flex-col">
      {m.groups.map((g, gi) => (
        <details key={g.title} className="group border-b border-border">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-base font-semibold text-foreground [&::-webkit-details-marker]:hidden">
            {g.title}
            <span aria-hidden className="text-primary transition-transform group-open:rotate-45">+</span>
          </summary>
          <ul className="pb-3">
            {g.items.map((it, ii) => (
              <li key={it.title}>
                <FeatureLink slug={FEATURE_GROUPS[gi].slugs[ii]} onClick={onNavigate} className="flex min-h-11 flex-col justify-center rounded-lg py-1.5">
                  <span className="text-[15px] font-medium text-foreground">{it.title}</span>
                  <span className="text-[13px] text-muted-foreground">{it.desc}</span>
                </FeatureLink>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  )
}
