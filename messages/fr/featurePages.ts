import type { Messages } from '@/i18n/messages'

const featurePages: Messages['featurePages'] = {
  eyebrow: 'Fonctionnalités',
  indexTitle: 'Toutes les fonctionnalités de Plot Ledge',
  indexLead: 'Tout ce dont une activité de parcelles a besoin, de la première entrée d’inventaire au dernier reçu. Choisissez une fonctionnalité pour voir ce qu’elle fait.',
  indexMetaTitle: 'Toutes les fonctionnalités',
  breadcrumbHome: 'Accueil',
  breadcrumbFeatures: 'Fonctionnalités',
  breadcrumbLabel: 'Fil d’Ariane',
  tiers: { gold: 'Offre Gold et supérieures', enterprise: 'Offre Enterprise' },
  sectionPoints: 'Ce que vous pouvez faire',
  sectionSteps: 'Comment ça marche',
  sectionNote: 'Bon à savoir',
  sectionInApp: 'Dans l’application',
  sectionMore: 'Plus dans {group}',
  sectionAll: 'Découvrir d’autres fonctionnalités',
  allFeatures: 'Toutes les fonctionnalités',
  cta: { title: 'Voyez-le avec vos propres parcelles.', text: 'Réservez une démo gratuite et nous mettrons en place avec vous un projet, une vente et un échéancier.', demo: 'Réserver une démo gratuite', whatsapp: 'Discuter sur WhatsApp' },
  pages: {
    'projects-blocks-plots': {
      headline: 'Tous vos projets, blocs et parcelles dans un seul inventaire.',
      summary: 'Créez des projets, des blocs et des parcelles avec leurs surfaces, catégories et prix. Les appartements ont aussi des étages et des unités.',
      points: [
        { title: 'Projets, blocs et parcelles', text: 'Regroupez les parcelles par projet et par bloc. Un numéro de parcelle est unique dans son projet et son bloc, donc pas de doublons.' },
        { title: 'Catégories de parcelles', text: 'Classez les parcelles en standard, d’angle, face au parc ou commerciales, chacune avec son prix.' },
        { title: 'Appartements avec étages', text: 'Ajoutez des étages et des unités avec un prix par étage. Une vente peut porter sur un étage, plusieurs, ou tous.' },
      ],
      steps: [
        { title: 'Créez le projet', text: 'Ajoutez le projet et découpez-le en blocs.' },
        { title: 'Ajoutez les parcelles', text: 'Saisissez numéros, surfaces, catégories et prix, ou importez-les depuis un tableur.' },
        { title: 'Laissez les ventes mettre à jour le statut', text: 'Les parcelles passent à réservée ou vendue à l’enregistrement des ventes, donc vos totaux restent justes.' },
      ],
    },
    'plan-map': {
      headline: 'Voyez d’un coup d’œil ce qui est libre, réservé ou vendu.',
      summary: 'Un plan interactif en direct de chaque projet, coloré selon le statut, pour que personne n’ait à demander quelles parcelles restent.',
      points: [
        { title: 'Couleurs de statut en direct', text: 'Les parcelles disponibles, réservées et vendues ont des couleurs différentes et changent avec les ventes.' },
        { title: 'Numéros dans l’ordre de lecture', text: 'Les numéros de parcelle se trient naturellement : la parcelle 2 vient avant la 10.' },
        { title: 'Demandes d’inventaire', text: 'Les membres de l’équipe peuvent demander une parcelle dans le système au lieu de la réserver dans une discussion.' },
      ],
      steps: [
        { title: 'Ouvrez un projet', text: 'Choisissez le projet ou le bloc à consulter.' },
        { title: 'Lisez les couleurs', text: 'Les parcelles libres, réservées et vendues apparaissent sur un seul plan.' },
        { title: 'Vérifiez avant de promettre', text: 'Regardez le plan avant de dire à un acheteur qu’une parcelle est disponible.' },
      ],
    },
    'bulk-import': {
      headline: 'Importez vos clients et vos parcelles depuis Excel ou CSV.',
      summary: 'Reprenez vos tableurs existants dans Plot Ledge au lieu de tout ressaisir.',
      points: [
        { title: 'Clients et parcelles', text: 'Importez les deux depuis des fichiers Excel ou CSV, avec les modèles fournis.' },
        { title: 'Aperçu avant tout enregistrement', text: 'Voyez d’abord ce qui sera importé. L’import est tout ou rien, sauf si vous choisissez d’ignorer les lignes invalides.' },
        { title: 'Les doublons sont repérés', text: 'La détection des doublons empêche d’ajouter deux fois le même client ou la même parcelle.' },
      ],
      steps: [
        { title: 'Téléchargez le modèle', text: 'Remplissez vos clients ou vos parcelles dans les mêmes colonnes.' },
        { title: 'Envoyez et prévisualisez', text: 'Vérifiez l’aperçu et corrigez les lignes signalées.' },
        { title: 'Confirmez l’import', text: 'Tout est enregistré en une seule fois, et l’import est noté dans le journal d’audit.' },
      ],
      note: 'Les paiements ne s’importent pas. Ils doivent être saisis pour être inscrits au registre avec leur commission. Disponible à partir de l’offre Gold.',
    },
    'deals-customers': {
      headline: 'Acheteur, parcelle, prix et bénéfice dans une seule fiche.',
      summary: 'Chaque vente est un dossier qui relie le client, le vendeur et la ou les parcelles, avec le prix et le bénéfice.',
      points: [
        { title: 'Des clients avec leurs informations', text: 'Gardez CNIC, téléphone, adresse, statut et source pour chaque client.' },
        { title: 'Une fiche par vente', text: 'Un dossier réunit l’acheteur, le vendeur, la ou les parcelles, le prix de vente et le statut de la vente.' },
        { title: 'Commission et frais', text: 'Saisissez la commission du revendeur en un total par vente. Les frais, comme le permis de lotir ou le bornage, sont suivis séparément du prix de la parcelle.' },
      ],
      steps: [
        { title: 'Ajoutez le client', text: 'Créez le client une fois et réutilisez-le pour chaque vente.' },
        { title: 'Créez la vente', text: 'Choisissez la ou les parcelles, le vendeur, le prix et l’échéancier.' },
        { title: 'Partagez la fiche de la vente', text: 'Imprimez ou envoyez la fiche de la vente en PDF.' },
      ],
    },
    'payment-plan-templates': {
      headline: 'Enregistrez un échéancier une fois. Utilisez-le sur toute vente.',
      summary: 'Créez vos échéanciers habituels comme modèles, puis appliquez-en un à une vente en un clic au lieu de saisir chaque échéance.',
      points: [
        { title: 'Des modèles pour vos plans habituels', text: 'Enregistrez un plan une fois et appliquez-le à toute vente.' },
        { title: 'Échéanciers mixtes', text: 'Combinez un acompte, des échéances et d’autres paiements dans un même plan.' },
        { title: 'Un résumé en direct', text: 'Voyez les totaux et le calendrier pendant que vous construisez le plan, avant de l’enregistrer.' },
      ],
      steps: [
        { title: 'Construisez le plan', text: 'Fixez l’acompte, le nombre d’échéances et leurs montants.' },
        { title: 'Enregistrez-le comme modèle', text: 'Donnez-lui un nom que votre équipe reconnaîtra.' },
        { title: 'Appliquez-le à une vente', text: 'Choisissez le modèle en créant la vente et ajustez-le si besoin.' },
      ],
    },
    'deal-changes': {
      headline: 'Annulez, transférez ou ajustez une vente, avec une trace.',
      summary: 'Les ventes réelles changent. Plot Ledge gère correctement les annulations, les remboursements et les transferts, et garde l’historique.',
      points: [
        { title: 'Annulations et remboursements', text: 'Annulez une vente avec un motif obligatoire et une retenue décidée au cas par cas, et émettez un bon de remboursement numéroté.' },
        { title: 'Transferts', text: 'Transférez un dossier à un nouveau client. La même vente est réattribuée, donc ses paiements et son solde restent dessus.' },
        { title: 'Un historique sur chaque vente', text: 'Chaque annulation, remboursement, transfert et réintégration est inscrit dans l’historique de la vente et dans le journal d’audit.' },
      ],
      steps: [
        { title: 'Ouvrez la vente', text: 'Choisissez annuler, rembourser, transférer ou réintégrer.' },
        { title: 'Saisissez les détails', text: 'Indiquez le motif et la retenue éventuelle. Un transfert désigne le nouveau titulaire.' },
        { title: 'Imprimez les documents', text: 'Les bons de remboursement et la nouvelle lettre d’attribution sont numérotés automatiquement.' },
      ],
      note: 'Un transfert annule la lettre d’attribution de l’ancien titulaire, donc le nouveau titulaire en reçoit une nouvelle. Disponible à partir de l’offre Gold.',
    },
    'salesperson-wallet': {
      headline: 'Commissions et performance de l’équipe, sans carnet.',
      summary: 'Chaque vendeur a un portefeuille avec ses gains, et vous voyez comment va toute l’équipe.',
      points: [
        { title: 'Un portefeuille par vendeur', text: 'La commission est prélevée sur les premiers paiements d’une vente et apparaît dans le portefeuille du vendeur.' },
        { title: 'Seulement ses propres ventes', text: 'Un vendeur ne voit que ses propres ventes et son portefeuille, pas toute l’entreprise.' },
        { title: 'Performance de l’équipe', text: 'Comparez les vendeurs et consultez l’historique des transactions sur toutes les ventes.' },
      ],
      steps: [
        { title: 'Attribuez la vente', text: 'Choisissez le vendeur en créant la vente.' },
        { title: 'Saisissez la commission', text: 'Indiquez une commission totale pour la vente. Il n’y a pas de pourcentage fixe.' },
        { title: 'Suivez le portefeuille', text: 'Regardez les gains augmenter à mesure que les paiements arrivent.' },
      ],
      note: 'Disponible à partir de l’offre Gold.',
    },
    'installment-plans': {
      headline: 'Les paiements remplissent le plan dans l’ordre, sans trou.',
      summary: 'Des échéanciers qui restent en ordre tout seuls : chaque paiement va où il doit aller et le calendrier reste exact.',
      points: [
        { title: 'Rempli dans l’ordre', text: 'Les paiements remplissent le plan à partir de la première échéance impayée, sans trou.' },
        { title: 'Le surplus est reporté', text: 'Si un acheteur paie plus qu’une échéance, l’excédent va aux échéances impayées suivantes.' },
        { title: 'Acomptes à part', text: 'L’acompte est suivi séparément des échéances.' },
      ],
      steps: [
        { title: 'Choisissez ou créez le plan', text: 'Utilisez un modèle enregistré ou définissez le plan sur la vente.' },
        { title: 'Enregistrez chaque paiement', text: 'Saisissez le paiement à son arrivée. Le plan se met à jour tout seul.' },
        { title: 'Voyez ce qui est dû', text: 'Les échéances payées, en attente et en retard sont clairement marquées.' },
      ],
    },
    'receipts-slips': {
      headline: 'Un reçu pour chaque paiement, avec le bordereau joint.',
      summary: 'Chaque paiement a un reçu unique, et le bordereau bancaire ou l’image du chèque reste avec lui.',
      points: [
        { title: 'Reçus numérotés', text: 'Les numéros de reçu se suivent sans trou, et un reçu peut afficher le montant en lettres et le solde courant.' },
        { title: 'Bordereaux et chèques joints', text: 'Joignez le bordereau bancaire ou l’image du chèque au paiement concerné, avec les détails du bon et de l’instrument.' },
        { title: 'Répartition sur plusieurs parcelles', text: 'Répartissez un paiement sur plusieurs parcelles quand un acheteur en détient plus d’une.' },
      ],
      steps: [
        { title: 'Enregistrez le paiement', text: 'Saisissez le montant, la ou les parcelles et les détails de l’instrument.' },
        { title: 'Joignez le bordereau', text: 'Envoyez l’image du bordereau ou du chèque.' },
        { title: 'Remettez le reçu', text: 'Imprimez ou partagez un reçu numéroté en PDF.' },
      ],
      note: 'Un paiement n’est jamais supprimé en silence. L’annuler l’inverse exactement et laisse une trace.',
    },
    'client-ledger': {
      headline: 'Toute l’histoire d’un client dans un registre consultable.',
      summary: 'Tous les paiements d’un client, du plus récent au plus ancien, prêts à imprimer quand il demande « combien ai-je payé ? ».',
      points: [
        { title: 'Rechercher et retrouver', text: 'Cherchez dans le registre par client et voyez d’abord les paiements les plus récents.' },
        { title: 'Reçus en une somme globale', text: 'Encaissez un paiement global d’un client et répartissez-le sur ses parcelles.' },
        { title: 'Un PDF sur demande', text: 'Imprimez le registre en PDF, avec les paiements classés par numéro d’échéance.' },
      ],
      steps: [
        { title: 'Trouvez le client', text: 'Cherchez par nom ou par dossier.' },
        { title: 'Lisez le registre', text: 'Voyez chaque paiement, son reçu et ce qui reste à payer.' },
        { title: 'Imprimez ou partagez', text: 'Remettez un PDF propre au lieu de faire défiler des discussions.' },
      ],
      note: 'Les modifications et suppressions sont inscrites dans le journal d’audit, donc le registre est fiable.',
    },
    'overdue-reminders': {
      headline: 'Relancez les échéances en retard sans chercher les numéros.',
      summary: 'Un rapport des retards montre qui est en retard, avec un rappel prêt à envoyer.',
      points: [
        { title: 'Une seule liste des retards', text: 'Voyez toutes les échéances en retard dans un seul rapport.' },
        { title: 'Rappel WhatsApp prêt à partir', text: 'Ouvrez WhatsApp avec le message de rappel déjà rédigé.' },
        { title: 'E-mail de rappel', text: 'Envoyez un e-mail de rappel depuis le même écran.' },
      ],
      steps: [
        { title: 'Ouvrez le rapport des retards', text: 'Voyez qui est en retard et de combien.' },
        { title: 'Envoyez le rappel', text: 'Touchez pour ouvrir le message WhatsApp ou envoyer l’e-mail.' },
        { title: 'Enregistrez le paiement', text: 'Quand l’acheteur paie, l’échéance est soldée et sort de la liste.' },
      ],
      note: 'Les rappels s’ouvrent dans WhatsApp pour que vous les envoyiez. Plot Ledge n’envoie pas de messages WhatsApp tout seul.',
    },
    'investors-profit-split': {
      headline: 'La part de chaque investisseur, toujours à jour.',
      summary: 'Notez qui a investi, répartissez les paiements d’inventaire entre les investisseurs et voyez le solde de chacun.',
      points: [
        { title: 'Investisseurs enregistrés', text: 'Gardez chaque investisseur et ce qu’il a apporté.' },
        { title: 'Paiements répartis entre investisseurs', text: 'Divisez un paiement d’inventaire entre les investisseurs, pour ne plus calculer les parts à la calculatrice.' },
        { title: 'Soldes à tout moment', text: 'Voyez le solde de chaque investisseur dès qu’un associé le demande.' },
      ],
      steps: [
        { title: 'Ajoutez les investisseurs', text: 'Enregistrez chaque investisseur et son apport.' },
        { title: 'Répartissez les paiements', text: 'Divisez les paiements d’inventaire entre eux.' },
        { title: 'Partagez les soldes', text: 'Montrez à chaque investisseur où il en est.' },
      ],
      note: 'Disponible à partir de l’offre Gold.',
    },
    'dealer-mutuals': {
      headline: 'Qui doit quoi à qui entre revendeurs, avec justificatifs.',
      summary: 'Quand des revendeurs se partagent des dossiers et de l’argent, les comptes mutuels deviennent vite confus. Gardez-les clairs, avec bons et justificatifs.',
      points: [
        { title: 'Qui doit quoi à qui', text: 'Gardez la situation courante entre revendeurs, pour que personne ne se fie à sa mémoire.' },
        { title: 'Bons et justificatifs', text: 'Joignez des bons et des justificatifs pour équilibrer les projets.' },
        { title: 'PDF de synthèse', text: 'Imprimez une synthèse des parts et une synthèse globale pour chaque revendeur.' },
      ],
      steps: [
        { title: 'Enregistrez l’échange', text: 'Saisissez ce qui a circulé entre les revendeurs.' },
        { title: 'Joignez le justificatif', text: 'Ajoutez le bon ou le justificatif au solde.' },
        { title: 'Imprimez la synthèse', text: 'Remettez un PDF au moment de régler les comptes.' },
      ],
      note: 'Disponible à partir de l’offre Gold.',
    },
    'reports-exports': {
      headline: 'Imprimez ou exportez quand un associé, un investisseur ou un comptable le demande.',
      summary: 'Des rapports et des exports prêts en un clic, en PDF et en Excel.',
      points: [
        { title: 'PDF et Excel', text: 'PDF du registre, PDF des bons et exports Excel.' },
        { title: 'Exportez vos propres données', text: 'Exportez clients, ventes, paiements, parcelles, prospects, investisseurs et registre vers Excel ou CSV, sur toutes les offres.' },
        { title: 'Sauvegardes', text: 'Téléchargez une sauvegarde complète de vos données en Excel ou JSON à partir de l’offre Gold.' },
      ],
      steps: [
        { title: 'Choisissez le rapport', text: 'Prenez le registre, un bon ou un export de données.' },
        { title: 'Téléchargez ou imprimez', text: 'Obtenez un PDF ou un tableur.' },
        { title: 'Transmettez-le', text: 'Partagez-le avec la personne qui l’a demandé.' },
      ],
      note: 'Enterprise ajoute des rapports consolidés entre agences.',
    },
    'general-ledger': {
      headline: 'Prêts, investissements et un vrai grand livre en partie double.',
      summary: 'Pour les grandes entreprises qui ont besoin d’une vraie comptabilité en plus de leurs ventes de parcelles.',
      points: [
        { title: 'Grand livre en partie double', text: 'Un grand livre qui enregistre les deux côtés de chaque écriture.' },
        { title: 'Prêts et investissements', text: 'Suivez les prêts reçus ou accordés, et les investissements réalisés.' },
        { title: 'Fiches de bordereaux', text: 'Gardez des fiches de bordereaux et importez-les depuis Excel.' },
      ],
      steps: [
        { title: 'Enregistrez l’écriture', text: 'Passez le prêt, l’investissement ou le paiement.' },
        { title: 'Rapprochez les bordereaux', text: 'Importez les fiches de bordereaux depuis Excel et liez-les.' },
        { title: 'Consultez les comptes', text: 'Voyez le grand livre dès que votre comptable en a besoin.' },
      ],
      note: 'Disponible avec l’offre Enterprise.',
    },
    'meta-lead-ads': {
      headline: 'Les prospects Facebook et Instagram arrivent tout seuls.',
      summary: 'Connectez votre Page Facebook : les prospects de vos publicités arrivent dans Plot Ledge et sont attribués à votre équipe.',
      points: [
        { title: 'Les prospects arrivent automatiquement', text: 'Les prospects des publicités à formulaire Facebook et Instagram sont ajoutés et attribués à votre équipe sans recopier de tableur.' },
        { title: 'Voyez ce que rapporte chaque campagne', text: 'Prospects, contacts, clients, ventes et chiffre d’affaires par source et par campagne, sur n’importe quelle période.' },
        { title: 'Coût par prospect et par client', text: 'Voyez les dépenses publicitaires par campagne avec le coût par prospect, le coût par client et le retour sur dépenses publicitaires.' },
      ],
      steps: [
        { title: 'Connectez votre Page', text: 'Connectez-vous avec Facebook et choisissez la Page et le compte publicitaire.' },
        { title: 'Les prospects arrivent', text: 'Les nouveaux prospects arrivent et sont attribués. Les anciens prospects des 90 derniers jours peuvent aussi être importés.' },
        { title: 'Suivez-les jusqu’à la vente', text: 'Contactez, convertissez en client et ouvrez la vente depuis le même prospect.' },
      ],
      note: 'Les dépenses publicitaires sont en lecture seule. Plot Ledge ne modifie pas vos publicités. Disponible à partir de l’offre Gold.',
    },
    'whatsapp-capture': {
      headline: 'Les messages reçus sur votre numéro WhatsApp deviennent des prospects.',
      summary: 'Les personnes qui écrivent à votre numéro WhatsApp Business connecté sont ajoutées comme prospects, avec leurs messages conservés sur la fiche.',
      points: [
        { title: 'Les messages deviennent des prospects', text: 'Un nouvel expéditeur est ajouté automatiquement comme prospect.' },
        { title: 'La conversation reste attachée', text: 'Leurs messages sont conservés sur la fiche du prospect, dans son historique.' },
        { title: 'Messenger et Instagram aussi', text: 'Les messages privés envoyés à votre Page connectée deviennent aussi des prospects.' },
      ],
      steps: [
        { title: 'Connectez votre numéro', text: 'Liez votre numéro WhatsApp Business.' },
        { title: 'Les gens vous écrivent', text: 'Chaque nouvel expéditeur apparaît comme prospect.' },
        { title: 'Attribuez et relancez', text: 'Confiez le prospect à un vendeur et fixez la prochaine relance.' },
      ],
      note: 'Plot Ledge capte les messages entrants. Il n’envoie pas encore de réponses, de modèles ni de reçus. Disponible à partir de l’offre Gold.',
    },
    'follow-up-reminders': {
      headline: 'Ne perdez plus un prospect à cause d’un appel oublié.',
      summary: 'Chaque prospect peut avoir une date de relance, et le système compte ce qui est dû.',
      points: [
        { title: 'Dates de relance', text: 'Fixez la prochaine relance sur un prospect et gardez l’historique de chaque changement de statut.' },
        { title: 'Un compteur qui vous trouve', text: 'Un compteur rouge des relances dues aujourd’hui et en retard s’affiche sur le menu Prospects. Un vendeur voit les siennes.' },
        { title: 'De prospect à client', text: 'Convertissez un prospect en client en une étape. Les doublons sont trouvés par numéro de téléphone et peuvent être fusionnés.' },
      ],
      steps: [
        { title: 'Notez l’appel', text: 'Enregistrez ce qui s’est passé et fixez la date de la prochaine relance.' },
        { title: 'Surveillez le compteur', text: 'Le menu Prospects montre ce qui est dû.' },
        { title: 'Convertissez', text: 'Quand le prospect est prêt, transformez-le en client et ouvrez la vente.' },
      ],
      note: 'Chaque prospect a aussi un lien WhatsApp pour lancer la discussion. Les rappels s’affichent dans l’application. Les alertes par e-mail ou notification push à la personne assignée ne sont pas encore disponibles. Disponible à partir de l’offre Gold.',
    },
    'agreements-letters': {
      headline: 'Contrats de vente et lettres, prêts à imprimer.',
      summary: 'Les documents dont une vente de parcelle a besoin, présentés comme de vrais formulaires professionnels.',
      points: [
        { title: 'Contrat de vente', text: 'Une lettre d’offre et des conditions de vente pour chaque vente.' },
        { title: 'Relevés et avis', text: 'Lettres de relevé, de rappel, de défaut et de quitus.' },
        { title: 'Lettres d’attribution', text: 'Des lettres d’attribution numérotées au texte modifiable, avec une note de pied de page pour les reçus.' },
      ],
      steps: [
        { title: 'Choisissez le document', text: 'Prenez le contrat ou la lettre pour la vente.' },
        { title: 'Vérifiez les détails', text: 'Vos coordonnées bancaires et votre texte viennent de vos paramètres.' },
        { title: 'Imprimez ou envoyez', text: 'Obtenez un PDF propre avec formulaires réglés et tableaux.' },
      ],
      note: 'Les documents portent une règle de non-paiement en espèces et vos coordonnées bancaires.',
    },
    'customer-portal': {
      headline: 'Laissez vos acheteurs consulter leurs ventes et paiements.',
      summary: 'Un portail où vos clients voient où ils en sont, pour qu’ils arrêtent de vous appeler.',
      points: [
        { title: 'Connexion simple', text: 'Les clients se connectent avec leur numéro d’identité. Les tirets, espaces et majuscules sont ignorés.' },
        { title: 'Leurs propres ventes', text: 'Ils ne voient que leurs propres ventes.' },
        { title: 'Paiements et registre', text: 'Ils voient leurs paiements et leur registre.' },
      ],
      steps: [
        { title: 'Partagez le lien du portail', text: 'Donnez votre adresse aux clients.' },
        { title: 'Ils se connectent', text: 'Ils utilisent leur numéro d’identité.' },
        { title: 'Ils voient le dernier état', text: 'Chaque paiement que vous enregistrez apparaît chez eux.' },
      ],
    },
    'roles-branches': {
      headline: 'Le bon accès pour le propriétaire, le comptable et l’agent.',
      summary: 'Donnez à chacun l’accès dont son travail a besoin, agence par agence.',
      points: [
        { title: 'Des rôles adaptés à une agence', text: 'Administrateur, comptable et vendeur, avec un rôle portail pour les clients. Les vendeurs ne voient que leurs propres ventes.' },
        { title: 'Des permissions par personne', text: 'Un ensemble de 32 permissions avec des valeurs par défaut pour chaque rôle, que vous pouvez accorder ou retirer à une personne.' },
        { title: 'Agences', text: 'Gérez plus d’une agence, avec une attribution et un accès qui suivent l’agence.' },
      ],
      steps: [
        { title: 'Ajoutez votre équipe', text: 'Invitez le personnel et les vendeurs.' },
        { title: 'Définissez ce qu’ils peuvent faire', text: 'Utilisez les valeurs par défaut du rôle, puis ajustez pour chaque personne.' },
        { title: 'Séparez par agence', text: 'Ajoutez des agences si vous avez plus d’un bureau.' },
      ],
      note: 'Seul un administrateur peut créer ou modifier un administrateur. Les limites d’agences dépendent de votre offre.',
    },
    'white-label-domain': {
      headline: 'Votre nom, vos couleurs, votre domaine.',
      summary: 'Présentez Plot Ledge à vos clients comme votre propre système.',
      points: [
        { title: 'Votre image de marque', text: 'Le nom de votre entreprise, vos couleurs et votre logo.' },
        { title: 'Votre domaine', text: 'Utilisez un domaine personnalisé avec HTTPS et une page de connexion à votre image.' },
        { title: 'Votre devise', text: 'Définissez votre propre symbole monétaire, et chaque personne voit les dates dans son propre fuseau horaire.' },
      ],
      steps: [
        { title: 'Envoyez votre identité visuelle', text: 'Nous appliquons votre nom, vos couleurs et votre logo.' },
        { title: 'Pointez votre domaine', text: 'Nous vous aidons à connecter votre domaine.' },
        { title: 'Partagez votre adresse', text: 'Le personnel et les clients se connectent sur votre propre adresse.' },
      ],
      note: 'L’image de marque est configurée par l’équipe Plot Ledge. Un domaine personnalisé est une option à Rs 5,000 par mois.',
    },
    'phone-app': {
      headline: 'Installez-le sur votre téléphone depuis un lien.',
      summary: 'Plot Ledge s’installe sur un téléphone comme une application, sans boutique d’applications.',
      points: [
        { title: 'S’installe depuis un lien', text: 'Ouvrez la page d’installation, scannez le QR code et touchez Installer. Sur iPhone, ajoutez-le à l’écran d’accueil depuis Safari.' },
        { title: 'S’ouvre vite', text: 'L’enveloppe de l’application est stockée sur le téléphone, donc elle s’ouvre vite même avec un signal faible.' },
        { title: 'Se met à jour seule', text: 'Un avis apparaît quand une nouvelle version est prête.' },
      ],
      steps: [
        { title: 'Scannez le code', text: 'Scannez le QR code avec l’appareil photo de votre téléphone.' },
        { title: 'Touchez Installer', text: 'Ajoutez-la à votre écran d’accueil.' },
        { title: 'Connectez-vous', text: 'Utilisez le même compte que sur votre ordinateur.' },
      ],
      note: 'Sans connexion, seule l’application s’ouvre. Vos données demandent une connexion.',
    },
    'audit-log': {
      headline: 'Les actions sensibles sont enregistrées : qui, quoi et quand.',
      summary: 'Quand quelque chose d’important change, vous pouvez voir qui l’a fait et quand.',
      points: [
        { title: 'Changements de ventes et de paiements', text: 'Annulations, remboursements, transferts et suppressions de ventes, paiements annulés et lettres d’attribution émises.' },
        { title: 'Accès et paramètres', text: 'Changements de rôles et de permissions, de paramètres et d’agences.' },
        { title: 'Données entrantes et sortantes', text: 'Exports, imports et sauvegardes.' },
      ],
      steps: [
        { title: 'Travaillez comme d’habitude', text: 'Rien de plus à faire. Les actions sensibles sont notées automatiquement.' },
        { title: 'Ouvrez le journal d’audit', text: 'Un administrateur peut le lire à tout moment.' },
        { title: 'Retrouvez qui a fait quoi', text: 'Chaque entrée indique la personne, l’action et l’heure.' },
      ],
    },
  },
}
export default featurePages
