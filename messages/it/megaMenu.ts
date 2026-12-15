import type { Messages } from '@/i18n/messages'

const megaMenu: Messages['megaMenu'] = {
  ariaLabel: 'Tutte le funzionalità',
  goldTag: 'Gold',
  browseAll: 'Scopri tutte le funzionalità',
  groups: [
    { title: 'Inventario', items: [
      { title: 'Progetti, blocchi e lotti', desc: 'Piani, unità e categorie di lotti' },
      { title: 'Mappa del piano in diretta', desc: 'Vedi cosa è libero, prenotato o venduto' },
      { title: 'Importazione in blocco', desc: 'Lotti e clienti da Excel o CSV' },
    ] },
    { title: 'Vendite', items: [
      { title: 'Trattative e clienti', desc: 'Acquirente, lotto, prezzo e utile in una scheda' },
      { title: 'Modelli di piano di pagamento', desc: 'Salva un piano una volta, usalo su ogni trattativa' },
      { title: 'Annulla, trasferisci, modifica', desc: 'Modifiche alle trattative con storico' },
      { title: 'Portafoglio venditore', desc: 'Provvigioni e risultati del team' },
    ] },
    { title: 'Incassi', items: [
      { title: 'Piani di rate', desc: 'I pagamenti riempiono il piano in ordine' },
      { title: 'Ricevute e distinte', desc: 'ID ricevuta univoci, distinte allegate' },
      { title: 'Registro clienti', desc: 'Ricercabile, dal più recente, pronto per il PDF' },
      { title: 'Promemoria di scadenza', desc: 'Solleciti su WhatsApp e via email' },
    ] },
    { title: 'Finanza', items: [
      { title: 'Investitori e ripartizione degli utili', desc: 'La quota di ogni investitore, sempre aggiornata' },
      { title: 'Partite tra agenti', desc: 'Chi deve cosa a chi, con le prove' },
      { title: 'Report ed esportazioni', desc: 'PDF, Excel e stampa' },
      { title: 'Contabilità generale', desc: 'Prestiti e partita doppia' },
    ] },
    { title: 'Lead', gold: true, items: [
      { title: 'Inserzioni Facebook e Instagram', desc: 'I lead arrivano e vengono assegnati' },
      { title: 'Acquisizione da WhatsApp', desc: 'I messaggi diventano lead' },
      { title: 'Promemoria di follow-up', desc: 'In scadenza e scaduti, contati per te' },
    ] },
    { title: 'Documenti e portale', items: [
      { title: 'Contratti e lettere', desc: 'Lettere di vendita, sollecito e saldo' },
      { title: 'Portale clienti', desc: 'Gli acquirenti vedono trattative e pagamenti' },
    ] },
    { title: 'Piattaforma', items: [
      { title: 'Ruoli e filiali', desc: 'Titolare, contabile, agente, per filiale' },
      { title: 'Marchio personalizzato e dominio', desc: 'Il tuo nome, i tuoi colori e il tuo dominio' },
      { title: 'App per telefono', desc: 'Si installa da un link, funziona offline' },
      { title: 'Registro delle attività', desc: 'Le azioni sensibili vengono registrate' },
    ] },
  ],
  promo: { title: 'Guarda i tuoi lotti in Plot Ledge.', text: 'Una demo di 20 minuti con i tuoi piani e le tue rate.', cta: 'Prenota una demo gratuita' },
}
export default megaMenu
