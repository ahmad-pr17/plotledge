import type { Metadata } from 'next'
import { ArrowLeft, ArrowRight, Check, MessageCircle } from 'lucide-react'
import { PageShell } from '@/components/sections/page-shell'
import { MobileTrialBar } from '@/components/sections/mobile-trial-bar'
import { PricingExplorer } from '@/components/sections/pricing-explorer'
import { ButtonLink } from '@/components/shared/button-link'
import { Container } from '@/components/shared/container'
import { HeroBackdrop } from '@/components/shared/hero-backdrop'
import { LocaleLink } from '@/components/shared/locale-link'
import { SOLUTIONS } from '@/data/solutions'
import { SILVER_MONTHLY, TRIAL, YEARLY_SAVING_PERCENT } from '@/data/pricing'
import { localePath } from '@/i18n/path'
import { openGraphLocale, pageAlternates } from '@/i18n/seo'
import { getLocale, getMessages } from '@/i18n/server'
import { fmt, rich } from '@/i18n/text'
import { formatRs } from '@/lib/format'
import { getRates } from '@/lib/rates'
import { breadcrumbJsonLd, faqJsonLd, jsonLdString, pricingJsonLd } from '@/lib/jsonld'
import { DEMO_URL, SITE_NAME, SITE_URL, whatsappLink } from '@/lib/site'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale()
  const { pricingPage: p } = await getMessages()
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: pageAlternates(locale, '/pricing'),
    openGraph: { title: p.metaTitle, description: p.metaDescription, type: 'website', url: localePath(locale, '/pricing'), ...openGraphLocale(locale) },
    twitter: { card: 'summary_large_image', title: p.metaTitle, description: p.metaDescription },
  }
}

export default async function PricingPage() {
  const locale = await getLocale()
  const { pricingPage: p, solutions: s, common } = await getMessages()
  const rates = await getRates()

  const breadcrumbs = breadcrumbJsonLd([
    { name: p.breadcrumbHome, path: localePath(locale, '/') },
    { name: p.eyebrow, path: localePath(locale, '/pricing') },
  ])
  const webPage = { '@context': 'https://schema.org', '@type': 'WebPage', name: p.metaTitle, description: p.metaDescription, url: `${SITE_URL}${localePath(locale, '/pricing')}`, isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL } }

  return (
    <PageShell flush>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(webPage) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd(p.faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(pricingJsonLd(locale, p.metaDescription, '/pricing')) }} />

      <section className="relative overflow-hidden pb-8 pt-20 md:pb-12 md:pt-24">
        <HeroBackdrop />
        <Container className="text-center">
          <nav aria-label={p.breadcrumbLabel} className="flex justify-center">
            <LocaleLink href="/" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:bg-secondary">
              <ArrowLeft aria-hidden className="size-4 rtl:-scale-x-100" />
              {p.breadcrumbHome}
            </LocaleLink>
          </nav>
          <p className="eyebrow mt-6">{p.eyebrow}</p>
          <h1 className="t-h2 mx-auto mt-3 max-w-3xl text-foreground">{p.title}</h1>
          <p className="t-lead measure mx-auto mt-5 text-muted-foreground">
            {fmt(p.lead, { days: TRIAL.days, price: formatRs(SILVER_MONTHLY, locale), pct: YEARLY_SAVING_PERCENT })}
          </p>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-foreground">
            {p.trust.map((t) => (
              <li key={t} className="inline-flex items-center gap-2">
                <Check aria-hidden className="size-4 text-paid" />
                {fmt(t, { days: TRIAL.days })}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Container className="pb-20 md:pb-28">
        <h2 className="sr-only">{p.eyebrow}</h2>
        <PricingExplorer rates={rates} compareTitle={p.compareTitle} compareLead={p.compareLead} />

        <section aria-labelledby="faq" className="mx-auto mt-20 max-w-3xl">
          <h2 id="faq" className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{p.faqTitle}</h2>
          <div className="mt-6 grid gap-3">
            {p.faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-border bg-card p-5">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="text-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2 leading-7 text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <p className="mx-auto mt-6 max-w-3xl text-sm leading-6 text-muted-foreground">
          {rich(p.billingNote, {
            refund: (c) => <LocaleLink href="/refund-policy" className="font-semibold text-primary underline underline-offset-4">{c}</LocaleLink>,
            terms: (c) => <LocaleLink href="/terms" className="font-semibold text-primary underline underline-offset-4">{c}</LocaleLink>,
          })}
        </p>

        <section aria-labelledby="explore" className="mx-auto mt-16 max-w-3xl">
          <h2 id="explore" className="font-display text-xl font-bold tracking-tight text-foreground">{p.exploreTitle}</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {SOLUTIONS.map((sol) => (
              <li key={sol.slug}>
                <LocaleLink href={`/solutions/${sol.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:bg-secondary">
                  {s.pages[sol.slug].title}
                  <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" />
                </LocaleLink>
              </li>
            ))}
            <li>
              <LocaleLink href="/features" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:bg-secondary">
                {p.exploreFeatures} <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" />
              </LocaleLink>
            </li>
          </ul>
        </section>

        <aside className="relative mx-auto mt-16 max-w-5xl overflow-hidden rounded-3xl bg-brand p-6 text-white ring-1 ring-amber-500/30 sm:p-10" aria-label={p.cta.title}>
          <div aria-hidden className="pointer-events-none absolute -end-16 -top-16 size-64 rounded-full bg-amber-400/15 blur-2xl" />
          <h2 className="relative font-display text-2xl font-bold tracking-tight sm:text-3xl">{p.cta.title}</h2>
          <p className="relative mt-3 max-w-2xl leading-7 text-emerald-50">{p.cta.text}</p>
          <div className="relative mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={DEMO_URL}>{p.cta.demo}</ButtonLink>
            <ButtonLink href={whatsappLink(common.whatsappMessage)} variant="deep"><MessageCircle aria-hidden="true" /> {p.cta.whatsapp}</ButtonLink>
          </div>
        </aside>
      </Container>
      <MobileTrialBar />
    </PageShell>
  )
}
