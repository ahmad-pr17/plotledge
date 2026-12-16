import { LOCALES, type Locale } from '@/i18n/config'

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

/** Every language has its own feature pages. */
export const FEATURE_LOCALES: readonly Locale[] = LOCALES

/** Real screenshots of the app, in public/features. Names, companies, projects and contact details in them were replaced with sample ones before the picture was taken. */
export const FEATURE_SHOTS: Partial<Record<FeatureSlug, string>> = {
  'projects-blocks-plots': 'inventory',
  'plan-map': 'inventory',
  'deals-customers': 'deals-customers',
  'receipts-slips': 'receipts-slips',
  'salesperson-wallet': 'salesperson-wallet',
  'meta-lead-ads': 'leads',
  'whatsapp-capture': 'leads',
  'follow-up-reminders': 'leads',
  'roles-branches': 'roles-branches',
  'audit-log': 'audit-log',
}
