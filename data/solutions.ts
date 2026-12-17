import type { FeatureSlug } from '@/data/feature-pages'

/**
 * Landing pages for what plot dealers and developers search for. English only for now.
 * Each page answers one need, links to the feature pages that deliver it, and carries a short FAQ.
 * Claims follow docs/PROJECT-UPDATE.md in the CRM repo: nothing here is a statistic or a customer quote.
 */
export type Solution = {
  slug: string
  /** <title>, kept under about 60 characters. */
  title: string
  /** Meta description, under about 155 characters. */
  description: string
  h1: string
  lead: string
  /** A drawn product screen, chosen from the feature pages. */
  visual: FeatureSlug
  sections: { heading: string; body: string; features: FeatureSlug[] }[]
  faqs: { q: string; a: string }[]
  related: string[]
}

export const SOLUTIONS: Solution[] = [
  {
    slug: 'plot-management-software',
    title: 'Plot Management Software for Pakistan',
    description: 'Plot management software for Pakistani dealers: projects, plots, deals, installments and receipts in one system. 15-day free trial. Plans from Rs 10,000 a month.',
    h1: 'Plot management software for property dealers in Pakistan',
    lead: 'Plot Ledge keeps every project, plot, buyer and payment in one place, so you stop piecing the truth together from Excel sheets, notebooks and WhatsApp chats.',
    visual: 'projects-blocks-plots',
    sections: [
      {
        heading: 'Know what is free, booked and sold',
        body: 'Set up projects, blocks and plots with sizes, categories and prices. A live plan map shows each plot’s status, and the counts update as deals are saved. A plot number is unique inside its project and block, so the same plot is never sold twice by mistake.',
        features: ['projects-blocks-plots', 'plan-map', 'bulk-import'],
      },
      {
        heading: 'One record for every sale',
        body: 'A deal links the buyer, the salesperson and the plot with the price, the commission and the profit. Save your usual payment plans as templates and apply them in a click.',
        features: ['deals-customers', 'payment-plan-templates', 'salesperson-wallet'],
      },
      {
        heading: 'Every payment on the record',
        body: 'Each payment gets a numbered receipt with the bank slip attached, and the client ledger shows what a buyer has paid at any moment.',
        features: ['receipts-slips', 'client-ledger', 'installment-plans'],
      },
    ],
    faqs: [
      { q: 'What is plot management software?', a: 'It is a system that records your inventory (projects, blocks and plots), your sales and your collections in one place. Plot Ledge adds installment plans, receipts, a client ledger and reports built for how plot businesses work in Pakistan.' },
      { q: 'How much does Plot Ledge cost?', a: 'Plans start at Rs 10,000 per month for Silver. Gold is Rs 40,000 per month, and Enterprise is a custom quote. Every plan starts with a 15-day free trial.' },
      { q: 'Can I move my existing Excel data in?', a: 'Yes. Customers and plots can be imported from Excel or CSV with a preview before anything is saved. Payments are entered in the system so they post to the ledger correctly. Bulk import is on the Gold plan and above.' },
      { q: 'Does it work on a phone?', a: 'Yes. Plot Ledge installs on a phone from a link, like an app, with no app store.' },
    ],
    related: ['installment-management-software', 'housing-society-management-software'],
  },
  {
    slug: 'housing-society-management-software',
    title: 'Housing Society Management Software',
    description: 'Manage housing projects, blocks, plots, allotments, installments and investors in one system built for Pakistani developers. Start a 15-day free trial.',
    h1: 'Housing society management software for developers',
    lead: 'Run a housing project from the first plot entry to the last installment: inventory, allotment letters, collections and investor shares, with a record of who did what.',
    visual: 'plan-map',
    sections: [
      {
        heading: 'Inventory that matches the ground',
        body: 'Projects, blocks and plots, with corner, park-facing and commercial categories and a price for each. Apartments get floors and units, and a deal can take one floor, several, or all of them.',
        features: ['projects-blocks-plots', 'plan-map'],
      },
      {
        heading: 'Allotment letters and agreements',
        body: 'Numbered allotment letters with wording you can edit, sale agreements, and statement and clearance letters, laid out like real business forms.',
        features: ['agreements-letters', 'deal-changes'],
      },
      {
        heading: 'Collections and investor shares',
        body: 'Installment plans fill in order, receipts are numbered, and inventory payments can be split across investors so everyone’s balance is clear.',
        features: ['installment-plans', 'investors-profit-split', 'reports-exports'],
      },
      {
        heading: 'Teams, branches and control',
        body: 'Give each person the access their job needs, run more than one branch, and keep an audit log of sensitive actions.',
        features: ['roles-branches', 'audit-log'],
      },
    ],
    faqs: [
      { q: 'Can I manage several projects and blocks?', a: 'Yes. You can add as many projects as your plan allows (5 on Silver, 25 on Gold, unlimited on Enterprise), each with blocks and plots.' },
      { q: 'Does it issue allotment letters?', a: 'Yes. Allotment letters are numbered, the wording is editable, and a transfer voids the previous holder’s letter so the new holder gets a new one.' },
      { q: 'Can investors see their share?', a: 'You record investors and split inventory payments between them, and see each investor’s balance. This is on the Gold plan and above.' },
      { q: 'Can customers check their own account?', a: 'Yes. A customer portal lets buyers sign in with their ID number and see their deals, payments and ledger.' },
    ],
    related: ['plot-management-software', 'plot-file-transfer-and-allotment-software'],
  },
  {
    slug: 'installment-management-software',
    title: 'Installment Management Software',
    description: 'Collect plot installments without gaps: payments fill the plan in order, receipts are numbered, and overdue reminders go out on WhatsApp. Try it free for 15 days.',
    h1: 'Installment management software for property sales',
    lead: 'Plot sales live on installments. Plot Ledge keeps the schedule correct, records each payment against it, and shows you who is late.',
    visual: 'installment-plans',
    sections: [
      {
        heading: 'A schedule that stays correct',
        body: 'Payments fill the plan from the first unpaid installment, with no gaps. If a buyer pays more than an installment, the extra carries to the next unpaid ones. The down payment is kept apart from the installments.',
        features: ['installment-plans', 'payment-plan-templates'],
      },
      {
        heading: 'Receipts and slips for every payment',
        body: 'Each payment gets a numbered receipt that can show the amount in words and the running balance. Bank slips and cheque images stay attached to the payment.',
        features: ['receipts-slips', 'client-ledger'],
      },
      {
        heading: 'Chase what is overdue',
        body: 'One report lists every overdue installment, with a WhatsApp reminder already written and a reminder email ready to send.',
        features: ['overdue-reminders'],
      },
    ],
    faqs: [
      { q: 'How does Plot Ledge handle a buyer who pays extra?', a: 'The extra amount is carried to the next unpaid installments in order, so the schedule stays consistent.' },
      { q: 'Does it send reminders by itself?', a: 'Plot Ledge opens WhatsApp with the reminder message already written, and can send a reminder email. You send the WhatsApp message yourself. It does not send WhatsApp messages automatically.' },
      { q: 'Can I print a statement for a buyer?', a: 'Yes. The client ledger prints as a PDF with payments listed by installment number.' },
      { q: 'What if a payment was entered wrongly?', a: 'A payment is never silently deleted. Voiding one reverses it exactly and leaves a record in the audit log.' },
    ],
    related: ['property-dealer-accounting-software', 'plot-management-software'],
  },
  {
    slug: 'real-estate-crm-pakistan',
    title: 'Real Estate CRM for Pakistan',
    description: 'A real estate CRM for Pakistani agencies: Facebook and Instagram leads, WhatsApp enquiries, follow-up reminders and conversion to a deal. Gold plan, 15-day trial.',
    h1: 'A real estate CRM for Pakistani property agencies',
    lead: 'Catch every enquiry, follow up on time, and turn a lead into a customer and a deal in the same system that holds your plots and payments.',
    visual: 'meta-lead-ads',
    sections: [
      {
        heading: 'Leads from your ads arrive on their own',
        body: 'Connect your Facebook Page and leads from your Facebook and Instagram lead ads land in Plot Ledge and are assigned to your team. See leads, customers, deals and revenue by campaign, with ad spend, cost per lead and return on ad spend.',
        features: ['meta-lead-ads'],
      },
      {
        heading: 'Enquiries from WhatsApp, Messenger and Instagram',
        body: 'People who message your connected WhatsApp Business number or Page become leads, with their messages kept on the lead.',
        features: ['whatsapp-capture'],
      },
      {
        heading: 'Follow-ups that do not get forgotten',
        body: 'Set the next follow-up on a lead, and a red count of what is due today and overdue sits on the Leads menu. Convert a lead to a customer in one step, and duplicates are found by phone number.',
        features: ['follow-up-reminders', 'deals-customers'],
      },
    ],
    faqs: [
      { q: 'Which plan includes the leads module?', a: 'Leads, Meta lead ads and WhatsApp capture are on the Gold plan and above.' },
      { q: 'Does it reply to leads automatically?', a: 'Not yet. Plot Ledge captures incoming leads and messages. It does not send replies, templates or receipts.' },
      { q: 'Can I import an existing list of leads?', a: 'Yes. Import a CSV or Excel file, with automatic assignment to your team and duplicate detection by phone number.' },
      { q: 'Does it change my Facebook ads?', a: 'No. Ad spend is read-only. Plot Ledge reads the numbers and does not edit your campaigns.' },
    ],
    related: ['plot-management-software', 'housing-society-management-software'],
  },
  {
    slug: 'property-dealer-accounting-software',
    title: 'Property Dealer Accounting Software',
    description: 'Client ledgers, dealer mutuals, investor balances, commissions and reports for plot businesses. Export to Excel or PDF in a click. Free 15-day trial.',
    h1: 'Accounting software for property dealers and developers',
    lead: 'Know what each buyer owes, what each dealer and investor is owed, and what your business earned, without rebuilding it from notebooks at month end.',
    visual: 'client-ledger',
    sections: [
      {
        heading: 'Client ledgers you can trust',
        body: 'Every payment a client has made, newest first, searchable and ready to print. Edits and deletions are written to the audit log.',
        features: ['client-ledger', 'receipts-slips'],
      },
      {
        heading: 'Dealers, investors and commissions',
        body: 'Keep the running position between dealers with vouchers and proofs, split payments across investors, and enter commission as one total per deal. Each salesperson has a wallet with their earnings.',
        features: ['dealer-mutuals', 'investors-profit-split', 'salesperson-wallet'],
      },
      {
        heading: 'Reports, exports and books',
        body: 'PDF and Excel reports, exports of your own data on every plan, backups on Gold and above, and a double-entry general ledger with loans and investments on Enterprise.',
        features: ['reports-exports', 'general-ledger'],
      },
    ],
    faqs: [
      { q: 'Can I export my data?', a: 'Yes. Customers, deals, payments, plots, leads, investors and the ledger can be exported to Excel or CSV on every plan.' },
      { q: 'Is there a double-entry ledger?', a: 'Yes, on the Enterprise plan, together with loans and investments and slip records.' },
      { q: 'How is dealer commission handled?', a: 'Commission is a single total entered per deal and paid from the first payments. There is no fixed percentage built in.' },
      { q: 'Can my accountant have their own access?', a: 'Yes. Accountants have their own role, and you can grant or take away individual permissions.' },
    ],
    related: ['installment-management-software', 'plot-file-transfer-and-allotment-software'],
  },
  {
    slug: 'plot-file-transfer-and-allotment-software',
    title: 'Plot File Transfer and Allotment Software',
    description: 'Handle plot file transfers, cancellations, refunds and allotment letters with numbered documents and a full history. Built for Pakistani dealers.',
    h1: 'Plot file transfers, cancellations and allotment letters, with a record',
    lead: 'Deals change after they are signed. Plot Ledge handles transfers, cancellations and refunds properly, numbers every document, and keeps the history.',
    visual: 'deal-changes',
    sections: [
      {
        heading: 'Transfer a file to a new holder',
        body: 'A transfer re-assigns the same deal to the new customer, so its payments and balance stay on it. The previous holder’s allotment letter is voided and the new holder gets a new one.',
        features: ['deal-changes', 'agreements-letters'],
      },
      {
        heading: 'Cancel and refund with a reason',
        body: 'Cancel a deal with a required reason and a deduction decided case by case, and issue a numbered refund voucher. A cancelled deal can be reinstated.',
        features: ['deal-changes', 'receipts-slips'],
      },
      {
        heading: 'A history nobody can quietly rewrite',
        body: 'Each cancel, refund, transfer and reinstatement is written to the deal’s history and the audit log with who did it and when.',
        features: ['audit-log', 'roles-branches'],
      },
    ],
    faqs: [
      { q: 'What happens to payments when a file is transferred?', a: 'The deal is re-assigned, so the payments and the balance stay on it.' },
      { q: 'Are allotment letters numbered?', a: 'Yes. Allotment letters, receipts and refund vouchers each have their own numbers with no gaps.' },
      { q: 'Who can cancel or refund a deal?', a: 'Admins and accountants by default, and you can grant or take away the permission for individual people.' },
      { q: 'Which plan includes this?', a: 'Cancel, transfer and adjust are on the Gold plan and above.' },
    ],
    related: ['housing-society-management-software', 'property-dealer-accounting-software'],
  },
]

export function getSolution(slug: string): Solution | undefined {
  return SOLUTIONS.find((s) => s.slug === slug)
}
