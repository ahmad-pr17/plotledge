import type { Messages } from '@/i18n/messages'

const whyTabs: Messages['whyTabs'] = {
  tabsLabel: 'خصوصیت منتخب کریں',
  tabs: { ledger: 'کلائنٹ لیجر', leads: 'لیڈز بورڈ', plots: 'پلاٹ میپ', investors: 'سرمایہ کار', reports: 'رپورٹس' },
  sample: 'نمونہ ڈیٹا',
  leads: {
    beforeHeading: 'پانچ ان باکسز میں لیڈز',
    chips: ['Facebook فارم کی ای میلز', 'WhatsApp چیٹس', 'نوٹ بک، صفحہ 12'],
    quote: '“اسے واپس کال کس نے کی؟” کسی کو پتا نہیں۔',
    afterHeading: 'ایک لیڈز بورڈ',
    columns: ['نئی', 'رابطہ ہوا', 'وزٹ بک', 'کسٹمر بنے'],
    cards: [
      { col: 0, name: 'Bilal Ahmed', source: 'Facebook اشتہار', kind: 'facebook', owner: 'Sara' },
      { col: 0, name: 'Tariq Hussain', source: 'Instagram اشتہار', kind: 'instagram', owner: 'Sara' },
      { col: 1, name: 'Hira Malik', source: 'WhatsApp', kind: 'whatsapp', owner: 'Usman' },
      { col: 1, name: 'Sana Iqbal', source: 'Facebook اشتہار', kind: 'facebook', owner: 'Usman', lifted: true },
      { col: 2, name: 'Imran Shah', source: 'WhatsApp', kind: 'whatsapp', owner: 'Sara' },
      { col: 3, name: 'Ayesha Khan', source: 'Facebook اشتہار', kind: 'facebook', owner: 'Usman' },
    ],
    note: 'ہر لیڈ کا ایک مالک، ایک ذریعہ اور اگلا فالو اپ ہوتا ہے۔',
  },
  plots: {
    beforeHeading: 'پلاٹ کی حالت شیٹ میں اور دیوار پر',
    chips: ['plots_v3.xlsx', 'wall map photo.jpg'],
    quote: '“کیا پلاٹ 112 ابھی خالی ہے؟” “Usman سے پوچھ لیں۔”',
    afterHeading: 'لائیو پلاٹ میپ',
    block: 'بلاک A · 40 پلاٹ',
    legend: { sold: 'فروخت', booked: 'بک', open: 'دستیاب' },
    note: 'خالی، بک اور فروخت، سودا محفوظ ہوتے ہی اپ ڈیٹ۔',
  },
  investors: {
    beforeHeading: 'کیلکولیٹر پر منافع کی تقسیم',
    chips: ['calculator tape.jpg', 'پارٹنرز کا گروپ چیٹ'],
    quote: '“کس نے کتنا لگایا تھا؟” “ذرا ڈائری دیکھ لوں۔”',
    afterHeading: 'سرمایہ کار اور منافع کی تقسیم',
    profit: 'تقسیم کا منافع',
    profitValue: 'Rs 12,00,000',
    names: ['سرمایہ کار A', 'سرمایہ کار B', 'سرمایہ کار C', 'سرمایہ کار D'],
    note: 'ہر سرمایہ کار کا حصہ اور ادائیگی، ہمیشہ تازہ۔',
  },
  reports: {
    beforeHeading: 'ہر مہینے ہاتھ سے بنتی رپورٹس',
    chips: ['month_end_v9.xlsx', 'pivot copy (2).xlsx'],
    quote: 'اکاؤنٹنٹ مانگتا ہے۔ آپ کا ویک اینڈ گیا۔',
    afterHeading: 'ایک کلک میں رپورٹس',
    title: 'مہینے کے لحاظ سے وصولیاں',
    exports: ['PDF', 'Excel', 'پرنٹ'],
    note: 'پارٹنر، سرمایہ کار یا اکاؤنٹنٹ پوچھے تو پرنٹ یا ایکسپورٹ کریں۔',
  },
}
export default whyTabs
