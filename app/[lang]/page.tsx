import dynamic from 'next/dynamic'
import { BentoFeatures } from '@/components/sections/bento-features'
import { FinalCta } from '@/components/sections/final-cta'
import { FloatingActions } from '@/components/sections/floating-actions'
import { Footer } from '@/components/sections/footer'
import { Hero } from '@/components/sections/hero'
import { HowItWorks } from '@/components/sections/how-it-works'
import { Navbar } from '@/components/sections/navbar'
import { ProblemSolution } from '@/components/sections/problem-solution'
import { faqJsonLd, jsonLdString } from '@/lib/jsonld'
import { getMessages } from '@/i18n/server'
import { getRates } from '@/lib/rates'

// Below-the-fold sections with charts and interactive widgets are split into their own chunks.
// They still render on the server, so the content stays in the HTML for search engines.
const Pricing = dynamic(() => import('@/components/sections/pricing').then((m) => m.Pricing))
const Faq = dynamic(() => import('@/components/sections/faq').then((m) => m.Faq))

export default async function Page() {
  const rates = await getRates()
  const m = await getMessages()
  return (
    <>
      <Navbar />
      <main id="content">
        <Hero />
        <ProblemSolution />
        <BentoFeatures />
        <HowItWorks />
        <Pricing rates={rates} />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingActions />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd(m.faq.items)) }} />
    </>
  )
}
