import type { Messages } from '@/i18n/messages'

// “为什么选择 Plot Ledge”标签页（客户台账标签页使用 messages.problem）。
const whyTabs: Messages['whyTabs'] = {
  tabsLabel: '选择功能',
  tabs: { ledger: '客户台账', leads: '线索看板', plots: '地块图', investors: '投资人', reports: '报表' },
  sample: '示例数据',
  leads: {
    beforeHeading: '线索散落在五个收件箱',
    chips: ['Facebook 表单邮件', 'WhatsApp 聊天', '笔记本第 12 页'],
    quote: '“谁给他回电话了？”没人知道。',
    afterHeading: '一个线索看板',
    columns: ['新线索', '已联系', '已约看房', '已转化'],
    cards: [
      { col: 0, name: 'Bilal Ahmed', source: 'Facebook 广告', kind: 'facebook', owner: 'Sara' },
      { col: 0, name: 'Tariq Hussain', source: 'Instagram 广告', kind: 'instagram', owner: 'Sara' },
      { col: 1, name: 'Hira Malik', source: 'WhatsApp', kind: 'whatsapp', owner: 'Usman' },
      { col: 1, name: 'Sana Iqbal', source: 'Facebook 广告', kind: 'facebook', owner: 'Usman', lifted: true },
      { col: 2, name: 'Imran Shah', source: 'WhatsApp', kind: 'whatsapp', owner: 'Sara' },
      { col: 3, name: 'Ayesha Khan', source: 'Facebook 广告', kind: 'facebook', owner: 'Usman' },
    ],
    note: '每条线索都有负责人、来源和下次跟进时间。',
  },
  plots: {
    beforeHeading: '地块状态记在表格里和墙上',
    chips: ['plots_v3.xlsx', 'wall map photo.jpg'],
    quote: '“112 号地块还空着吗？”“问 Usman。”',
    afterHeading: '实时地块图',
    block: 'A 区 · 40 块地块',
    legend: { sold: '已售', booked: '已预订', open: '可售' },
    note: '空闲、已预订、已售，交易一保存即时更新。',
  },
  investors: {
    beforeHeading: '用计算器分利润',
    chips: ['calculator tape.jpg', '合伙人群聊'],
    quote: '“谁投了多少？”“我翻翻日记本。”',
    afterHeading: '投资人与利润分成',
    profit: '待分配利润',
    profitValue: 'Rs 12,00,000',
    names: ['投资人 A', '投资人 B', '投资人 C', '投资人 D'],
    note: '每位投资人的份额和分红，始终最新。',
  },
  reports: {
    beforeHeading: '每月手工制作报表',
    chips: ['month_end_v9.xlsx', 'pivot copy (2).xlsx'],
    quote: '会计一问，周末就没了。',
    afterHeading: '一键生成报表',
    title: '按月回款',
    exports: ['PDF', 'Excel', '打印'],
    note: '合伙人、投资人或会计需要时，随时打印或导出。',
  },
}
export default whyTabs
