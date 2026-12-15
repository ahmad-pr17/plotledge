// English text for the tabbed "Why Plot Ledge" section (everything except the client ledger tab, which uses messages.problem). See docs/i18n.md.
// Not yet translated: the other languages re-export this file until their text is written.
const whyTabs = {
  tabsLabel: 'Choose a feature',
  tabs: { ledger: 'Client ledger', leads: 'Leads board', plots: 'Plot map', investors: 'Investors', reports: 'Reports' },
  sample: 'Sample data',
  leads: {
    beforeHeading: 'Leads in five inboxes',
    chips: ['Facebook form emails', 'WhatsApp chats', 'Notebook, page 12'],
    quote: '“Who called him back?” Nobody knows.',
    afterHeading: 'One leads board',
    columns: ['New', 'Contacted', 'Visit booked', 'Converted'],
    cards: [
      { col: 0, name: 'Bilal Ahmed', source: 'Facebook ad', kind: 'facebook', owner: 'Sara' },
      { col: 0, name: 'Tariq Hussain', source: 'Instagram ad', kind: 'instagram', owner: 'Sara' },
      { col: 1, name: 'Hira Malik', source: 'WhatsApp', kind: 'whatsapp', owner: 'Usman' },
      { col: 1, name: 'Sana Iqbal', source: 'Facebook ad', kind: 'facebook', owner: 'Usman', lifted: true },
      { col: 2, name: 'Imran Shah', source: 'WhatsApp', kind: 'whatsapp', owner: 'Sara' },
      { col: 3, name: 'Ayesha Khan', source: 'Facebook ad', kind: 'facebook', owner: 'Usman' },
    ],
    note: 'Every lead has an owner, a source and a next follow-up.',
  },
  plots: {
    beforeHeading: 'Plot status in a sheet and on the wall',
    chips: ['plots_v3.xlsx', 'wall map photo.jpg'],
    quote: '“Is plot 112 still free?” “Ask Usman.”',
    afterHeading: 'Live plot map',
    block: 'Block A · 40 plots',
    legend: { sold: 'Sold', booked: 'Booked', open: 'Open' },
    note: 'Free, booked and sold, updated the moment a deal is saved.',
  },
  investors: {
    beforeHeading: 'Profit split on a calculator',
    chips: ['calculator tape.jpg', 'Partners group chat'],
    quote: '“Who put in how much?” “Let me check my diary.”',
    afterHeading: 'Investors and profit split',
    profit: 'Profit to share',
    profitValue: 'Rs 12,00,000',
    names: ['Investor A', 'Investor B', 'Investor C', 'Investor D'],
    note: 'Each investor’s share and payout, always current.',
  },
  reports: {
    beforeHeading: 'Reports built by hand every month',
    chips: ['month_end_v9.xlsx', 'pivot copy (2).xlsx'],
    quote: 'The accountant asks. You lose the weekend.',
    afterHeading: 'Reports in one click',
    title: 'Collections by month',
    exports: ['PDF', 'Excel', 'Print'],
    note: 'Print or export when a partner, investor or accountant asks.',
  },
}
export default whyTabs
