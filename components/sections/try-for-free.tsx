import { ArrowRight, ShieldCheck } from 'lucide-react'
import { ButtonLink } from '@/components/shared/button-link'
import { Section } from '@/components/shared/container'
import { LocaleLink } from '@/components/shared/locale-link'
import { Reveal } from '@/components/shared/reveal'
import { TRIAL } from '@/data/pricing'
import { getMessages } from '@/i18n/server'
import { fmt } from '@/i18n/text'
import { CRM_SIGNUP_URL } from '@/lib/site'

/**
 * Homepage: a full-width band that starts the free trial. The plans, prices and comparison live on /pricing.
 * The whole band is a sign-up target (a hidden link layer sits behind the content); the button and the pricing link sit above it.
 */
export async function TryForFree() {
  const { pricing: m } = await getMessages()
  const c = m.card
  return (
    <Section
      id="try"
      tone="deep"
      data-place="try-card"
      aria-labelledby="try-title"
      className="overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-950 py-20 sm:py-28"
    >
      {/* Soft glows, a fine grid that fades toward the edges, and a thin gold line on top. */}
      <div aria-hidden className="pointer-events-none absolute -end-24 -top-24 size-[28rem] rounded-full bg-amber-400/25 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -start-24 size-[28rem] rounded-full bg-emerald-400/15 blur-3xl" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        style={{ backgroundImage: 'linear-gradient(rgb(255 255 255 / .07) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / .07) 1px, transparent 1px)', backgroundSize: '44px 44px' }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/70 to-transparent" />
      {/* Mouse and touch users can tap anywhere on the band. Keyboard and screen-reader users use the button, so this layer is hidden from them. */}
      <a href={CRM_SIGNUP_URL} aria-hidden="true" tabIndex={-1} target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-0" />
      <Reveal className="relative mx-auto max-w-3xl text-center">
        <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-300/10 px-4 py-1.5 text-sm font-semibold text-amber-200"><span aria-hidden className="size-2 rounded-full bg-amber-300" />{c.startHere}</p>
        <h2 id="try-title" className="t-hero mt-5 text-white drop-shadow-[0_2px_24px_rgb(0_0_0/.25)]">{m.tryFree}</h2>
        <p className="mt-5 text-lg text-emerald-50 sm:text-xl">{fmt(m.plans.trial.highlights[0], { days: TRIAL.days })}</p>
        <ButtonLink
          href={CRM_SIGNUP_URL}
          size="lg"
          className="relative z-10 mx-auto mt-10 min-h-16 w-full max-w-md gap-3 whitespace-normal px-6 text-lg shadow-[0_0_0_8px_rgb(251_191_36/.18),0_18px_40px_-12px_rgb(217_119_6/.9)] transition-transform hover:scale-[1.03] sm:text-xl [&_svg]:size-6"
        >
          {c.startTrial} <ArrowRight aria-hidden className="rtl:-scale-x-100" />
        </ButtonLink>
        <p className="mt-6 flex items-center justify-center gap-2 text-sm text-emerald-100/90"><ShieldCheck aria-hidden className="size-4 text-amber-300" />{m.trustLine}</p>
        <p className="relative z-10 mt-1 text-sm">
          <LocaleLink href="/pricing" className="inline-flex min-h-11 items-center gap-2 font-semibold text-emerald-100 underline-offset-4 hover:text-white hover:underline">
            {m.fullPricing} <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" />
          </LocaleLink>
        </p>
      </Reveal>
    </Section>
  )
}
