import { LOCALES, type Locale } from '@/i18n/config'

/** Non-text facts about each guide. All words live in messages/<lang>/guides.ts, keyed by slug. */
export type Guide = {
  slug: string
  /** ISO date. */
  date: string
  readMinutes: number
  /** Languages the guide is written in. Leave out when it exists in every language. Other languages get no page, no sitemap entry and no hreflang for it. */
  locales?: readonly Locale[]
}

export const guides: Guide[] = [
  { slug: 'how-to-track-plot-installments-without-excel', date: '2026-09-15', readMinutes: 4 },
  { slug: 'payment-slips-and-receipts-for-property-dealers', date: '2026-09-22', readMinutes: 4 },
  { slug: 'split-profit-between-investors-on-a-plot-project', date: '2026-09-29', readMinutes: 4 },
  { slug: 'how-to-choose-installment-management-software-in-pakistan', date: '2026-11-09', readMinutes: 5 },
  { slug: 'real-estate-crm-vs-erp-for-plot-dealers', date: '2026-11-09', readMinutes: 4 },
  { slug: 'how-to-track-plot-file-transfers-and-ownership-history', date: '2026-11-09', readMinutes: 4 },
  { slug: 'plot-installment-schedule-template', date: '2026-12-15', readMinutes: 5, locales: ['en', 'ur'] },
  { slug: 'plot-ledge-vs-excel-for-property-dealers', date: '2026-12-15', readMinutes: 5, locales: ['en', 'ur'] },
  { slug: 'how-to-verify-bank-slips-and-payment-proofs', date: '2026-12-15', readMinutes: 4, locales: ['en', 'ur'] },
]

/** Languages a guide is available in. */
export function guideLocales(guide: Guide): readonly Locale[] {
  return guide.locales ?? LOCALES
}

/** Guides written in this language, in list order. */
export function guidesFor(locale: Locale): Guide[] {
  return guides.filter((g) => guideLocales(g).includes(locale))
}

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug)
}
