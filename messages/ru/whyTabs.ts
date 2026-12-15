import type { Messages } from '@/i18n/messages'

const whyTabs: Messages['whyTabs'] = {
  tabsLabel: 'Выберите возможность',
  tabs: { ledger: 'Книга учёта клиента', leads: 'Доска лидов', plots: 'Карта участков', investors: 'Инвесторы', reports: 'Отчёты' },
  sample: 'Пример данных',
  leads: {
    beforeHeading: 'Лиды в пяти местах',
    chips: ['Письма с форм Facebook', 'Чаты WhatsApp', 'Блокнот, страница 12'],
    quote: '«Кто ему перезвонил?» Никто не знает.',
    afterHeading: 'Одна доска лидов',
    columns: ['Новые', 'На связи', 'Просмотр назначен', 'Клиенты'],
    cards: [
      { col: 0, name: 'Bilal Ahmed', source: 'Реклама Facebook', kind: 'facebook', owner: 'Sara' },
      { col: 0, name: 'Tariq Hussain', source: 'Реклама Instagram', kind: 'instagram', owner: 'Sara' },
      { col: 1, name: 'Hira Malik', source: 'WhatsApp', kind: 'whatsapp', owner: 'Usman' },
      { col: 1, name: 'Sana Iqbal', source: 'Реклама Facebook', kind: 'facebook', owner: 'Usman', lifted: true },
      { col: 2, name: 'Imran Shah', source: 'WhatsApp', kind: 'whatsapp', owner: 'Sara' },
      { col: 3, name: 'Ayesha Khan', source: 'Реклама Facebook', kind: 'facebook', owner: 'Usman' },
    ],
    note: 'У каждого лида есть ответственный, источник и следующий звонок.',
  },
  plots: {
    beforeHeading: 'Статусы участков в таблице и на стене',
    chips: ['plots_v3.xlsx', 'wall map photo.jpg'],
    quote: '«Участок 112 ещё свободен?» «Спросите Usman.»',
    afterHeading: 'Живая карта участков',
    block: 'Блок A · 40 участков',
    legend: { sold: 'Продан', booked: 'Забронирован', open: 'Свободен' },
    note: 'Свободен, забронирован, продан: статус меняется, как только сделка сохранена.',
  },
  investors: {
    beforeHeading: 'Деление прибыли на калькуляторе',
    chips: ['calculator tape.jpg', 'Чат партнёров'],
    quote: '«Кто сколько вложил?» «Сейчас гляну в блокноте.»',
    afterHeading: 'Инвесторы и распределение прибыли',
    profit: 'Прибыль к распределению',
    profitValue: 'Rs 12,00,000',
    names: ['Инвестор A', 'Инвестор B', 'Инвестор C', 'Инвестор D'],
    note: 'Доля и выплата каждого инвестора всегда актуальны.',
  },
  reports: {
    beforeHeading: 'Отчёты, которые каждый месяц собирают вручную',
    chips: ['month_end_v9.xlsx', 'pivot copy (2).xlsx'],
    quote: 'Бухгалтер просит отчёт. Выходные пропали.',
    afterHeading: 'Отчёты в один клик',
    title: 'Поступления по месяцам',
    exports: ['PDF', 'Excel', 'Печать'],
    note: 'Распечатайте или выгрузите, когда попросит партнёр, инвестор или бухгалтер.',
  },
}
export default whyTabs
