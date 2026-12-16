import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowLeft, MessageCircle } from 'lucide-react'
import { PageShell } from '@/components/sections/page-shell'
import { ButtonLink } from '@/components/shared/button-link'
import { Container } from '@/components/shared/container'
import { HeroBackdrop } from '@/components/shared/hero-backdrop'
import { LocaleLink } from '@/components/shared/locale-link'
import { FEATURE_GROUPS, FEATURE_LOCALES, FEATURE_TIER, type FeatureSlug } from '@/data/feature-pages'
import { MEGA_MENU_ICONS } from '@/data/mega-menu'
import { localePath } from '@/i18n/path'
import { openGraphLocale, pageAlternates } from '@/i18n/seo'
import { getLocale, getMessages } from '@/i18n/server'
import { breadcrumbJsonLd, jsonLdString } from '@/lib/jsonld'
import { DEMO_URL, SITE_URL, whatsappLink } from '@/lib/site'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale()
  if (!FEATURE_LOCALES.includes(locale)) return {}
  const { featurePages: f } = await getMessages()
  return {
    title: f.indexMetaTitle,
    description: f.indexLead,
    alternates: pageAlternates(locale, '/features', FEATURE_LOCALES),
    openGraph: { title: f.indexMetaTitle, description: f.indexLead, type: 'website', url: localePath(locale, '/features'), ...openGraphLocale(locale) },
    twitter: { card: 'summary_large_image', title: f.indexMetaTitle, description: f.indexLead },
  }
}

export default async function FeaturesPage() {
  const locale = await getLocale()
  if (!FEATURE_LOCALES.includes(locale)) notFound()
  const { featurePages: f, megaMenu, common } = await getMessages()
  const breadcrumbs = breadcrumbJsonLd([
    { name: f.breadcrumbHome, path: localePath(locale, '/') },
    { name: f.breadcrumbFeatures, path: localePath(locale, '/features') },
  ])
  const list = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: FEATURE_GROUPS.flatMap((g, gi) => g.slugs.map((s, ii) => ({ slug: s, title: megaMenu.groups[gi].items[ii].title }))).map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.title,
      url: `${SITE_URL}${localePath(locale, `/features/${it.slug}`)}`,
    })),
  }

  return (
    <PageShell flush>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(list) }} />

      <section className="relative overflow-hidden pb-10 pt-28 md:pb-14 md:pt-36">
        <HeroBackdrop />
        <Container>
          <nav aria-label={f.breadcrumbLabel}>
            <LocaleLink href="/" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:bg-secondary">
              <ArrowLeft aria-hidden className="size-4 rtl:-scale-x-100" />
              {f.breadcrumbHome}
            </LocaleLink>
          </nav>
          <p className="eyebrow mt-8">{f.eyebrow}</p>
          <h1 className="t-h2 mt-3 max-w-3xl text-foreground">{f.indexTitle}</h1>
          <p className="t-lead measure mt-5 text-muted-foreground">{f.indexLead}</p>
        </Container>
      </section>

      <Container className="pb-20 md:pb-28">
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {FEATURE_GROUPS.map((g, gi) => (
            <section key={megaMenu.groups[gi].title} aria-labelledby={`g${gi}`}>
              <h2 id={`g${gi}`} className="mb-3 border-b border-border pb-2 font-mono text-xs font-semibold uppercase tracking-widest text-[var(--eyebrow)]">{megaMenu.groups[gi].title}</h2>
              <ul className="flex flex-col gap-1">
                {g.slugs.map((slug, ii) => {
                  const Icon = MEGA_MENU_ICONS[gi][ii]
                  const item = megaMenu.groups[gi].items[ii]
                  const tier = FEATURE_TIER[slug as FeatureSlug]
                  return (
                    <li key={slug}>
                      <LocaleLink href={`/features/${slug}`} className="group -mx-2 flex items-start gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-muted">
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-paid-soft text-paid-ink"><Icon className="size-[18px]" aria-hidden /></span>
                        <span className="flex flex-col">
                          <span className="flex items-center gap-2 text-[15px] font-semibold leading-snug text-foreground">
                            {item.title}
                            {tier && <span className="rounded-full bg-pending-soft px-2 py-px text-[10px] font-bold text-pending-ink">{tier === 'gold' ? megaMenu.goldTag : 'Enterprise'}</span>}
                          </span>
                          <span className="text-[13px] leading-snug text-muted-foreground">{item.desc}</span>
                        </span>
                      </LocaleLink>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>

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
