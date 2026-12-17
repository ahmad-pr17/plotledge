import type { Messages } from '@/i18n/messages'

const pricingPage: Messages['pricingPage'] = {
  eyebrow: '价格',
  title: 'Plot Ledge 价格',
  lead: '免费试用 Plot Ledge {days} 天，之后套餐每月 {price} 起。按年付费最高可节省 {pct}%。',
  metaTitle: '价格：套餐每月 Rs 8,999 起',
  metaDescription: 'Silver 每月 Rs 8,999，Gold 每月 Rs 39,999，按年付费最高节省 15%，Enterprise 按需报价。免费试用 15 天，无需付款。',
  trust: ['{days} 天免费试用', '无需付款即可开始', '随时可以取消'],
  breadcrumbHome: '首页',
  breadcrumbLabel: '面包屑导航',
  compareTitle: '对比全部功能',
  compareLead: '各套餐包含的内容，一目了然。',
  faqTitle: '价格常见问题',
  billingNote: '以卢比计费。请查看<refund>退款与取消政策</refund>和<terms>使用条款</terms>。',
  faqs: [
    { q: 'Plot Ledge 收费是多少？', a: 'Silver 套餐每月 Rs 8,999，Gold 套餐每月 Rs 39,999。按年付费，Silver 为 Rs 95,988（每月 Rs 7,999），Gold 为 Rs 407,988（每月 Rs 33,999），Silver 可节省 11%，Gold 可节省 15%。Enterprise 套餐根据您的住宅项目或集团报价，请联系我们。' },
    { q: '免费试用包含什么？', a: '您有 15 天时间试用 Plot Ledge 的交易、分期付款和收据功能。无需付款即可开始，试用期间随时取消，不会被收费。' },
    { q: '试用结束后会怎样？', a: '如果您想继续使用，请选择一个付费套餐。付费套餐以巴基斯坦卢比预先收费，可按月或按年。预约演示或给我们发消息，我们会帮您挑选。' },
    { q: '用哪种货币计费？', a: '以巴基斯坦卢比计费。其他国家的访客会在本页看到按其本国货币折算的约数金额，仅供参考。' },
    { q: '可以随时取消吗？', a: '可以。取消后将不再产生后续扣费，但不会自动退还您已支付周期的费用。对于误收的款项或因我们一方的故障造成的收费，我们会审核退款申请。具体请见退款与取消政策。' },
    { q: '各套餐有哪些限额？', a: 'Silver：1 个分支机构，5 个项目，最多 1,000 块地块和 250 笔进行中的交易，3 名员工和 10 名销售员。Gold：3 个分支机构，25 个项目，最多 10,000 块地块和 2,500 笔进行中的交易，8 名员工和 40 名销售员。Enterprise 在这些方面不设限制。' },
    { q: '可以导出我的数据吗？', a: '可以。所有套餐都支持将数据导出为 Excel 或 CSV。Excel 导入和数据备份则从 Gold 套餐起提供。' },
    { q: '住宅项目适合哪个套餐？', a: 'Enterprise 套餐专为住宅项目和多分支机构开发商设计：分支机构、项目、地块和交易数量不限，并提供总账和跨分支机构报表。请通过 WhatsApp 联系我们或预约演示，我们会根据您的项目报价。' },
  ],
  exploreTitle: '看看 Plot Ledge 如何适配您的业务',
  exploreFeatures: '全部功能',
  cta: { title: '不确定哪个套餐适合您？', text: '预约免费演示，或通过 WhatsApp 给我们发消息，我们会帮您选择。', demo: '预约免费演示', whatsapp: '通过 WhatsApp 聊聊' },
}

export default pricingPage
