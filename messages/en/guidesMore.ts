// Newer guides, English only for now. Their slugs are listed in data/guides.ts with locales: ['en', 'ur'].
import type { GuideArticle } from './guides'

const articles: Record<string, GuideArticle> = {
  'plot-installment-schedule-template': {
    title: 'Plot installment schedule template: columns, formulas and mistakes to avoid',
    description: 'How to build a plot installment schedule in Excel or Google Sheets: the columns to include, the formulas for balance and status, and when a spreadsheet stops being enough.',
    keywords: ['installment schedule template', 'plot installment plan excel', 'plot payment schedule Pakistan'],
    body: [
      { type: 'p', text: 'A plot installment schedule is the list of every payment a buyer has agreed to make: how much, and by which date. If it is wrong, every later question gets harder: how much is still due, who is late, and what to put on a receipt. This guide shows a simple layout you can build in Excel or Google Sheets today, and the point where a spreadsheet stops being enough.' },
      { type: 'h2', text: 'One sheet per deal, one row per installment' },
      { type: 'p', text: 'The most common mistake is one row per buyer with installments spread across columns. It breaks as soon as a payment is partial or a date moves. Use one row per installment instead, so each line can be paid, late or partly paid on its own.' },
      { type: 'h2', text: 'The columns to include' },
      {
        type: 'ul',
        items: [
          '<b>Deal details at the top:</b> buyer name, plot number, project, total price, down payment and the agreed number of installments.',
          '<b>No.:</b> 1, 2, 3 and so on. The down payment can be row 0.',
          '<b>Due date:</b> the date written in the agreement.',
          '<b>Amount due:</b> the installment amount for that row.',
          '<b>Amount received:</b> what has actually been paid against this row.',
          '<b>Date received and slip or reference number:</b> the proof for the payment.',
          '<b>Balance:</b> amount due minus amount received.',
          '<b>Status:</b> Paid, Pending or Overdue.',
        ],
      },
      { type: 'h2', text: 'Formulas that save retyping' },
      { type: 'p', text: 'Let the sheet work out what it can. The balance is a subtraction. Status can follow one rule: if the balance is zero it is Paid, if the due date has passed it is Overdue, otherwise Pending. Add the due dates once, for example by adding one month to the previous date, rather than typing each one. Total received and total outstanding for the deal are simple sums of the two amount columns.' },
      { type: 'callout', text: 'Keep amounts as plain numbers, not text with "Rs" typed in. Format the cells as currency instead, so the sums keep working.' },
      { type: 'h2', text: 'Mistakes that cause arguments later' },
      {
        type: 'ul',
        items: [
          'Overwriting a due date when a buyer asks for more time. Add a note column and keep the original date.',
          'Recording a partial payment against the wrong row, so two installments both look half paid.',
          'Keeping the receipt numbers in a different file from the payments.',
          'Copying the sheet to a phone or a partner, then editing both copies.',
          'Deleting a cancelled deal instead of marking it cancelled, which loses the history of what was paid.',
        ],
      },
      { type: 'h2', text: 'When a spreadsheet stops being enough' },
      { type: 'p', text: 'A template works well for a handful of deals handled by one person. Trouble starts when several people edit, when you have dozens of buyers, or when you need receipts, investor shares and overdue reminders from the same data. At that point you spend more time keeping the sheets in step than running the business. A plot management system keeps one schedule per deal, builds it for you, and gives every payment a receipt.' },
      { type: 'h2', text: 'What to do next' },
      { type: 'p', text: 'Build the layout above for your largest project first and run it for one month. If you find yourself copying data between sheets, that is the sign to move to a dedicated tool. Book a demo and we will set up a few of your own deals so you can compare.' },
    ],
  },
  'plot-ledge-vs-excel-for-property-dealers': {
    title: 'Plot Ledge vs Excel: which is better for a property dealer?',
    description: 'An honest comparison of Excel and a plot management system for installments, receipts, investors and reports, and how to decide which one your business needs.',
    keywords: ['Plot Ledge vs Excel', 'excel vs plot management software', 'property dealer software Pakistan'],
    body: [
      { type: 'p', text: 'Excel is free, familiar and flexible, which is why almost every plot dealer starts with it. A plot management system costs money and takes a few days to learn. So the real question is not which one is better in general, but at what point the cheaper option starts costing you more. This guide compares them on the jobs a dealer actually does.' },
      { type: 'h2', text: 'Where Excel is fine' },
      {
        type: 'ul',
        items: [
          'You have fewer than about twenty active deals and one person keeps the file.',
          'You do not issue formal receipts, or you write them by hand.',
          'There are no outside investors to report to.',
          'Nobody else needs to see the numbers while you are away from your desk.',
        ],
      },
      { type: 'h2', text: 'Where it starts to hurt' },
      { type: 'p', text: 'The trouble is rarely a formula. It is the second copy of the file, the payment that exists only in a WhatsApp message, and the installment nobody noticed was late. These are problems of process, and a spreadsheet has no way to enforce one.' },
      { type: 'h2', text: 'Side by side' },
      {
        type: 'ul',
        items: [
          '<b>Installment schedules:</b> in Excel you build and fix every schedule by hand. A plot management system generates the schedule when you create the deal.',
          '<b>Receipts and slips:</b> Excel keeps numbers, not documents. A system attaches the slip to the payment and issues a numbered receipt.',
          '<b>Overdue follow-up:</b> in Excel you filter and sort each week. A system shows the overdue list, oldest first, without any setup.',
          '<b>Investors:</b> splitting profit in Excel means a new set of formulas for every project. A system keeps each investor share against the project.',
          '<b>Several users:</b> shared spreadsheets overwrite each other. A system gives each person a role and keeps a history of changes.',
          '<b>Cost:</b> Excel is free to start. The cost shows up later as staff time and missed payments.',
        ],
      },
      { type: 'callout', text: 'A quick test: pick any buyer and try to answer three questions in under a minute. What is the balance? When is the next payment? Where is the last slip? If you cannot, the file is already costing you time.' },
      { type: 'h2', text: 'A sensible way to switch' },
      { type: 'ol', items: ['Start with one running project, not your whole history.', 'Enter its deals and the payments received so far.', 'Run it next to your spreadsheet for a month and compare the totals.', 'Move the other projects across once the numbers match.'] },
      { type: 'h2', text: 'The bottom line' },
      { type: 'p', text: 'Keep Excel while the business is small and simple. Move when you have more deals than one person can keep in their head, or when receipts, investors or a team make the file a bottleneck. If you are unsure which side of the line you are on, book a free demo and we will show your own deals in Plot Ledge so you can judge for yourself.' },
    ],
  },
  'how-to-verify-bank-slips-and-payment-proofs': {
    title: 'How to verify bank slips and payment proofs before you record a payment',
    description: 'A practical checklist for property dealers to check deposit slips, transfer screenshots and cheques before marking an installment as paid, and how to avoid duplicate or fake proofs.',
    keywords: ['verify bank slip', 'payment proof property dealer', 'installment payment verification Pakistan'],
    body: [
      { type: 'p', text: 'Most disputes over plot payments come down to one question: did the money really arrive? A photo of a slip or a screenshot of a transfer is easy to send and easy to get wrong, whether by mistake or on purpose. This guide gives a short checklist to run before you mark any installment as paid.' },
      { type: 'h2', text: 'Check the slip itself' },
      {
        type: 'ul',
        items: [
          'The amount matches the installment, or you record it as a partial payment.',
          'The account name and number are your account, not a similar one.',
          'The date is today or recent, and not before the installment was agreed.',
          'The bank stamp or reference number is clear and readable.',
          'The image is not cropped, edited or a screenshot of a screenshot.',
        ],
      },
      { type: 'h2', text: 'Check that the money reached the account' },
      { type: 'p', text: 'A slip proves the buyer went to the bank, not that the funds cleared. For cheques, wait for clearance. For online transfers, match the reference number against your bank statement or app. Only then record the payment as received.' },
      { type: 'h2', text: 'Stop duplicates' },
      { type: 'p', text: 'The same slip can be sent twice, or used against two different installments. Record the slip or reference number against the payment and search for it before saving a new one. If the number already exists, ask why before accepting it.' },
      { type: 'h2', text: 'Record the proof where the payment lives' },
      { type: 'p', text: 'Store a photo of the slip with the payment line, not in a chat history. When a buyer says they paid in March, you should be able to open the line and see the slip, the date and the receipt number together.' },
      { type: 'callout', text: 'Never record a payment as received only because a buyer promised to send the slip later. Mark it pending and update it when the proof arrives.' },
      { type: 'h2', text: 'Issue a receipt only after verification' },
      { type: 'p', text: 'A receipt is your confirmation. Give it once the funds are confirmed, and number it so it can be traced. If a receipt is ever questioned, the matching slip and bank entry should be one click away.' },
      { type: 'h2', text: 'What to do next' },
      { type: 'p', text: 'Add two columns to your current records, slip or reference number and verified on, and make it a rule that nothing is marked paid without both. If you want this built into the workflow, with slips attached to payments and receipts issued automatically, book a demo and we will walk through it with your own examples.' },
    ],
  },
}

export default articles
