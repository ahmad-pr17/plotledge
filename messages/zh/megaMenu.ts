import type { Messages } from '@/i18n/messages'

// 页眉“功能”菜单。图标在 data/mega-menu.ts 中，顺序相同。
const megaMenu: Messages['megaMenu'] = {
  ariaLabel: '全部功能',
  goldTag: 'Gold',
  browseAll: '浏览全部功能',
  groups: [
    { title: '库存', items: [
      { title: '项目、分区和地块', desc: '楼层、单元和地块类别' },
      { title: '实时平面图', desc: '空闲、已预订、已售一目了然' },
      { title: '批量导入', desc: '从 Excel 或 CSV 导入地块和客户' },
    ] },
    { title: '销售', items: [
      { title: '交易与客户', desc: '买家、地块、价格和利润集于一条记录' },
      { title: '付款计划模板', desc: '计划保存一次，可用于任何交易' },
      { title: '取消、转让、调整', desc: '交易变更均有审计记录' },
      { title: '销售员钱包', desc: '佣金与团队业绩' },
    ] },
    { title: '收款', items: [
      { title: '分期付款计划', desc: '付款按顺序自动冲抵' },
      { title: '收据与凭证', desc: '收据编号唯一，凭证随附' },
      { title: '客户台账', desc: '可搜索，最新在前，可生成 PDF' },
      { title: '逾期提醒', desc: 'WhatsApp 和邮件跟进' },
    ] },
    { title: '财务', items: [
      { title: '投资人与利润分成', desc: '每位投资人的份额，始终最新' },
      { title: '经纪人往来账', desc: '谁欠谁，附有凭证' },
      { title: '报表与导出', desc: 'PDF、Excel 和打印' },
      { title: '总账', desc: '借款与复式记账' },
    ] },
    { title: '线索', gold: true, items: [
      { title: 'Facebook 和 Instagram 广告', desc: '线索自动进入并分配' },
      { title: 'WhatsApp 采集', desc: '消息自动变成线索' },
      { title: '跟进提醒', desc: '到期和逾期项自动统计' },
    ] },
    { title: '文档与门户', items: [
      { title: '协议与函件', desc: '销售函、提醒函和结清函' },
      { title: '客户门户', desc: '买家可查看自己的交易和付款' },
    ] },
    { title: '平台', items: [
      { title: '角色与分支机构', desc: '按分支设置所有者、会计、业务员' },
      { title: '白标与域名', desc: '使用您的名称、颜色和域名' },
      { title: '手机应用', desc: '通过链接安装，可离线使用' },
      { title: '审计日志', desc: '敏感操作均有记录' },
    ] },
  ],
  promo: { title: '在 Plot Ledge 中查看您自己的地块。', text: '20 分钟演示，使用您的计划和分期付款。', cta: '预约免费演示' },
}
export default megaMenu
