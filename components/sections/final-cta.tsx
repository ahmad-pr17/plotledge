import { ArrowRight, MessageCircle } from 'lucide-react'
import { ButtonLink } from '@/components/shared/button-link'
import { Reveal } from '@/components/shared/reveal'
import { Section } from '@/components/shared/container'
import { getMessages } from '@/i18n/server'
import { CRM_LOGIN_URL, DEMO_URL, whatsappLink } from '@/lib/site'

export async function FinalCta() {
  const { finalCta: m, common } = await getMessages()
  return (
    <Section id="start" className="hx-cta" containerClassName="text-center">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="hx-aurora absolute inset-0 [mask-image:linear-gradient(to_top,#000_40%,transparent)]" />
        <div className="hx-dots absolute inset-0 [mask-image:linear-gradient(to_top,#000_30%,transparent_90%)]" />
      </div>
      <Reveal>
        <h2 className="t-h2 mx-auto max-w-3xl text-foreground">{m.title}</h2>
        <p className="t-lead measure mx-auto mt-5 text-muted-foreground">{m.lead}</p>
        <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <ButtonLink href={DEMO_URL} size="lg">{m.cta.primary} <ArrowRight className="rtl:-scale-x-100" /></ButtonLink>
          <ButtonLink href={CRM_LOGIN_URL} variant="secondary" size="lg">{m.cta.secondary}</ButtonLink>
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          {m.trialNote}{' '}
          <a href={whatsappLink(common.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary underline underline-offset-4">
            <MessageCircle className="size-4" aria-hidden /> {m.whatsapp}
          </a>
        </p>
      </Reveal>
    </Section>
  )
}
