// English text for the Features menu in the header. See docs/i18n.md. Icons live in data/mega-menu.ts, in the same order.
// Not yet translated: the other languages re-export this file until their text is written.
const megaMenu = {
  ariaLabel: 'All features',
  goldTag: 'Gold',
  browseAll: 'Browse every feature',
  groups: [
    { title: 'Inventory', items: [
      { title: 'Projects, blocks and plots', desc: 'Floors, units and plot categories' },
      { title: 'Live plan map', desc: 'See what is free, booked or sold' },
      { title: 'Bulk import', desc: 'Plots and customers from Excel or CSV' },
    ] },
    { title: 'Sales', items: [
      { title: 'Deals and customers', desc: 'Buyer, plot, price and profit in one record' },
      { title: 'Payment plan templates', desc: 'Save a plan once, use it on any deal' },
      { title: 'Cancel, transfer, adjust', desc: 'Deal changes with an audit trail' },
      { title: 'Salesperson wallet', desc: 'Commission and team performance' },
    ] },
    { title: 'Collections', items: [
      { title: 'Installment plans', desc: 'Payments fill the plan in order' },
      { title: 'Receipts and slips', desc: 'Unique receipt IDs, slips attached' },
      { title: 'Client ledger', desc: 'Searchable, newest first, PDF ready' },
      { title: 'Overdue reminders', desc: 'WhatsApp and email follow-ups' },
    ] },
    { title: 'Finance', items: [
      { title: 'Investors and profit split', desc: 'Each investor’s share, always current' },
      { title: 'Dealer mutuals', desc: 'Who owes whom, with proofs' },
      { title: 'Reports and exports', desc: 'PDF, Excel and print' },
      { title: 'General ledger', desc: 'Loans and double entry' },
    ] },
    { title: 'Leads', gold: true, items: [
      { title: 'Facebook and Instagram ads', desc: 'Leads arrive and get assigned' },
      { title: 'WhatsApp capture', desc: 'Messages become leads' },
      { title: 'Follow-up reminders', desc: 'Due and overdue, counted for you' },
    ] },
    { title: 'Documents and portal', items: [
      { title: 'Agreements and letters', desc: 'Sale, reminder and clearance letters' },
      { title: 'Customer portal', desc: 'Buyers see their deals and payments' },
    ] },
    { title: 'Platform', items: [
      { title: 'Roles and branches', desc: 'Owner, accountant, agent, per branch' },
      { title: 'White-label and domain', desc: 'Your name, colors and domain' },
      { title: 'Phone app', desc: 'Installs from a link, works offline' },
      { title: 'Audit log', desc: 'Sensitive actions are recorded' },
    ] },
  ],
  promo: { title: 'See your own plots in Plot Ledge.', text: 'A 20-minute demo with your plans and installments.', cta: 'Book a free demo' },
}
export default megaMenu
