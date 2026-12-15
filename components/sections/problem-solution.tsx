import { Section } from '@/components/shared/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { getMessages } from '@/i18n/server'
import { WhyTabs } from './why-tabs'

/** "Why Plot Ledge": a headline and the tabbed before/after panels (client ledger, leads, plots, investors, reports). */
export async function ProblemSolution() {
  const m = (await getMessages()).problem
  return (
    <Section id="problem" tone="deep" className="hx-flat">
      <SectionHeading tone="deep" eyebrow={m.eyebrow} title={m.title} description={m.description} />
      <WhyTabs />
    </Section>
  )
}
