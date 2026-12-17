'use client'

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { CircleCheck, MessageCircle } from 'lucide-react'
import { ButtonLink } from '@/components/shared/button-link'
import { LocaleLink } from '@/components/shared/locale-link'
import { SpotlightCard } from '@/components/shared/spotlight-card'
import { formatPrice, type Rates } from '@/lib/currency'
import { useLocale, useMessages } from '@/i18n/client'
import { fmt } from '@/i18n/text'
import { CRM_SIGNUP_URL, DEMO_URL, whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'
import { TRIAL, type Plan } from '@/data/pricing'

type Props = { plan: Plan; yearly: boolean; currency: string; rates: Rates; onCompare?: () => void }

export function PricingCard({ plan, yearly, currency, rates, onCompare }: Props) {
  const reduce = useReducedMotion()
  const m = useMessages().pricing
  const c = m.card
  const locale = useLocale()
  const price = (n: number) => formatPrice(n, 'PKR', rates, locale)
  const perMonth = yearly ? plan.yearlyPerMonth : plan.monthly
  const priceKey = `${plan.id}-${yearly ? 'y' : 'm'}`
  const featured = plan.popular
  const trial = plan.id === 'trial'

  return (
    <SpotlightCard
      data-place={`plan-${plan.id}`}
      variant={featured ? 'glass' : 'solid'}
      className={cn(
        'relative flex h-full flex-col p-6 sm:p-7',
        featured && 'bg-brand! text-white! ring-1 ring-amber-500/40',
      )}
    >
      {featured && (
        <span className="absolute! inset-x-0 mx-auto top-0 w-max -translate-y-1/2 whitespace-nowrap rounded-full bg-white px-4 py-1 text-sm font-semibold text-emerald-950 shadow-sm ring-1 ring-amber-500/40">
          {c.bestOffer}
        </span>
      )}

      <p className={cn('text-xs font-semibold tracking-normal', featured ? 'text-emerald-100/80' : 'text-muted-foreground')}>
        {trial ? c.startHere : c.plan}
      </p>
      <div className="mt-1 flex flex-wrap items-end justify-between gap-x-3 gap-y-1" aria-live="polite">
        <h3 className="t-h3">{plan.name}</h3>
        {perMonth === null ? (
          <p className="font-display text-2xl font-bold tracking-tight">{c.custom}</p>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={priceKey}
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="num font-display text-2xl font-bold tracking-tight"
            >
              {trial ? c.free : price(Math.round(perMonth))}
              <span className={cn('text-sm font-medium', featured ? 'text-emerald-100/80' : 'text-muted-foreground')}>
                {' '}{trial ? fmt(c.perDays, { days: TRIAL.days }) : c.perMonth}
              </span>
            </motion.p>
          </AnimatePresence>
        )}
      </div>

      <p className={cn('mt-3 text-sm font-medium leading-5', featured ? 'text-white' : 'text-foreground')}>{m.plans[plan.id].audience}</p>

      <p className={cn('num mt-2 min-h-10 text-sm leading-5', featured ? 'text-emerald-100/80' : 'text-muted-foreground')}>
        {trial && c.noPayment}
        {!trial && plan.yearlyTotal && (yearly
          ? <>{fmt(c.billedYearly, { total: price(plan.yearlyTotal), saving: price((plan.monthly ?? 0) * 12 - plan.yearlyTotal) })}</>
          : c.billedMonthly)}
        {plan.id === 'enterprise' && c.enterpriseNote}
        {!trial && plan.yearlyTotal && currency !== 'PKR' && (
          <span className="block text-xs">{fmt(c.approx, { amount: formatPrice(Math.round(perMonth ?? 0), currency, rates, locale).replace('~', '') })}</span>
        )}
      </p>

      <ul className="mt-5 flex flex-1 flex-col gap-3 text-sm">
        {m.plans[plan.id].highlights.map((item) => (
          <li key={item} className="flex gap-2.5">
            <CircleCheck className={cn('mt-0.5 size-4 shrink-0', featured ? 'text-amber-300' : 'text-paid')} aria-hidden="true" />
            <span>{fmt(item, { days: TRIAL.days })}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        {plan.id === 'enterprise' ? (
          <>
            <ButtonLink href={whatsappLink(c.enterpriseWhatsappMessage)} variant="primary" className="w-full sm:w-auto sm:flex-1">
              <MessageCircle aria-hidden="true" /> WhatsApp
            </ButtonLink>
            <ButtonLink href={DEMO_URL} variant="secondary" className="w-full sm:w-auto sm:flex-1">{c.sendMessage}</ButtonLink>
          </>
        ) : (
          <>
            <ButtonLink href={CRM_SIGNUP_URL} variant={featured || trial ? 'primary' : 'secondary'} className="w-full sm:w-auto sm:flex-1">
              {c.startTrial}
            </ButtonLink>
            {onCompare && (
              <button
                type="button"
                onClick={onCompare}
                className={cn(
                  'inline-flex min-h-11 w-full items-center sm:w-auto sm:flex-1 justify-center rounded-full px-5 text-sm font-semibold transition-colors',
                  featured ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-muted text-foreground hover:bg-secondary',
                )}
              >
                {c.comparePlans}
              </button>
            )}
          </>
        )}
      </div>
      {plan.id !== 'enterprise' && (
        <p className="mt-3 text-center text-sm">
          <LocaleLink href={DEMO_URL} className={cn('inline-flex min-h-11 items-center font-semibold underline underline-offset-4', featured ? 'text-emerald-100 hover:text-white' : 'text-primary')}>{c.bookDemo}</LocaleLink>
        </p>
      )}
    </SpotlightCard>
  )
}
