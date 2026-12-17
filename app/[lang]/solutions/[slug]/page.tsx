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
import { SOLUTIONS, SOLUTION_LOCALES, getSolution } from '@/data/solutions'
import { localePath } from '@/i18n/path'
import { openGraphLocale, pageAlternates } from '@/i18n/seo'
import { getLocale, getMessages } from '@/i18n/server'
import { breadcrumbJsonLd, faqJsonLd, jsonLdString } from '@/lib/jsonld'
import { DEMO_URL, SITE_URL, whatsappLink } from '@/lib/site'

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return SOLUTION_LOCALES.flatMap((lang) => SOLUTIONS.map((s) => ({ lang, slug: s.slug })))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const s = getSolution(slug)
  if (!s) return {}
  const locale = await getLocale()
  if (!SOLUTION_LOCALES.includes(locale)) return {}
  const t = (await getMessages()).solutions.pages[s.slug]
  const path = `/solutions/${s.slug}`
  return {
    title: t.title,
    description: t.description,
    alternates: pageAlternates(locale, path, SOLUTION_LOCALES),
    openGraph: { title: t.title, description: t.description, type: 'website', url: localePath(locale, path), ...openGraphLocale(locale) },
    twitter: { card: 'summary_large_image', title: t.title, description: t.description },
  }
}

export default async function SolutionPage({ params }: Params) {
  const { slug } = await params
  const s = getSolution(slug)
  const locale = await getLocale()
  if (!s || !SOLUTION_LOCALES.includes(locale)) notFound()
  const { megaMenu, common, solutions: m } = await getMessages()
  const t = m.pages[s.slug]

  const titleOf = (f: FeatureSlug) => {
    for (let gi = 0; gi < FEATURE_GROUPS.length; gi++) {
      const ii = (FEATURE_GROUPS[gi].slugs as readonly string[]).indexOf(f)
      if (ii >= 0) return megaMenu.groups[gi].items[ii].title
    }
    return f
  }
  const path = `/solutions/${s.slug}`
  const breadcrumbs = breadcrumbJsonLd([
    { name: m.breadcrumbHome, path: localePath(locale, '/') },
    { name: m.breadcrumbFeatures, path: localePath(locale, '/features') },
    { name: t.title, path: localePath(locale, path) },
  ])
  const webPage = { '@context': 'https://schema.org', '@type': 'WebPage', name: t.title, description: t.description, url: `${SITE_URL}${localePath(locale, path)}`, isPartOf: { '@type': 'WebSite', url: SITE_URL } }

  return (
    <PageShell flush>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(webPage) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd(t.faqs)) }} />

      <section className="relative overflow-hidden pb-8 pt-20 md:pb-12 md:pt-24">
        <HeroBackdrop />
        <Container className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <p className="eyebrow mt-6">Plot Ledge</p>
            <h1 className="t-h2 mt-3 max-w-3xl text-foreground">{t.h1}</h1>
            <p className="t-lead measure mt-5 text-muted-foreground">{t.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={DEMO_URL}>{m.demo}</ButtonLink>
              <ButtonLink href={whatsappLink(common.whatsappMessage)} variant="secondary"><MessageCircle aria-hidden="true" /> {m.whatsapp}</ButtonLink>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">{m.trialNote}</p>
          </div>
          <FeatureVisual slug={s.visual} />
        </Container>
      </section>

      <Container className="pb-20 md:pb-28">
        <div className="grid gap-6 pt-6">
          {s.sections.map((sec, i) => (
            <section key={t.sections[i].heading} className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">{t.sections[i].heading}</h2>
              <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">{t.sections[i].body}</p>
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
          <h2 id="faq" className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{m.faqHeading}</h2>
          <div className="mt-6 grid gap-3">
            {t.faqs.map((f) => (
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
          <h2 id="related" className="font-display text-xl font-bold tracking-tight text-foreground">{m.relatedHeading}</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {s.related.map((r) => {
              const rs = getSolution(r)
              return rs ? (
                <li key={r}>
                  <LocaleLink href={`/solutions/${r}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:bg-secondary">
                    {m.pages[rs.slug].title}
                    <ArrowRight aria-hidden className="size-4" />
                  </LocaleLink>
                </li>
              ) : null
            })}
            <li>
              <LocaleLink href="/features" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:bg-secondary">{m.allFeatures} <ArrowRight aria-hidden className="size-4" /></LocaleLink>
            </li>
          </ul>
        </section>

        <aside className="relative mt-16 overflow-hidden rounded-3xl bg-brand p-6 text-white ring-1 ring-amber-500/30 sm:p-10" aria-label={m.demo}>
          <div aria-hidden className="pointer-events-none absolute -end-16 -top-16 size-64 rounded-full bg-amber-400/15 blur-2xl" />
          <h2 className="relative font-display text-2xl font-bold tracking-tight sm:text-3xl">{m.cta.title}</h2>
          <p className="relative mt-3 max-w-2xl leading-7 text-emerald-50">{m.cta.text}</p>
          <div className="relative mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={DEMO_URL}>{m.demo}</ButtonLink>
            <ButtonLink href={whatsappLink(common.whatsappMessage)} variant="deep"><MessageCircle aria-hidden="true" /> {m.whatsapp}</ButtonLink>
          </div>
        </aside>
      </Container>
    </PageShell>
  )
}
