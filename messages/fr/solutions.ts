import type { Messages } from '@/i18n/messages'

// Textes français des pages solutions (/solutions/<slug>). Voir docs/i18n.md.
const solutions: Messages['solutions'] = {
  heading: 'Solutions',
  homeTitle: 'Pensé pour le quotidien des activités de parcelles',
  homeLead: 'Choisissez la tâche qui vous concerne et voyez comment Plot Ledge la gère.',
  breadcrumbHome: 'Accueil',
  breadcrumbFeatures: 'Fonctionnalités',
  demo: 'Réserver une démo gratuite',
  whatsapp: 'Discuter sur WhatsApp',
  trialNote: 'Essai gratuit de 15 jours. Offres à partir de Rs 10,000 par mois.',
  faqHeading: 'Questions fréquentes',
  relatedHeading: 'À lire aussi',
  allFeatures: 'Toutes les fonctionnalités',
  cta: { title: 'Voyez-le avec vos propres parcelles.', text: 'Réservez une démo gratuite et nous mettrons en place avec vous un projet, une vente et un échéancier.' },
  pages: {
    'plot-management-software': {
      title: 'Logiciel de gestion de parcelles au Pakistan',
      description: 'Logiciel de gestion de parcelles pour les agents pakistanais : projets, parcelles, ventes, échéances et reçus. Essai gratuit de 15 jours. Dès Rs 10,000 par mois.',
      h1: 'Logiciel de gestion de parcelles pour les agents immobiliers au Pakistan',
      lead: 'Plot Ledge réunit en un seul endroit chaque projet, parcelle, acheteur et paiement, pour que vous n’ayez plus à reconstituer la vérité à partir de feuilles Excel, de carnets et de discussions WhatsApp.',
      sections: [
        { heading: 'Sachez ce qui est libre, réservé et vendu', body: 'Créez des projets, des blocs et des parcelles avec leurs surfaces, catégories et prix. Un plan en direct montre le statut de chaque parcelle, et les totaux se mettent à jour à chaque vente enregistrée. Un numéro de parcelle est unique dans son projet et son bloc : la même parcelle n’est donc jamais vendue deux fois par erreur.' },
        { heading: 'Une seule fiche par vente', body: 'Une vente relie l’acheteur, le vendeur et la parcelle, avec le prix, la commission et le bénéfice. Enregistrez vos échéanciers habituels comme modèles et appliquez-les en un clic.' },
        { heading: 'Chaque paiement est enregistré', body: 'Chaque paiement reçoit un reçu numéroté avec le bordereau bancaire joint, et le registre client montre à tout moment ce qu’un acheteur a payé.' },
      ],
      faqs: [
        { q: 'Qu’est-ce qu’un logiciel de gestion de parcelles ?', a: 'C’est un système qui enregistre au même endroit votre inventaire (projets, blocs et parcelles), vos ventes et vos encaissements. Plot Ledge y ajoute les échéanciers, les reçus, un registre client et des rapports pensés pour le fonctionnement des activités de parcelles au Pakistan.' },
        { q: 'Combien coûte Plot Ledge ?', a: 'Les offres commencent à Rs 10,000 par mois pour Silver. Gold coûte Rs 40,000 par mois, et Enterprise est sur devis. Chaque offre débute par un essai gratuit de 15 jours.' },
        { q: 'Puis-je reprendre mes données Excel existantes ?', a: 'Oui. Les clients et les parcelles peuvent être importés depuis Excel ou CSV, avec un aperçu avant tout enregistrement. Les paiements sont saisis dans le système pour être inscrits correctement au registre. L’import en masse est disponible à partir de l’offre Gold.' },
        { q: 'Fonctionne-t-il sur téléphone ?', a: 'Oui. Plot Ledge s’installe sur un téléphone à partir d’un lien, comme une application, sans passer par une boutique d’applications.' },
      ],
    },
    'housing-society-management-software': {
      title: 'Logiciel de gestion de lotissements',
      description: 'Gérez projets, blocs, parcelles, attributions, échéances et investisseurs dans un seul système conçu pour les promoteurs pakistanais. Essai gratuit de 15 jours.',
      h1: 'Logiciel de gestion de lotissements pour les promoteurs',
      lead: 'Pilotez un projet de lotissement de la première parcelle saisie à la dernière échéance : inventaire, lettres d’attribution, encaissements et parts des investisseurs, avec la trace de qui a fait quoi.',
      sections: [
        { heading: 'Un inventaire fidèle au terrain', body: 'Projets, blocs et parcelles, avec des catégories d’angle, face au parc et commerciales, et un prix pour chacune. Les appartements ont des étages et des unités, et une vente peut porter sur un étage, plusieurs, ou tous.' },
        { heading: 'Lettres d’attribution et contrats', body: 'Des lettres d’attribution numérotées au texte modifiable, des contrats de vente, ainsi que des relevés et des lettres de quitus, présentés comme de vrais formulaires professionnels.' },
        { heading: 'Encaissements et parts des investisseurs', body: 'Les échéanciers se remplissent dans l’ordre, les reçus sont numérotés, et les paiements d’inventaire peuvent être répartis entre investisseurs pour que le solde de chacun soit clair.' },
        { heading: 'Équipes, agences et contrôle', body: 'Donnez à chacun l’accès dont son poste a besoin, gérez plusieurs agences, et conservez un journal d’audit des actions sensibles.' },
      ],
      faqs: [
        { q: 'Puis-je gérer plusieurs projets et blocs ?', a: 'Oui. Vous pouvez ajouter autant de projets que votre offre le permet (5 avec Silver, 25 avec Gold, illimité avec Enterprise), chacun avec ses blocs et ses parcelles.' },
        { q: 'Émet-il des lettres d’attribution ?', a: 'Oui. Les lettres d’attribution sont numérotées, leur texte est modifiable, et lors d’un transfert la lettre de l’ancien titulaire est annulée pour que le nouveau titulaire en reçoive une nouvelle.' },
        { q: 'Les investisseurs peuvent-ils voir leur part ?', a: 'Vous enregistrez les investisseurs, répartissez les paiements d’inventaire entre eux et consultez le solde de chacun. Cette fonction est disponible à partir de l’offre Gold.' },
        { q: 'Les clients peuvent-ils consulter leur propre compte ?', a: 'Oui. Un portail client permet aux acheteurs de se connecter avec leur numéro d’identité pour voir leurs ventes, leurs paiements et leur registre.' },
      ],
    },
    'installment-management-software': {
      title: 'Logiciel de gestion des échéances',
      description: 'Encaissez les échéances de parcelles sans trou : les paiements remplissent l’échéancier dans l’ordre, les reçus sont numérotés, relances WhatsApp. Essai gratuit 15 jours.',
      h1: 'Logiciel de gestion des échéances pour les ventes immobilières',
      lead: 'Les ventes de parcelles reposent sur les échéances. Plot Ledge garde l’échéancier juste, enregistre chaque paiement en face, et vous montre qui est en retard.',
      sections: [
        { heading: 'Un échéancier toujours juste', body: 'Les paiements remplissent l’échéancier à partir de la première échéance impayée, sans trou. Si un acheteur paie plus qu’une échéance, l’excédent est reporté sur les suivantes impayées. L’acompte est tenu à part des échéances.' },
        { heading: 'Un reçu et un bordereau pour chaque paiement', body: 'Chaque paiement reçoit un reçu numéroté qui peut afficher le montant en toutes lettres et le solde cumulé. Les bordereaux bancaires et les images de chèques restent joints au paiement.' },
        { heading: 'Relancez les retards', body: 'Un seul rapport liste toutes les échéances en retard, avec un message de relance WhatsApp déjà rédigé et un e-mail de relance prêt à envoyer.' },
      ],
      faqs: [
        { q: 'Comment Plot Ledge gère-t-il un acheteur qui paie plus que prévu ?', a: 'Le surplus est reporté dans l’ordre sur les échéances impayées suivantes, pour que l’échéancier reste cohérent.' },
        { q: 'Envoie-t-il les relances automatiquement ?', a: 'Plot Ledge ouvre WhatsApp avec le message de relance déjà rédigé, et peut envoyer un e-mail de relance. Vous envoyez vous-même le message WhatsApp : il n’envoie pas de messages WhatsApp automatiquement.' },
        { q: 'Puis-je imprimer un relevé pour un acheteur ?', a: 'Oui. Le registre client s’imprime en PDF, avec les paiements listés par numéro d’échéance.' },
        { q: 'Que faire si un paiement a été mal saisi ?', a: 'Un paiement n’est jamais supprimé en silence. L’annuler l’inverse exactement et laisse une trace dans le journal d’audit.' },
      ],
    },
    'real-estate-crm-pakistan': {
      title: 'CRM immobilier pour le Pakistan',
      description: 'Un CRM immobilier pour les agences pakistanaises : prospects Facebook et Instagram, demandes WhatsApp, rappels de suivi et conversion en vente. Offre Gold, essai 15 jours.',
      h1: 'Un CRM immobilier pour les agences pakistanaises',
      lead: 'Captez chaque demande, relancez à temps et transformez un prospect en client et en vente, dans le même système que celui qui contient vos parcelles et vos paiements.',
      sections: [
        { heading: 'Les prospects de vos publicités arrivent seuls', body: 'Connectez votre Page Facebook et les prospects de vos publicités Facebook et Instagram arrivent dans Plot Ledge, attribués à votre équipe. Consultez prospects, clients, ventes et chiffre d’affaires par campagne, avec les dépenses publicitaires, le coût par prospect et le retour sur dépenses publicitaires.' },
        { heading: 'Les demandes de WhatsApp, Messenger et Instagram', body: 'Les personnes qui écrivent à votre numéro WhatsApp Business ou à votre Page connectés deviennent des prospects, avec leurs messages conservés sur la fiche.' },
        { heading: 'Des suivis qu’on n’oublie pas', body: 'Fixez le prochain suivi d’un prospect, et un compteur rouge des suivis du jour et en retard s’affiche sur le menu Prospects. Convertissez un prospect en client en une étape ; les doublons sont repérés grâce au numéro de téléphone.' },
      ],
      faqs: [
        { q: 'Quelle offre inclut le module de prospects ?', a: 'Les prospects, les publicités à formulaire Meta et la capture WhatsApp sont disponibles à partir de l’offre Gold.' },
        { q: 'Répond-il automatiquement aux prospects ?', a: 'Pas encore. Plot Ledge capte les prospects et les messages entrants. Il n’envoie ni réponses, ni modèles, ni reçus.' },
        { q: 'Puis-je importer une liste de prospects existante ?', a: 'Oui. Importez un fichier CSV ou Excel, avec attribution automatique à votre équipe et détection des doublons par numéro de téléphone.' },
        { q: 'Modifie-t-il mes publicités Facebook ?', a: 'Non. Les dépenses publicitaires sont en lecture seule. Plot Ledge lit les chiffres et ne modifie pas vos campagnes.' },
      ],
    },
    'property-dealer-accounting-software': {
      title: 'Comptabilité pour agents immobiliers',
      description: 'Registres clients, comptes entre revendeurs, soldes investisseurs, commissions et rapports pour les activités de parcelles. Export Excel ou PDF en un clic. Essai 15 jours.',
      h1: 'Logiciel de comptabilité pour agents immobiliers et promoteurs',
      lead: 'Sachez ce que doit chaque acheteur, ce qui est dû à chaque revendeur et investisseur, et ce que votre activité a gagné, sans tout reconstituer à partir de carnets en fin de mois.',
      sections: [
        { heading: 'Des registres clients fiables', body: 'Tous les paiements d’un client, du plus récent au plus ancien, consultables par recherche et prêts à imprimer. Les modifications et suppressions sont inscrites au journal d’audit.' },
        { heading: 'Revendeurs, investisseurs et commissions', body: 'Suivez la position courante entre revendeurs avec bons et justificatifs, répartissez les paiements entre investisseurs, et saisissez la commission en un total par vente. Chaque vendeur a un portefeuille avec ses gains.' },
        { heading: 'Rapports, exports et comptabilité', body: 'Rapports PDF et Excel, export de vos propres données sur toutes les offres, sauvegardes à partir de Gold, et grand livre en partie double avec prêts et investissements sur Enterprise.' },
      ],
      faqs: [
        { q: 'Puis-je exporter mes données ?', a: 'Oui. Les clients, ventes, paiements, parcelles, prospects, investisseurs et le registre peuvent être exportés en Excel ou CSV sur toutes les offres.' },
        { q: 'Y a-t-il un grand livre en partie double ?', a: 'Oui, sur l’offre Enterprise, avec les prêts et investissements et les fiches de bordereaux.' },
        { q: 'Comment la commission du revendeur est-elle gérée ?', a: 'La commission est un total unique saisi par vente et payé sur les premiers paiements. Aucun pourcentage fixe n’est intégré.' },
        { q: 'Mon comptable peut-il avoir son propre accès ?', a: 'Oui. Les comptables ont leur propre rôle, et vous pouvez accorder ou retirer des autorisations individuelles.' },
      ],
    },
    'plot-file-transfer-and-allotment-software': {
      title: 'Transfert de dossier et attribution de parcelle',
      description: 'Gérez transferts de dossiers, annulations, remboursements et lettres d’attribution avec des documents numérotés et un historique complet. Pour les agents pakistanais.',
      h1: 'Transferts de dossiers, annulations et lettres d’attribution, avec une trace',
      lead: 'Les ventes évoluent après la signature. Plot Ledge gère correctement transferts, annulations et remboursements, numérote chaque document et conserve l’historique.',
      sections: [
        { heading: 'Transférez un dossier à un nouveau titulaire', body: 'Un transfert réaffecte la même vente au nouveau client, avec ses paiements et son solde. La lettre d’attribution de l’ancien titulaire est annulée et le nouveau titulaire en reçoit une nouvelle.' },
        { heading: 'Annulez et remboursez avec un motif', body: 'Annulez une vente avec un motif obligatoire et une retenue décidée au cas par cas, et émettez un bon de remboursement numéroté. Une vente annulée peut être rétablie.' },
        { heading: 'Un historique que personne ne peut réécrire discrètement', body: 'Chaque annulation, remboursement, transfert et rétablissement est inscrit dans l’historique de la vente et dans le journal d’audit, avec son auteur et la date.' },
      ],
      faqs: [
        { q: 'Que deviennent les paiements lors du transfert d’un dossier ?', a: 'La vente est réaffectée : les paiements et le solde restent donc attachés à celle-ci.' },
        { q: 'Les lettres d’attribution sont-elles numérotées ?', a: 'Oui. Les lettres d’attribution, les reçus et les bons de remboursement ont chacun leur propre numérotation, sans trou.' },
        { q: 'Qui peut annuler ou rembourser une vente ?', a: 'Les administrateurs et les comptables par défaut, et vous pouvez accorder ou retirer cette autorisation à des personnes précises.' },
        { q: 'Quelle offre inclut cette fonction ?', a: 'L’annulation, le transfert et l’ajustement sont disponibles à partir de l’offre Gold.' },
      ],
    },
  },
}

export default solutions
