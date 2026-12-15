import type { Messages } from '@/i18n/messages'

const megaMenu: Messages['megaMenu'] = {
  ariaLabel: 'Toutes les fonctionnalités',
  goldTag: 'Gold',
  browseAll: 'Parcourir toutes les fonctionnalités',
  groups: [
    { title: 'Inventaire', items: [
      { title: 'Projets, blocs et parcelles', desc: 'Étages, unités et catégories de parcelles' },
      { title: 'Plan en direct', desc: 'Voyez ce qui est libre, réservé ou vendu' },
      { title: 'Import en masse', desc: 'Parcelles et clients depuis Excel ou CSV' },
    ] },
    { title: 'Ventes', items: [
      { title: 'Ventes et clients', desc: 'Acheteur, parcelle, prix et bénéfice dans une seule fiche' },
      { title: 'Modèles de plan de paiement', desc: 'Enregistrez un plan une fois, utilisez-le sur toute vente' },
      { title: 'Annuler, transférer, ajuster', desc: 'Modifications de vente avec piste d’audit' },
      { title: 'Portefeuille du commercial', desc: 'Commissions et performance de l’équipe' },
    ] },
    { title: 'Encaissements', items: [
      { title: 'Plans d’échéances', desc: 'Les paiements remplissent le plan dans l’ordre' },
      { title: 'Reçus et bordereaux', desc: 'Identifiants de reçu uniques, bordereaux joints' },
      { title: 'Registre client', desc: 'Consultable, du plus récent au plus ancien, prêt en PDF' },
      { title: 'Rappels de retard', desc: 'Relances par WhatsApp et e-mail' },
    ] },
    { title: 'Finance', items: [
      { title: 'Investisseurs et partage des bénéfices', desc: 'La part de chaque investisseur, toujours à jour' },
      { title: 'Comptes entre agents', desc: 'Qui doit quoi à qui, avec justificatifs' },
      { title: 'Rapports et exports', desc: 'PDF, Excel et impression' },
      { title: 'Grand livre', desc: 'Prêts et comptabilité en partie double' },
    ] },
    { title: 'Prospects', gold: true, items: [
      { title: 'Publicités Facebook et Instagram', desc: 'Les prospects arrivent et sont attribués' },
      { title: 'Capture WhatsApp', desc: 'Les messages deviennent des prospects' },
      { title: 'Rappels de suivi', desc: 'À faire et en retard, comptés pour vous' },
    ] },
    { title: 'Documents et portail', items: [
      { title: 'Contrats et courriers', desc: 'Courriers de vente, de rappel et de solde' },
      { title: 'Portail client', desc: 'Les acheteurs voient leurs ventes et leurs paiements' },
    ] },
    { title: 'Plateforme', items: [
      { title: 'Rôles et agences', desc: 'Propriétaire, comptable, commercial, par agence' },
      { title: 'Marque blanche et domaine', desc: 'Votre nom, vos couleurs et votre domaine' },
      { title: 'Application mobile', desc: 'S’installe depuis un lien, fonctionne hors ligne' },
      { title: 'Journal d’audit', desc: 'Les actions sensibles sont enregistrées' },
    ] },
  ],
  promo: { title: 'Voyez vos propres parcelles dans Plot Ledge.', text: 'Une démo de 20 minutes avec vos plans et vos échéances.', cta: 'Réserver une démo gratuite' },
}
export default megaMenu
