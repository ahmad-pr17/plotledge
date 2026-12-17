// English text for the pricing page (/pricing). See docs/i18n.md.
// Server-only. The FAQ feeds the FAQPage structured data, so prices, limits and the trial length are written out in full:
// keep them in step with data/pricing.ts (Silver Rs 8,999, Gold Rs 39,999, yearly Rs 95,988 and Rs 407,988, saving 11% and 15%, 15-day trial)
// and with the refund policy in messages/en/legal.ts. Placeholders: {days} {price} {pct}.
const pricingPage = {
  eyebrow: 'Pricing',
  title: 'Plot Ledge pricing',
  lead: 'Try Plot Ledge free for {days} days, then choose a plan from {price} a month. Paying yearly saves up to {pct}%.',
  metaTitle: 'Pricing: Plans from Rs 8,999 a Month',
  metaDescription: 'Plot Ledge pricing in rupees: Silver Rs 8,999 and Gold Rs 39,999 a month, yearly saves up to 15%, Enterprise on request. 15-day free trial, no payment needed.',
  trust: ['{days}-day free trial', 'No payment needed to start', 'Cancel at any time'],
  breadcrumbHome: 'Home',
  breadcrumbLabel: 'Breadcrumb',
  compareTitle: 'Compare every feature',
  compareLead: 'What each plan includes, side by side.',
  faqTitle: 'Pricing questions',
  billingNote: 'Billing is in rupees. See the <refund>refund and cancellation policy</refund> and the <terms>terms of use</terms>.',
  faqs: [
    { q: 'How much does Plot Ledge cost?', a: 'Silver is Rs 8,999 a month and Gold is Rs 39,999 a month. Paying yearly costs Rs 95,988 for Silver (Rs 7,999 a month) and Rs 407,988 for Gold (Rs 33,999 a month), which saves 11% on Silver and 15% on Gold. Enterprise is priced for your society or group, so talk to us.' },
    { q: 'What does the free trial include?', a: 'You get 15 days to try Plot Ledge with deals, installments and receipts. No payment is needed to start, and you can cancel during the trial without being charged.' },
    { q: 'What happens when the trial ends?', a: 'You choose a paid plan if you want to continue. Paid plans are billed in advance, monthly or yearly, in Pakistani rupees. Book a demo or message us and we will help you pick one.' },
    { q: 'Which currency is billing in?', a: 'Billing is in Pakistani rupees. Visitors from other countries see approximate amounts in their own currency on this page, for reference only.' },
    { q: 'Can I cancel at any time?', a: 'Yes. Cancelling stops future billing. It does not automatically refund the period you have already paid. We review refund requests for charges made in error or for faults on our side. The refund and cancellation policy has the details.' },
    { q: 'What are the limits on each plan?', a: 'Silver: 1 branch, 5 projects, up to 1,000 plots and 250 active deals, 3 staff and 10 salespersons. Gold: 3 branches, 25 projects, up to 10,000 plots and 2,500 active deals, 8 staff and 40 salespersons. Enterprise has no limits on these.' },
    { q: 'Can I export my data?', a: 'Yes. You can export your data to Excel or CSV on every plan. Excel import and data backup are on the Gold plan and above.' },
    { q: 'Which plan suits a housing society?', a: 'Enterprise is built for societies and multi-branch developers: unlimited branches, projects, plots and deals, a general ledger and reports across branches. Message us on WhatsApp or book a demo and we will price it for your projects.' },
  ],
  exploreTitle: 'See how Plot Ledge fits your work',
  exploreFeatures: 'All features',
  cta: { title: 'Not sure which plan fits?', text: 'Book a free demo or message us on WhatsApp and we will help you choose.', demo: 'Book a free demo', whatsapp: 'Chat on WhatsApp' },
}

export default pricingPage
