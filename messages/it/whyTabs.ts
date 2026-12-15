import type { Messages } from '@/i18n/messages'

const whyTabs: Messages['whyTabs'] = {
  tabsLabel: 'Scegli una funzionalità',
  tabs: { ledger: 'Registro clienti', leads: 'Bacheca lead', plots: 'Mappa dei lotti', investors: 'Investitori', reports: 'Report' },
  sample: 'Dati di esempio',
  leads: {
    beforeHeading: 'Lead in cinque caselle',
    chips: ['Email dei moduli Facebook', 'Chat WhatsApp', 'Quaderno, pagina 12'],
    quote: '“Chi l’ha richiamato?” Nessuno lo sa.',
    afterHeading: 'Un’unica bacheca lead',
    columns: ['Nuovo', 'Contattato', 'Visita fissata', 'Convertito'],
    cards: [
      { col: 0, name: 'Bilal Ahmed', source: 'Inserzione Facebook', kind: 'facebook', owner: 'Sara' },
      { col: 0, name: 'Tariq Hussain', source: 'Inserzione Instagram', kind: 'instagram', owner: 'Sara' },
      { col: 1, name: 'Hira Malik', source: 'WhatsApp', kind: 'whatsapp', owner: 'Usman' },
      { col: 1, name: 'Sana Iqbal', source: 'Inserzione Facebook', kind: 'facebook', owner: 'Usman', lifted: true },
      { col: 2, name: 'Imran Shah', source: 'WhatsApp', kind: 'whatsapp', owner: 'Sara' },
      { col: 3, name: 'Ayesha Khan', source: 'Inserzione Facebook', kind: 'facebook', owner: 'Usman' },
    ],
    note: 'Ogni lead ha un responsabile, una fonte e un prossimo follow-up.',
  },
  plots: {
    beforeHeading: 'Stato dei lotti su un foglio e sul muro',
    chips: ['plots_v3.xlsx', 'wall map photo.jpg'],
    quote: '“Il lotto 112 è ancora libero?” “Chiedi a Usman.”',
    afterHeading: 'Mappa dei lotti in diretta',
    block: 'Blocco A · 40 lotti',
    legend: { sold: 'Venduto', booked: 'Prenotato', open: 'Libero' },
    note: 'Libero, prenotato e venduto, aggiornato appena salvi una trattativa.',
  },
  investors: {
    beforeHeading: 'Ripartizione degli utili con la calcolatrice',
    chips: ['calculator tape.jpg', 'Chat di gruppo dei soci'],
    quote: '“Chi ha messo quanto?” “Controllo sulla mia agenda.”',
    afterHeading: 'Investitori e ripartizione degli utili',
    profit: 'Utile da dividere',
    profitValue: 'Rs 12,00,000',
    names: ['Investitore A', 'Investitore B', 'Investitore C', 'Investitore D'],
    note: 'La quota e il pagamento di ogni investitore, sempre aggiornati.',
  },
  reports: {
    beforeHeading: 'Report fatti a mano ogni mese',
    chips: ['month_end_v9.xlsx', 'pivot copy (2).xlsx'],
    quote: 'Il commercialista chiede. Tu perdi il weekend.',
    afterHeading: 'Report con un clic',
    title: 'Incassi per mese',
    exports: ['PDF', 'Excel', 'Stampa'],
    note: 'Stampa o esporta quando un socio, un investitore o il commercialista lo chiede.',
  },
}
export default whyTabs
