import { ArrowRight } from 'lucide-react'
import { ButtonLink } from '@/components/shared/button-link'
import { Section } from '@/components/shared/container'
import { LocaleLink } from '@/components/shared/locale-link'
import { Reveal } from '@/components/shared/reveal'
import { SpotlightCard } from '@/components/shared/spotlight-card'
import { TRIAL } from '@/data/pricing'
import { getMessages } from '@/i18n/server'
import { fmt } from '@/i18n/text'
import { CRM_SIGNUP_URL } from '@/lib/site'

/**
 * Homepage: one centred card that starts the free trial. The plans, prices and comparison live on /pricing.
 * The whole card is a sign-up target (a hidden link layer sits behind the content); the button and the pricing link sit above it.
 */
export async function TryForFree() {
  const { pricing: m } = await getMessages()
  const c = m.card
  return (
    <Section id="try" tone="alt" className="hx-hatch" aria-labelledby="try-title">
      <Reveal className="mx-auto max-w-lg">
        <SpotlightCard
          data-place="try-card"
          variant="glass"
          lift
          className="relative overflow-hidden bg-brand! p-8 text-center text-white! ring-1 ring-amber-500/40 sm:p-10"
        >
          <div aria-hidden className="pointer-events-none absolute! -end-16 -top-16 size-64 rounded-full bg-amber-400/20 blur-3xl" />
          {/* Mouse and touch users can tap anywhere on the card. Keyboard and screen-reader users use the button below, so this layer is hidden from them. */}
          <a href={CRM_SIGNUP_URL} aria-hidden="true" tabIndex={-1} target="_blank" rel="noopener noreferrer" className="absolute! inset-0 z-0 rounded-[inherit]" />
          <p className="relative text-xs font-semibold tracking-normal text-emerald-100/80">{c.startHere}</p>
          <h2 id="try-title" className="t-h2 relative mt-2 text-white">{m.tryFree}</h2>
          <p className="relative mt-3 text-emerald-50">{fmt(m.plans.trial.highlights[0], { days: TRIAL.days })}</p>
          <ButtonLink
            href={CRM_SIGNUP_URL}
            size="lg"
            className="z-10 mt-8 min-h-14 w-full gap-3 whitespace-normal px-4 text-base sm:text-lg [&_svg]:size-5"
          >
            {c.startTrial} <ArrowRight aria-hidden className="rtl:-scale-x-100" />
          </ButtonLink>
          <p className="relative mt-3 text-xs text-emerald-100/80">{m.trustLine}</p>
          <p className="relative z-10 mt-2 text-sm">
            <LocaleLink href="/pricing" className="inline-flex min-h-11 items-center gap-2 font-semibold text-emerald-100 underline-offset-4 hover:text-white hover:underline">
              {m.fullPricing} <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" />
            </LocaleLink>
          </p>
        </SpotlightCard>
      </Reveal>
    </Section>
  )
}
