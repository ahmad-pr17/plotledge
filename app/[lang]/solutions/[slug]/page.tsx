import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { FeatureVisual } from '@/components/sections/feature-visual'
import { PageShell } from '@/components/sections/page-shell'
import { ButtonLink } from '@/components/shared/button-link'
import { Container } from '@/components/shared/container'
import { HeroBackdrop } from '@/components/shared/hero-backdrop'
import { LocaleLink } from '@/components/shared/locale-link'
import { FEATURE_GROUPS, type FeatureSlug } from '@/data/feature-pages'
import { SOLUTIONS, getSolution } from '@/data/solutions'
import { localePath } from '@/i18n/path'
import { openGraphLocale, pageAlternates } from '@/i18n/seo'
import { getLocale, getMessages } from '@/i18n/server'
import { breadcrumbJsonLd, faqJsonLd, jsonLdString } from '@/lib/jsonld'
import { DEMO_URL, SITE_URL, whatsappLink } from '@/lib/site'

type Params = { params: Promise<{ slug: string }> }

// These pages are written in English only, so they exist only on the English site.
export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ lang: 'en', slug: s.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const s = getSolution(slug)
  if (!s) return {}
  const locale = await getLocale()
  if (locale !== 'en') return {}
  const path = `/solutions/${s.slug}`
  return {
    title: s.title,
    description: s.description,
    alternates: pageAlternates(locale, path, ['en']),
    openGraph: { title: s.title, description: s.description, type: 'website', url: localePath(locale, path), ...openGraphLocale(locale) },
    twitter: { card: 'summary_large_image', title: s.title, description: s.description },
  }
}

export default async function SolutionPage({ params }: Params) {
  const { slug } = await params
  const s = getSolution(slug)
  const locale = await getLocale()
  if (!s || locale !== 'en') notFound()
  const { megaMenu, common } = await getMessages()

  const titleOf = (f: FeatureSlug) => {
    for (let gi = 0; gi < FEATURE_GROUPS.length; gi++) {
      const ii = (FEATURE_GROUPS[gi].slugs as readonly string[]).indexOf(f)
      if (ii >= 0) return megaMenu.groups[gi].items[ii].title
    }
    return f
  }
  const path = `/solutions/${s.slug}`
  const breadcrumbs = breadcrumbJsonLd([
    { name: 'Home', path: localePath(locale, '/') },
    { name: 'Features', path: localePath(locale, '/features') },
    { name: s.title, path: localePath(locale, path) },
  ])
  const webPage = { '@context': 'https://schema.org', '@type': 'WebPage', name: s.title, description: s.description, url: `${SITE_URL}${localePath(locale, path)}`, isPartOf: { '@type': 'WebSite', url: SITE_URL } }

  return (
    <PageShell flush>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(webPage) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd(s.faqs)) }} />

      <section className="relative overflow-hidden pb-8 pt-20 md:pb-12 md:pt-24">
        <HeroBackdrop />
        <Container className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <p className="eyebrow mt-6">Plot Ledge</p>
            <h1 className="t-h2 mt-3 max-w-3xl text-foreground">{s.h1}</h1>
            <p className="t-lead measure mt-5 text-muted-foreground">{s.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={DEMO_URL}>Book a free demo</ButtonLink>
              <ButtonLink href={whatsappLink(common.whatsappMessage)} variant="secondary"><MessageCircle aria-hidden="true" /> Chat on WhatsApp</ButtonLink>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">15-day free trial. Plans from Rs 10,000 a month.</p>
          </div>
          <FeatureVisual slug={s.visual} />
        </Container>
      </section>

      <Container className="pb-20 md:pb-28">
        <div className="grid gap-6 pt-6">
          {s.sections.map((sec) => (
            <section key={sec.heading} className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">{sec.heading}</h2>
              <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">{sec.body}</p>
              <ul className="mt-5 flex flex-wrap gap-3">
                {sec.features.map((f) => (
                  <li key={f}>
                    <LocaleLink href={`/features/${f}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-secondary px-4 text-sm font-semibold text-foreground transition-colors hover:bg-muted">
                      {titleOf(f)}
                      <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" />
                    </LocaleLink>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <section aria-labelledby="faq" className="mt-16">
          <h2 id="faq" className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Questions people ask</h2>
          <div className="mt-6 grid gap-3">
            {s.faqs.map((f) => (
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

        <section aria-labelledby="related" className="mt-16">
          <h2 id="related" className="font-display text-xl font-bold tracking-tight text-foreground">Related</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {s.related.map((r) => {
              const rs = getSolution(r)
              return rs ? (
                <li key={r}>
                  <LocaleLink href={`/solutions/${r}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:bg-secondary">
                    {rs.title}
                    <ArrowRight aria-hidden className="size-4" />
                  </LocaleLink>
                </li>
              ) : null
            })}
            <li>
              <LocaleLink href="/features" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:bg-secondary">All features <ArrowRight aria-hidden className="size-4" /></LocaleLink>
            </li>
          </ul>
        </section>

        <aside className="relative mt-16 overflow-hidden rounded-3xl bg-brand p-6 text-white ring-1 ring-amber-500/30 sm:p-10" aria-label="Book a demo">
          <div aria-hidden className="pointer-events-none absolute -end-16 -top-16 size-64 rounded-full bg-amber-400/15 blur-2xl" />
          <h2 className="relative font-display text-2xl font-bold tracking-tight sm:text-3xl">See it with your own plots.</h2>
          <p className="relative mt-3 max-w-2xl leading-7 text-emerald-50">Book a free demo and we will set up a project, a deal and an installment plan with you.</p>
          <div className="relative mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={DEMO_URL}>Book a free demo</ButtonLink>
            <ButtonLink href={whatsappLink(common.whatsappMessage)} variant="deep"><MessageCircle aria-hidden="true" /> Chat on WhatsApp</ButtonLink>
          </div>
        </aside>
      </Container>
    </PageShell>
  )
}
