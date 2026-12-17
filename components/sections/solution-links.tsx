import { ArrowRight } from 'lucide-react'
import { LocaleLink } from '@/components/shared/locale-link'
import { Reveal } from '@/components/shared/reveal'
import { Section } from '@/components/shared/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { SOLUTIONS } from '@/data/solutions'
import { getMessages } from '@/i18n/server'

/** Homepage links to the solution pages, so they are reachable from the most-visited page and carry descriptive anchor text. */
export async function SolutionLinks() {
  const { solutions: m } = await getMessages()
  return (
    <Section id="solutions" aria-labelledby="solutions-title">
      <SectionHeading align="center" eyebrow={m.heading} title={<span id="solutions-title">{m.homeTitle}</span>} description={m.homeLead} />
      <Reveal className="mt-10">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((s) => (
            <li key={s.slug}>
              <LocaleLink
                href={`/solutions/${s.slug}`}
                className="card-solid flex h-full min-h-11 items-center justify-between gap-4 p-5 font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                {m.pages[s.slug].title}
                <ArrowRight aria-hidden className="size-4 shrink-0 text-primary rtl:-scale-x-100" />
              </LocaleLink>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
