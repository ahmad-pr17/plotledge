import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Check, Info, MessageCircle } from 'lucide-react'
import { PageShell } from '@/components/sections/page-shell'
import { ButtonLink } from '@/components/shared/button-link'
import { Container } from '@/components/shared/container'
import { FeatureVisual } from '@/components/sections/feature-visual'
import { HeroBackdrop } from '@/components/shared/hero-backdrop'
import { LocaleLink } from '@/components/shared/locale-link'
import Image from 'next/image'
import { FEATURE_GROUPS, FEATURE_LOCALES, FEATURE_SHOTS, FEATURE_SLUGS, FEATURE_TIER, featureGroupOf, isFeatureSlug } from '@/data/feature-pages'
import { MEGA_MENU_ICONS } from '@/data/mega-menu'
import { solutionsUsing } from '@/data/solutions'
import { localePath } from '@/i18n/path'
import { openGraphLocale, pageAlternates } from '@/i18n/seo'
import { getLocale, getMessages } from '@/i18n/server'
import { fmt } from '@/i18n/text'
import { breadcrumbJsonLd, jsonLdString } from '@/lib/jsonld'
import { DEMO_URL, SITE_NAME, SITE_URL, whatsappLink } from '@/lib/site'

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return FEATURE_LOCALES.flatMap((lang) => FEATURE_SLUGS.map((slug) => ({ lang, slug })))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  if (!isFeatureSlug(slug)) return {}
  const locale = await getLocale()
  if (!FEATURE_LOCALES.includes(locale)) return {}
  const { featurePages: f, megaMenu } = await getMessages()
  const page = f.pages[slug]
  const gi = featureGroupOf(slug)
  // The menu name is short and says what the feature is, so it fits a search result better than the headline.
  const title = megaMenu.groups[gi].items[(FEATURE_GROUPS[gi].slugs as readonly string[]).indexOf(slug)].title
  const path = `/features/${slug}`
  return {
    title,
    description: page.summary,
    alternates: pageAlternates(locale, path, FEATURE_LOCALES),
    openGraph: { title, description: page.summary, type: 'website', url: localePath(locale, path), ...openGraphLocale(locale) },
    twitter: { card: 'summary_large_image', title, description: page.summary },
  }
}

export default async function FeaturePage({ params }: Params) {
  const { slug } = await params
  if (!isFeatureSlug(slug)) notFound()
  const locale = await getLocale()
  if (!FEATURE_LOCALES.includes(locale)) notFound()

  const { featurePages: f, megaMenu, common, solutions: sm } = await getMessages()
  const solutions = solutionsUsing(slug)
  const page = f.pages[slug]
  const gi = featureGroupOf(slug)
  const group = megaMenu.groups[gi]
  const slugs = FEATURE_GROUPS[gi].slugs as readonly string[]
  const ii = slugs.indexOf(slug)
  const Icon = MEGA_MENU_ICONS[gi][ii]
  const tier = FEATURE_TIER[slug]
  const siblings = slugs.map((s, i) => ({ slug: s, title: group.items[i].title })).filter((s) => s.slug !== slug)
  const note = 'note' in page ? (page.note as string) : undefined
  const path = `/features/${slug}`

  const breadcrumbs = breadcrumbJsonLd([
    { name: f.breadcrumbHome, path: localePath(locale, '/') },
    { name: f.breadcrumbFeatures, path: localePath(locale, '/features') },
    { name: group.items[ii].title, path: localePath(locale, path) },
  ])
  const webPage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.headline,
    description: page.summary,
    url: `${SITE_URL}${localePath(locale, path)}`,
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
  }
  const howTo = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: `${group.items[ii].title}: ${f.sectionSteps}`,
    step: page.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.text })),
  }

  return (
    <PageShell flush>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(webPage) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(howTo) }} />

      <section className="relative overflow-hidden pb-8 pt-20 md:pb-12 md:pt-24">
        <HeroBackdrop />
        <Container className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
          <nav aria-label={f.breadcrumbLabel}>
            <LocaleLink href="/features" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:bg-secondary">
              <ArrowLeft aria-hidden className="size-4 rtl:-scale-x-100" />
              {f.allFeatures}
            </LocaleLink>
          </nav>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-paid-soft text-paid-ink"><Icon className="size-5" aria-hidden /></span>
            <p className="eyebrow">{group.title}</p>
            {tier && <span className="rounded-full bg-pending-soft px-2.5 py-0.5 text-xs font-bold text-pending-ink">{f.tiers[tier]}</span>}
          </div>
          <h1 className="t-h2 mt-4 max-w-3xl text-foreground">{page.headline}</h1>
          <p className="t-lead measure mt-5 text-muted-foreground">{page.summary}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={DEMO_URL}>{f.cta.demo}</ButtonLink>
            <ButtonLink href={whatsappLink(common.whatsappMessage)} variant="secondary"><MessageCircle aria-hidden="true" /> {f.cta.whatsapp}</ButtonLink>
          </div>
          </div>
          <FeatureVisual slug={slug} />
        </Container>
      </section>

      <Container className="pb-20 md:pb-28">
        <section aria-labelledby="points" className="pt-6">
          <h2 id="points" className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{f.sectionPoints}</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {page.points.map((p) => (
              <li key={p.title} className="rounded-2xl border border-border bg-card p-6">
                <span className="grid size-8 place-items-center rounded-full bg-paid-soft text-paid-ink"><Check className="size-4" aria-hidden /></span>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{p.title}</h3>
                <p className="mt-2 leading-7 text-muted-foreground">{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {FEATURE_SHOTS[slug] && (
          <section aria-labelledby="inapp" className="mt-16">
            <h2 id="inapp" className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{f.sectionInApp}</h2>
            <figure className="mx-auto mt-6 max-w-4xl overflow-hidden rounded-2xl border border-border bg-card shadow-[0_24px_60px_-28px_rgb(6_56_42/.35)]">
              <Image src={`/features/${FEATURE_SHOTS[slug]}.jpg`} alt={group.items[ii].title} width={800} height={500} sizes="(min-width: 896px) 896px, 100vw" className="h-auto w-full" />
            </figure>
          </section>
        )}

        <section aria-labelledby="steps" className="mt-16">
          <h2 id="steps" className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{f.sectionSteps}</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {page.steps.map((s, i) => (
              <li key={s.title} className="relative rounded-2xl bg-secondary p-6">
                <span className="font-mono text-sm font-bold text-[var(--eyebrow)]">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 leading-7 text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {note && (
          <aside className="mt-10 flex gap-3 rounded-2xl border border-border bg-card p-5" aria-label={f.sectionNote}>
            <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
            <p className="leading-7 text-muted-foreground"><span className="font-semibold text-foreground">{f.sectionNote}. </span>{note}</p>
          </aside>
        )}

        {siblings.length > 0 && (
          <section aria-labelledby="more" className="mt-16">
            <h2 id="more" className="font-display text-xl font-bold tracking-tight text-foreground">{fmt(f.sectionMore, { group: group.title })}</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {siblings.map((s) => (
                <li key={s.slug}>
                  <LocaleLink href={`/features/${s.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:bg-secondary">
                    {s.title}
                    <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" />
                  </LocaleLink>
                </li>
              ))}
            </ul>
          </section>
        )}

        {solutions.length > 0 && (
          <section aria-labelledby="solutions" className="mt-16">
            <h2 id="solutions" className="font-display text-xl font-bold tracking-tight text-foreground">{sm.usedIn}</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {solutions.map((s) => (
                <li key={s.slug}>
                  <LocaleLink href={`/solutions/${s.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:bg-secondary">
                    {sm.pages[s.slug].title}
                    <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" />
                  </LocaleLink>
                </li>
              ))}
            </ul>
          </section>
        )}

        <aside className="relative mt-16 overflow-hidden rounded-3xl bg-brand p-6 text-white ring-1 ring-amber-500/30 sm:p-10" aria-label={f.cta.title}>
          <div aria-hidden className="pointer-events-none absolute -end-16 -top-16 size-64 rounded-full bg-amber-400/15 blur-2xl" />
          <h2 className="relative font-display text-2xl font-bold tracking-tight sm:text-3xl">{f.cta.title}</h2>
          <p className="relative mt-3 max-w-2xl leading-7 text-emerald-50">{f.cta.text}</p>
          <div className="relative mt-6 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={DEMO_URL}>{f.cta.demo}</ButtonLink>
            <ButtonLink href={whatsappLink(common.whatsappMessage)} variant="deep"><MessageCircle aria-hidden="true" /> {f.cta.whatsapp}</ButtonLink>
          </div>
        </aside>
      </Container>
    </PageShell>
  )
}
