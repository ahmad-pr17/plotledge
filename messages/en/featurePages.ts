// English text for the feature pages (/features and /features/<slug>). See docs/i18n.md.
// Facts come from the CRM's own docs (docs/PROJECT-UPDATE.md and docs/plans in the CRM repo). Keep claims to what the product does today.
// Not yet translated: the other languages re-export this file, and the feature pages are only served in English for now.
type Page = {
  headline: string
  summary: string
  points: { title: string; text: string }[]
  steps: { title: string; text: string }[]
  /** An honest limit or detail worth knowing. Optional. */
  note?: string
}

const pages = {
  'projects-blocks-plots': {
    headline: 'Every project, block and plot in one inventory.',
    summary: 'Set up projects, blocks and plots with their sizes, categories and prices. Apartments get floors and units too.',
    points: [
      { title: 'Projects, blocks and plots', text: 'Group plots by project and block. A plot number is unique inside its project and block, so there are no double entries.' },
      { title: 'Plot categories', text: 'Mark plots as standard, corner, park-facing or commercial, each with its own price.' },
      { title: 'Apartments with floors', text: 'Add floors and units with a price per floor. A deal can take one floor, several, or all of them.' },
    ],
    steps: [
      { title: 'Create the project', text: 'Add the project and split it into blocks.' },
      { title: 'Add the plots', text: 'Enter numbers, sizes, categories and prices, or import them from a sheet.' },
      { title: 'Let deals update the status', text: 'Plots turn booked or sold as deals are saved, so your counts stay right.' },
    ],
  },
  'plan-map': {
    headline: 'See what is free, booked or sold at a glance.',
    summary: 'A live, interactive plan map of each project, coloured by status, so nobody has to ask which plots are left.',
    points: [
      { title: 'Live status colours', text: 'Available, booked and sold plots are coloured differently and update as deals change.' },
      { title: 'Numbers in the order people read them', text: 'Plot numbers sort naturally: plot 2 comes before plot 10.' },
      { title: 'Inventory requests', text: 'Team members can request a plot inside the system instead of reserving it in a chat.' },
    ],
    steps: [
      { title: 'Open a project', text: 'Pick the project or block you want to look at.' },
      { title: 'Read the colours', text: 'Free, booked and sold plots show on one map.' },
      { title: 'Check before you promise', text: 'Look at the map before telling a buyer a plot is available.' },
    ],
  },
  'bulk-import': {
    headline: 'Move your customers and plots in from Excel or CSV.',
    summary: 'Bring your existing sheets into Plot Ledge instead of typing them again.',
    points: [
      { title: 'Customers and plots', text: 'Import both from Excel or CSV files, using the templates provided.' },
      { title: 'Preview before anything is saved', text: 'See what will be imported first. The import is all-or-nothing, unless you choose to skip invalid rows.' },
      { title: 'Duplicates are caught', text: 'Duplicate detection stops the same customer or plot from being added twice.' },
    ],
    steps: [
      { title: 'Download the template', text: 'Fill in your customers or plots in the same columns.' },
      { title: 'Upload and preview', text: 'Check the preview and fix any rows that are flagged.' },
      { title: 'Confirm the import', text: 'Everything lands in one step, and the import is recorded in the audit log.' },
    ],
    note: 'Payments are not imported. They have to be entered so they post to the ledger with their commission. Available on the Gold plan and above.',
  },
  'deals-customers': {
    headline: 'Buyer, plot, price and profit in one record.',
    summary: 'Every sale is a deal that links the customer, the salesperson and the plot or plots, with the price and the profit.',
    points: [
      { title: 'Customers with their details', text: 'Keep CNIC, phone, address, status and source for each customer.' },
      { title: 'One record per deal', text: 'A deal ties together the buyer, the salesperson, the plot or plots, the sale price and the deal status.' },
      { title: 'Commission and fees', text: 'Enter the dealer commission as one total per deal. Fees such as planning permission or survey are tracked apart from the plot price.' },
    ],
    steps: [
      { title: 'Add the customer', text: 'Create the customer once and reuse them for every deal.' },
      { title: 'Create the deal', text: 'Choose the plot or plots, the salesperson, the price and the payment plan.' },
      { title: 'Share the deal profile', text: 'Print or send a PDF profile of the deal.' },
    ],
  },
  'payment-plan-templates': {
    headline: 'Save a payment plan once. Use it on any deal.',
    summary: 'Build the plans you offer as templates, then apply one to a deal in a click instead of typing every installment.',
    points: [
      { title: 'Templates for your usual plans', text: 'Save a plan once and apply it to any deal.' },
      { title: 'Mixed payment plans', text: 'Combine a down payment, installments and other payments in one plan.' },
      { title: 'A live summary', text: 'See the totals and the schedule as you build the plan, before you save it.' },
    ],
    steps: [
      { title: 'Build the plan', text: 'Set the down payment, the number of installments and their amounts.' },
      { title: 'Save it as a template', text: 'Give it a name your team will recognise.' },
      { title: 'Apply it to a deal', text: 'Pick the template when you create the deal and adjust it if needed.' },
    ],
  },
  'deal-changes': {
    headline: 'Cancel, transfer or adjust a deal, with a record of it.',
    summary: 'Real deals change. Plot Ledge handles cancellations, refunds and transfers properly, and keeps the history.',
    points: [
      { title: 'Cancellations and refunds', text: 'Cancel a deal with a required reason and a deduction decided case by case, and issue a numbered refund voucher.' },
      { title: 'Transfers', text: 'Transfer a file to a new customer. The same deal is re-assigned, so its payments and balance stay on it.' },
      { title: 'A history on every deal', text: 'Each cancel, refund, transfer and reinstatement is written to the deal’s history and the audit log.' },
    ],
    steps: [
      { title: 'Open the deal', text: 'Choose cancel, refund, transfer or reinstate.' },
      { title: 'Enter the details', text: 'Give the reason and any deduction. A transfer names the new holder.' },
      { title: 'Print the paperwork', text: 'Refund vouchers and a new allotment letter are numbered automatically.' },
    ],
    note: 'A transfer voids the previous holder’s allotment letter, so the new holder gets a new one. Available on the Gold plan and above.',
  },
  'salesperson-wallet': {
    headline: 'Commission and team performance, without a notebook.',
    summary: 'Each salesperson has a wallet with their earnings, and you can see how the whole team is doing.',
    points: [
      { title: 'A wallet per salesperson', text: 'Commission is paid out of the first payments on a deal and shows in the salesperson’s wallet.' },
      { title: 'Their own deals only', text: 'A salesperson sees only their own deals and wallet, not the whole company.' },
      { title: 'Team performance', text: 'Compare salespeople, and see the transaction history across all deals.' },
    ],
    steps: [
      { title: 'Assign the deal', text: 'Pick the salesperson when you create it.' },
      { title: 'Enter the commission', text: 'Type one total commission for the deal. There is no fixed percentage.' },
      { title: 'Track the wallet', text: 'Watch earnings build up as payments come in.' },
    ],
    note: 'Available on the Gold plan and above.',
  },
  'installment-plans': {
    headline: 'Payments fill the plan in order, with no gaps.',
    summary: 'Installment plans that keep themselves tidy: every payment lands where it should and the schedule stays correct.',
    points: [
      { title: 'Filled in order', text: 'Payments fill the plan from the first unpaid installment, with no gaps.' },
      { title: 'Extra carries forward', text: 'If a buyer pays more than an installment, the excess goes to the next unpaid ones.' },
      { title: 'Down payments kept apart', text: 'The down payment is tracked separately from the installments.' },
    ],
    steps: [
      { title: 'Choose or build the plan', text: 'Use a saved template or set the plan on the deal.' },
      { title: 'Record each payment', text: 'Enter the payment as it arrives. The plan updates itself.' },
      { title: 'See what is due', text: 'Paid, pending and overdue installments are marked clearly.' },
    ],
  },
  'receipts-slips': {
    headline: 'A receipt for every payment, with the slip attached.',
    summary: 'Each payment gets a unique receipt, and the bank slip or cheque image stays with it.',
    points: [
      { title: 'Numbered receipts', text: 'Receipt numbers run in order with no gaps, and a receipt can show the amount in words and the running balance.' },
      { title: 'Slips and cheques attached', text: 'Attach the bank slip or cheque image to the payment it belongs to, with voucher and instrument details.' },
      { title: 'Splits across plots', text: 'Split one payment across several plots when a buyer holds more than one.' },
    ],
    steps: [
      { title: 'Record the payment', text: 'Enter the amount, the plot or plots and the instrument details.' },
      { title: 'Attach the slip', text: 'Upload the slip or cheque image.' },
      { title: 'Give the receipt', text: 'Print or share a numbered receipt PDF.' },
    ],
    note: 'A payment is never silently deleted. Voiding one reverses it exactly and leaves a record.',
  },
  'client-ledger': {
    headline: 'The whole story of a client, in one searchable ledger.',
    summary: 'Every payment a client has made, newest first, ready to print when they ask “what have I paid?”.',
    points: [
      { title: 'Search and find', text: 'Search the ledger by client and see the newest payments first.' },
      { title: 'Lump-sum receipts', text: 'Take one lump-sum payment from a client and allocate it to their plots.' },
      { title: 'A PDF when they ask', text: 'Print the ledger as a PDF, with payments listed by installment number.' },
    ],
    steps: [
      { title: 'Find the client', text: 'Search by name or file.' },
      { title: 'Read the ledger', text: 'See each payment, its receipt and what remains.' },
      { title: 'Print or share it', text: 'Hand over a clean PDF instead of scrolling through chats.' },
    ],
    note: 'Edits and deletions are written to the audit log, so the ledger can be trusted.',
  },
  'overdue-reminders': {
    headline: 'Chase overdue installments without searching for numbers.',
    summary: 'An overdue report shows who is late, with a reminder ready to send.',
    points: [
      { title: 'One overdue list', text: 'See every overdue installment in one report.' },
      { title: 'WhatsApp reminder ready to go', text: 'Open WhatsApp with the reminder message already written.' },
      { title: 'Reminder email', text: 'Send a reminder email from the same screen.' },
    ],
    steps: [
      { title: 'Open the overdue report', text: 'See who is late and by how much.' },
      { title: 'Send the reminder', text: 'Tap to open the WhatsApp message or send the email.' },
      { title: 'Record the payment', text: 'When the buyer pays, the installment clears and drops off the list.' },
    ],
    note: 'Reminders open in WhatsApp for you to send. Plot Ledge does not send WhatsApp messages by itself.',
  },
  'investors-profit-split': {
    headline: 'Each investor’s share, always up to date.',
    summary: 'Record who put money in, split inventory payments across investors, and see everyone’s balance.',
    points: [
      { title: 'Investors on record', text: 'Keep each investor and what they have put in.' },
      { title: 'Payments split across investors', text: 'Divide an inventory payment between investors, so shares are never worked out on a calculator.' },
      { title: 'Balances at any time', text: 'See each investor’s balance whenever a partner asks.' },
    ],
    steps: [
      { title: 'Add the investors', text: 'Record each investor and their contribution.' },
      { title: 'Split the payments', text: 'Divide inventory payments between them.' },
      { title: 'Share the balances', text: 'Show each investor where they stand.' },
    ],
    note: 'Available on the Gold plan and above.',
  },
  'dealer-mutuals': {
    headline: 'Who owes whom between dealers, with proofs.',
    summary: 'When dealers share files and money, mutual accounts get confusing fast. Keep them clear, with vouchers and proofs.',
    points: [
      { title: 'Who owes whom', text: 'Keep the running position between dealers, so no one relies on memory.' },
      { title: 'Vouchers and proofs', text: 'Attach vouchers and proofs to balance projects.' },
      { title: 'Summary PDFs', text: 'Print a dealer share summary and a total summary for each dealer.' },
    ],
    steps: [
      { title: 'Record the exchange', text: 'Enter what moved between dealers.' },
      { title: 'Attach the proof', text: 'Add the voucher or proof to the balance.' },
      { title: 'Print the summary', text: 'Hand over a PDF when it is time to settle.' },
    ],
    note: 'Available on the Gold plan and above.',
  },
  'reports-exports': {
    headline: 'Print or export when a partner, investor or accountant asks.',
    summary: 'Reports and exports that are ready in a click, in PDF and Excel.',
    points: [
      { title: 'PDF and Excel', text: 'Ledger PDFs, voucher PDFs and Excel exports.' },
      { title: 'Export your own data', text: 'Export customers, deals, payments, plots, leads, investors and the ledger to Excel or CSV, on every plan.' },
      { title: 'Backups', text: 'Download a full backup of your data as Excel or JSON on Gold and above.' },
    ],
    steps: [
      { title: 'Choose the report', text: 'Pick the ledger, a voucher or a data export.' },
      { title: 'Download or print', text: 'Get a PDF or a spreadsheet.' },
      { title: 'Send it on', text: 'Share it with the person who asked.' },
    ],
    note: 'Enterprise adds cross-branch consolidated reports.',
  },
  'general-ledger': {
    headline: 'Loans, investments and a proper double-entry ledger.',
    summary: 'For larger businesses that need real books alongside their plot sales.',
    points: [
      { title: 'Double-entry ledger', text: 'A general ledger that records both sides of every entry.' },
      { title: 'Loans and investments', text: 'Track loans taken or given, and investments made.' },
      { title: 'Slip records', text: 'Keep slip records and bring them in from Excel.' },
    ],
    steps: [
      { title: 'Record the entry', text: 'Post the loan, investment or payment.' },
      { title: 'Match the slips', text: 'Import slip records from Excel and link them.' },
      { title: 'Review the books', text: 'See the ledger whenever your accountant needs it.' },
    ],
    note: 'Available on the Enterprise plan.',
  },
  'meta-lead-ads': {
    headline: 'Facebook and Instagram leads arrive on their own.',
    summary: 'Connect your Facebook Page and leads from your ads land in Plot Ledge and are assigned to your team.',
    points: [
      { title: 'Leads arrive automatically', text: 'Leads from Facebook and Instagram lead ads are added and assigned to your team without copying a sheet.' },
      { title: 'See what each campaign delivers', text: 'Leads, contacts, customers, deals and revenue by source and by campaign, for any date range.' },
      { title: 'Cost per lead and per customer', text: 'See ad spend per campaign with cost per lead, cost per customer and return on ad spend.' },
    ],
    steps: [
      { title: 'Connect your Page', text: 'Sign in with Facebook and choose the Page and ad account.' },
      { title: 'Leads flow in', text: 'New leads arrive and are assigned. Past leads from the last 90 days can be imported too.' },
      { title: 'Follow them to a deal', text: 'Contact, convert to a customer and open the deal from the same lead.' },
    ],
    note: 'Ad spend is read-only. Plot Ledge does not change your ads. Available on the Gold plan and above.',
  },
  'whatsapp-capture': {
    headline: 'Messages on your WhatsApp number become leads.',
    summary: 'People who message your connected WhatsApp Business number are added as leads, with their messages kept on the lead.',
    points: [
      { title: 'Messages become leads', text: 'A new sender is added as a lead automatically.' },
      { title: 'The conversation stays attached', text: 'Their messages are kept on the lead, under its history.' },
      { title: 'Messenger and Instagram too', text: 'Direct messages sent to your connected Page become leads as well.' },
    ],
    steps: [
      { title: 'Connect your number', text: 'Link your WhatsApp Business number.' },
      { title: 'People message you', text: 'Each new sender appears as a lead.' },
      { title: 'Assign and follow up', text: 'Hand the lead to a salesperson and set the next follow-up.' },
    ],
    note: 'Plot Ledge captures incoming messages. It does not send replies, templates or receipts yet. Available on the Gold plan and above.',
  },
  'follow-up-reminders': {
    headline: 'Never lose a lead to a forgotten call.',
    summary: 'Every lead can carry a follow-up date, and the system counts what is due.',
    points: [
      { title: 'Follow-up dates', text: 'Set the next follow-up on a lead and keep a history of every status change.' },
      { title: 'A count that finds you', text: 'A red count of follow-ups due today and overdue sits on the Leads menu. A salesperson sees their own.' },
      { title: 'From lead to customer', text: 'Convert a lead to a customer in one step. Duplicates are found by phone number and can be merged.' },
    ],
    steps: [
      { title: 'Log the call', text: 'Record what happened and set the next follow-up date.' },
      { title: 'Watch the count', text: 'The Leads menu shows what is due.' },
      { title: 'Convert', text: 'When the lead is ready, turn it into a customer and open the deal.' },
    ],
    note: 'Every lead also has a WhatsApp click-to-chat link. Reminders show in the app. Email or push alerts to the assignee are not built yet. Available on the Gold plan and above.',
  },
  'agreements-letters': {
    headline: 'Sale agreements and letters, ready to print.',
    summary: 'The documents a plot sale needs, laid out like real business forms.',
    points: [
      { title: 'Sale agreement', text: 'An offer letter and conditions of sale for each deal.' },
      { title: 'Statements and notices', text: 'Statement, reminder, default and clearance letters.' },
      { title: 'Allotment letters', text: 'Numbered allotment letters with wording you can edit, and a footer note for receipts.' },
    ],
    steps: [
      { title: 'Choose the document', text: 'Pick the agreement or letter for the deal.' },
      { title: 'Check the details', text: 'Your bank details and wording come from your settings.' },
      { title: 'Print or send', text: 'Get a clean PDF with ruled forms and tables.' },
    ],
    note: 'Documents carry a no-cash rule and your bank details.',
  },
  'customer-portal': {
    headline: 'Let buyers check their own deals and payments.',
    summary: 'A portal where your customers see where they stand, so they stop calling to ask.',
    points: [
      { title: 'Simple sign-in', text: 'Customers sign in with their ID number. Dashes, spaces and capital letters are ignored.' },
      { title: 'Their own deals', text: 'They see only their own deals.' },
      { title: 'Payments and ledger', text: 'They see their payments and their ledger.' },
    ],
    steps: [
      { title: 'Share the portal link', text: 'Give customers your address.' },
      { title: 'They sign in', text: 'They use their ID number.' },
      { title: 'They see the latest', text: 'Every payment you record shows up for them.' },
    ],
  },
  'roles-branches': {
    headline: 'The right access for owner, accountant and agent.',
    summary: 'Give each person the access their job needs, branch by branch.',
    points: [
      { title: 'Roles that fit a dealership', text: 'Admin, accountant and salesperson, with a portal role for customers. Salespersons see only their own deals.' },
      { title: 'Permissions per person', text: 'A set of 32 permissions with defaults for each role, which you can grant or take away for one person.' },
      { title: 'Branches', text: 'Run more than one branch, with assignment and access that follow the branch.' },
    ],
    steps: [
      { title: 'Add your team', text: 'Invite staff and salespeople.' },
      { title: 'Set what they can do', text: 'Use the role defaults, then adjust for individuals.' },
      { title: 'Split by branch', text: 'Add branches if you have more than one office.' },
    ],
    note: 'Only an admin can create or change an admin. Branch limits depend on your plan.',
  },
  'white-label-domain': {
    headline: 'Your name, your colours, your domain.',
    summary: 'Present Plot Ledge to your clients as your own system.',
    points: [
      { title: 'Your branding', text: 'Your company name, colours and logo.' },
      { title: 'Your domain', text: 'Use a custom domain with HTTPS and a branded sign-in page.' },
      { title: 'Your currency', text: 'Set your own currency symbol, and each person sees dates in their own time zone.' },
    ],
    steps: [
      { title: 'Send your branding', text: 'We apply your name, colours and logo.' },
      { title: 'Point your domain', text: 'We help you connect your domain.' },
      { title: 'Share your address', text: 'Staff and customers sign in on your own address.' },
    ],
    note: 'Branding is set up by the Plot Ledge team. A custom domain is an add-on at Rs 5,000 per month.',
  },
  'phone-app': {
    headline: 'Install it on your phone from a link.',
    summary: 'Plot Ledge installs on a phone like an app, with no app store.',
    points: [
      { title: 'Installs from a link', text: 'Open the install page, scan the QR code and tap Install. On iPhone, add it to the Home Screen from Safari.' },
      { title: 'Opens quickly', text: 'The app shell is stored on the phone, so it opens fast even on a weak signal.' },
      { title: 'Updates itself', text: 'A notice appears when a new version is ready.' },
    ],
    steps: [
      { title: 'Scan the code', text: 'Scan the QR code with your phone camera.' },
      { title: 'Tap Install', text: 'Add it to your Home Screen.' },
      { title: 'Sign in', text: 'Use the same account as on your computer.' },
    ],
    note: 'Without a connection only the app itself opens. Your data needs a connection.',
  },
  'audit-log': {
    headline: 'Sensitive actions are recorded: who, what and when.',
    summary: 'When something important changes, you can see who did it and when.',
    points: [
      { title: 'Deal and payment changes', text: 'Deal cancellations, refunds, transfers and deletions, voided payments and issued allotment letters.' },
      { title: 'Access and settings', text: 'Role and permission changes, settings and branch changes.' },
      { title: 'Data in and out', text: 'Exports, imports and backups.' },
    ],
    steps: [
      { title: 'Work as usual', text: 'Nothing extra to do. Sensitive actions are logged automatically.' },
      { title: 'Open the audit log', text: 'An admin can read it at any time.' },
      { title: 'Find who did what', text: 'Each entry shows the person, the action and the time.' },
    ],
  },
} satisfies Record<string, Page>

const featurePages = {
  eyebrow: 'Features',
  indexTitle: 'Every feature of Plot Ledge',
  indexLead: 'Everything a plot business runs on, from the first inventory entry to the last receipt. Pick a feature to see what it does.',
  indexMetaTitle: 'All features',
  breadcrumbHome: 'Home',
  breadcrumbFeatures: 'Features',
  breadcrumbLabel: 'Breadcrumb',
  tiers: { gold: 'Gold plan and up', enterprise: 'Enterprise plan' } as Record<string, string>,
  sectionPoints: 'What you can do',
  sectionSteps: 'How it works',
  sectionNote: 'Good to know',
  sectionInApp: 'In the app',
  sectionMore: 'More in {group}',
  sectionAll: 'Explore other features',
  allFeatures: 'All features',
  cta: { title: 'See it with your own plots.', text: 'Book a free demo and we will set up a project, a deal and an installment plan with you.', demo: 'Book a free demo', whatsapp: 'Chat on WhatsApp' },
  pages,
}
export default featurePages
