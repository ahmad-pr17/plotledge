// Text shared across the site: navigation, footer, buttons, accessibility labels, cookie banner. See docs/i18n.md.
const common = {
  language: 'Language',
  /** Label of the animated loader (route changes, the chat window opening). */
  loading: 'Loading',
  /** Pre-filled WhatsApp message. Use: whatsappLink(m.common.whatsappMessage). */
  whatsappMessage: 'Hi Plot Ledge, I would like a demo for my plot business.',
  close: 'Close',
  skipToContent: 'Skip to content',
  logoLabel: 'Plot Ledge home',
  cookieSettings: 'Cookie settings',
  nav: {
    ariaMain: 'Main',
    ariaMobile: 'Mobile',
    features: 'Features',
    how: 'How it works',
    pricing: 'Pricing',
    faq: 'FAQ',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  header: {
    login: 'Already a user?',
    signup: 'Start free trial',
    demo: 'Book a demo',
    demoFree: 'Book a free demo',
  },
  floating: {
    demo: 'Book a free demo',
    whatsapp: 'Chat on WhatsApp',
  },
  status: {
    paid: 'Paid',
    pending: 'Pending',
    overdue: 'Overdue',
  },
  footer: {
    tagline: 'Plot management software for property dealers and housing societies in Pakistan.',
    whatsapp: 'Chat on WhatsApp',
    city: 'Lahore, Pakistan',
    copyright: '© {year} Plot Ledge. All rights reserved.',
    privacyShort: 'Privacy',
    termsShort: 'Terms',
    product: { heading: 'Product', features: 'Features', how: 'How it works', pricing: 'Pricing', faq: 'FAQ' },
    company: { heading: 'Company', contact: 'Contact', guides: 'Guides' },
    start: { heading: 'Get started', demo: 'Book a free demo', login: 'Log in to the CRM' },
    legal: { heading: 'Legal', privacy: 'Privacy policy', cookies: 'Cookie policy', refund: 'Refund policy', terms: 'Terms of service', security: 'Security', all: 'All legal documents' },
  },
  cookieBanner: {
    title: 'Cookies and analytics',
    body: 'We would like to use Google Analytics cookies to count visits and see which pages help. Nothing loads until you choose, and the site works the same either way. <link>Read the cookie policy</link>.',
    accept: 'Accept analytics',
    reject: 'Reject analytics',
  },
}
export default common
