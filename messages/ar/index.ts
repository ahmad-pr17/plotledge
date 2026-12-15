// Arabic (Modern Standard Arabic). English is the source of truth; every namespace is type-checked against it.
import type { Messages } from '@/i18n/messages'
import common from './common'
import hero from './hero'
import trust from './trust'
import problem from './problem'
import features from './features'
import how from './how'
import finalCta from './finalCta'
import showcase from './showcase'
import roles from './roles'
import calculator from './calculator'
import testimonials from './testimonials'
import security from './security'
import pricing from './pricing'
import faq from './faq'
import contact from './contact'
import chat from './chat'
import guides from './guides'
import legal from './legal'
import policies from './policies'
import meta from './meta'
// Not translated yet: English text until these two are written.
import heroSlides from '../en/heroSlides'
import megaMenu from '../en/megaMenu'
import whyTabs from '../en/whyTabs'

const ar: Messages = { common, hero, trust, problem, features, how, finalCta, showcase, roles, calculator, testimonials, security, pricing, faq, contact, chat, guides, legal, policies, meta, heroSlides, megaMenu, whyTabs }
export default ar
