import type { Messages } from '@/i18n/messages'

const whyTabs: Messages['whyTabs'] = {
  tabsLabel: 'Choisir une fonctionnalité',
  tabs: { ledger: 'Registre client', leads: 'Tableau des prospects', plots: 'Plan des parcelles', investors: 'Investisseurs', reports: 'Rapports' },
  sample: 'Données d’exemple',
  leads: {
    beforeHeading: 'Des prospects dans cinq boîtes de réception',
    chips: ['E-mails de formulaires Facebook', 'Discussions WhatsApp', 'Carnet, page 12'],
    quote: '« Qui l’a rappelé ? » Personne ne sait.',
    afterHeading: 'Un seul tableau des prospects',
    columns: ['Nouveau', 'Contacté', 'Visite prévue', 'Converti'],
    cards: [
      { col: 0, name: 'Bilal Ahmed', source: 'Publicité Facebook', kind: 'facebook', owner: 'Sara' },
      { col: 0, name: 'Tariq Hussain', source: 'Publicité Instagram', kind: 'instagram', owner: 'Sara' },
      { col: 1, name: 'Hira Malik', source: 'WhatsApp', kind: 'whatsapp', owner: 'Usman' },
      { col: 1, name: 'Sana Iqbal', source: 'Publicité Facebook', kind: 'facebook', owner: 'Usman', lifted: true },
      { col: 2, name: 'Imran Shah', source: 'WhatsApp', kind: 'whatsapp', owner: 'Sara' },
      { col: 3, name: 'Ayesha Khan', source: 'Publicité Facebook', kind: 'facebook', owner: 'Usman' },
    ],
    note: 'Chaque prospect a un responsable, une source et une prochaine relance.',
  },
  plots: {
    beforeHeading: 'Statut des parcelles dans un tableur et sur le mur',
    chips: ['plots_v3.xlsx', 'wall map photo.jpg'],
    quote: '« La parcelle 112 est-elle encore libre ? » « Demandez à Usman. »',
    afterHeading: 'Plan des parcelles en direct',
    block: 'Bloc A · 40 parcelles',
    legend: { sold: 'Vendue', booked: 'Réservée', open: 'Disponible' },
    note: 'Libre, réservée et vendue, mis à jour dès l’enregistrement d’une vente.',
  },
  investors: {
    beforeHeading: 'Le partage des bénéfices sur une calculatrice',
    chips: ['calculator tape.jpg', 'Groupe de discussion des associés'],
    quote: '« Qui a mis combien ? » « Je regarde mon agenda. »',
    afterHeading: 'Investisseurs et partage des bénéfices',
    profit: 'Bénéfice à partager',
    profitValue: 'Rs 12,00,000',
    names: ['Investisseur A', 'Investisseur B', 'Investisseur C', 'Investisseur D'],
    note: 'La part et le versement de chaque investisseur, toujours à jour.',
  },
  reports: {
    beforeHeading: 'Des rapports faits à la main chaque mois',
    chips: ['month_end_v9.xlsx', 'pivot copy (2).xlsx'],
    quote: 'Le comptable demande. Vous perdez votre week-end.',
    afterHeading: 'Des rapports en un clic',
    title: 'Encaissements par mois',
    exports: ['PDF', 'Excel', 'Imprimer'],
    note: 'Imprimez ou exportez quand un associé, un investisseur ou le comptable le demande.',
  },
}
export default whyTabs
