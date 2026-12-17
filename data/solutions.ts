import type { FeatureSlug } from '@/data/feature-pages'
import { LOCALES, type Locale } from '@/i18n/config'

/**
 * Landing pages for what plot dealers and developers search for.
 * This file holds the structure only: which product screen each page shows, which feature pages each section links to, and the related pages.
 * The text lives in messages/<lang>/solutions.ts under the same slug; the n-th section there goes with the n-th section here.
 * Claims follow docs/PROJECT-UPDATE.md in the CRM repo: nothing here is a statistic or a customer quote.
 */
export type SolutionSlug = string
export type Solution = {
  slug: string
  /** A drawn product screen, chosen from the feature pages. */
  visual: FeatureSlug
  sections: { features: FeatureSlug[] }[]
  related: SolutionSlug[]
}

export const SOLUTIONS = [
  {
    slug: 'plot-management-software',
    visual: 'projects-blocks-plots',
    sections: [{ features: ['projects-blocks-plots', 'plan-map', 'bulk-import'] }, { features: ['deals-customers', 'payment-plan-templates', 'salesperson-wallet'] }, { features: ['receipts-slips', 'client-ledger', 'installment-plans'] }],
    related: ['installment-management-software', 'housing-society-management-software'],
  },
  {
    slug: 'housing-society-management-software',
    visual: 'plan-map',
    sections: [{ features: ['projects-blocks-plots', 'plan-map'] }, { features: ['agreements-letters', 'deal-changes'] }, { features: ['installment-plans', 'investors-profit-split', 'reports-exports'] }, { features: ['roles-branches', 'audit-log'] }],
    related: ['plot-management-software', 'plot-file-transfer-and-allotment-software'],
  },
  {
    slug: 'installment-management-software',
    visual: 'installment-plans',
    sections: [{ features: ['installment-plans', 'payment-plan-templates'] }, { features: ['receipts-slips', 'client-ledger'] }, { features: ['overdue-reminders'] }],
    related: ['property-dealer-accounting-software', 'plot-management-software'],
  },
  {
    slug: 'real-estate-crm-pakistan',
    visual: 'meta-lead-ads',
    sections: [{ features: ['meta-lead-ads'] }, { features: ['whatsapp-capture'] }, { features: ['follow-up-reminders', 'deals-customers'] }],
    related: ['plot-management-software', 'housing-society-management-software'],
  },
  {
    slug: 'property-dealer-accounting-software',
    visual: 'client-ledger',
    sections: [{ features: ['client-ledger', 'receipts-slips'] }, { features: ['dealer-mutuals', 'investors-profit-split', 'salesperson-wallet'] }, { features: ['reports-exports', 'general-ledger'] }],
    related: ['installment-management-software', 'plot-file-transfer-and-allotment-software'],
  },
  {
    slug: 'plot-file-transfer-and-allotment-software',
    visual: 'deal-changes',
    sections: [{ features: ['deal-changes', 'agreements-letters'] }, { features: ['deal-changes', 'receipts-slips'] }, { features: ['audit-log', 'roles-branches'] }],
    related: ['housing-society-management-software', 'property-dealer-accounting-software'],
  },
] as const satisfies readonly Solution[]

export type SolutionKey = (typeof SOLUTIONS)[number]["slug"]

export function getSolution(slug: string): (typeof SOLUTIONS)[number] | undefined {
  return SOLUTIONS.find((s) => s.slug === slug)
}

/** The solution pages that link to a feature, for the "solutions that use this feature" list on the feature page. */
export function solutionsUsing(feature: FeatureSlug) {
  return SOLUTIONS.filter((s) => s.sections.some((sec) => (sec.features as readonly FeatureSlug[]).includes(feature)))
}

export const SOLUTION_LOCALES: readonly Locale[] = LOCALES
