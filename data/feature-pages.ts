import type { Locale } from '@/i18n/config'

/**
 * One page per item of the header's Features menu, in the same order as messages.megaMenu.groups.
 * The text for each lives in messages/en/featurePages.ts under the same slug.
 * `tier` marks plan-limited features so the page can say so.
 */
export const FEATURE_GROUPS = [
  { slugs: ['projects-blocks-plots', 'plan-map', 'bulk-import'] },
  { slugs: ['deals-customers', 'payment-plan-templates', 'deal-changes', 'salesperson-wallet'] },
  { slugs: ['installment-plans', 'receipts-slips', 'client-ledger', 'overdue-reminders'] },
  { slugs: ['investors-profit-split', 'dealer-mutuals', 'reports-exports', 'general-ledger'] },
  { slugs: ['meta-lead-ads', 'whatsapp-capture', 'follow-up-reminders'] },
  { slugs: ['agreements-letters', 'customer-portal'] },
  { slugs: ['roles-branches', 'white-label-domain', 'phone-app', 'audit-log'] },
] as const

export type FeatureSlug = (typeof FEATURE_GROUPS)[number]['slugs'][number]

export const FEATURE_SLUGS: FeatureSlug[] = FEATURE_GROUPS.flatMap((g) => [...g.slugs])

/** Plans that include a feature, when it is not on every plan. */
export const FEATURE_TIER: Partial<Record<FeatureSlug, 'gold' | 'enterprise'>> = {
  'bulk-import': 'gold',
  'deal-changes': 'gold',
  'salesperson-wallet': 'gold',
  'investors-profit-split': 'gold',
  'dealer-mutuals': 'gold',
  'general-ledger': 'enterprise',
  'meta-lead-ads': 'gold',
  'whatsapp-capture': 'gold',
  'follow-up-reminders': 'gold',
}

export function featureGroupOf(slug: FeatureSlug): number {
  return FEATURE_GROUPS.findIndex((g) => (g.slugs as readonly string[]).includes(slug))
}

export function isFeatureSlug(slug: string): slug is FeatureSlug {
  return (FEATURE_SLUGS as string[]).includes(slug)
}

/** The feature pages are English only for now. Other languages get the English page, with the language's own header and footer. */
export const FEATURE_LOCALES: readonly Locale[] = ['en']
