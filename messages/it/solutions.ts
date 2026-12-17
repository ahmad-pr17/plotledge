// Testo italiano per le pagine delle soluzioni (/solutions/<slug>). Vedi docs/i18n.md.
import type { Messages } from '@/i18n/messages'

const solutions: Messages['solutions'] = {
  heading: 'Soluzioni',
  homeTitle: 'Pensato per come lavorano le attività di lottizzazione',
  homeLead: 'Scegliete il compito che vi serve e scoprite come lo gestisce Plot Ledge.',
  breadcrumbHome: 'Home',
  breadcrumbFeatures: 'Funzionalità',
  demo: 'Prenota una demo gratuita',
  whatsapp: 'Scrivici su WhatsApp',
  trialNote: 'Prova gratuita di 15 giorni. Piani da Rs 10,000 al mese.',
  faqHeading: 'Le domande più frequenti',
  relatedHeading: 'Correlati',
  allFeatures: 'Tutte le funzionalità',
  cta: { title: 'Provalo con i tuoi lotti.', text: 'Prenota una demo gratuita e imposteremo con te un progetto, una trattativa e un piano rateale.' },
  pages: {
    'plot-management-software': {
      title: 'Software per la gestione dei lotti in Pakistan',
      description: 'Software per i mediatori di lotti in Pakistan: progetti, lotti, trattative, rate e ricevute in un unico sistema. Prova gratuita di 15 giorni. Da Rs 10,000 al mese.',
      h1: 'Software per la gestione dei lotti per i mediatori immobiliari in Pakistan',
      lead: 'Plot Ledge tiene in un unico posto ogni progetto, lotto, acquirente e pagamento, così smetti di ricostruire la verità tra fogli Excel, quaderni e chat WhatsApp.',
      sections: [
        { heading: 'Sai cosa è libero, prenotato e venduto', body: 'Imposta progetti, blocchi e lotti con misure, categorie e prezzi. Una mappa in tempo reale mostra lo stato di ogni lotto e i conteggi si aggiornano a ogni trattativa salvata. Il numero di un lotto è unico all’interno del suo progetto e blocco, quindi lo stesso lotto non viene mai venduto due volte per errore.' },
        { heading: 'Un unico record per ogni vendita', body: 'Una trattativa collega l’acquirente, il venditore e il lotto con prezzo, commissione e profitto. Salva i tuoi piani di pagamento abituali come modelli e applicali con un clic.' },
        { heading: 'Ogni pagamento a registro', body: 'Ogni pagamento riceve una ricevuta numerata con la distinta bancaria allegata, e il libro mastro del cliente mostra in ogni momento quanto ha versato l’acquirente.' },
      ],
      faqs: [
        { q: 'Che cos’è un software per la gestione dei lotti?', a: 'È un sistema che registra in un unico posto il tuo inventario (progetti, blocchi e lotti), le vendite e gli incassi. Plot Ledge aggiunge piani rateali, ricevute, un libro mastro del cliente e report pensati per il modo in cui lavorano le attività di lotti in Pakistan.' },
        { q: 'Quanto costa Plot Ledge?', a: 'I piani partono da Rs 10,000 al mese con Silver. Gold costa Rs 40,000 al mese ed Enterprise è su preventivo. Ogni piano inizia con una prova gratuita di 15 giorni.' },
        { q: 'Posso portare dentro i miei dati Excel?', a: 'Sì. Clienti e lotti si possono importare da Excel o CSV, con un’anteprima prima di salvare qualsiasi cosa. I pagamenti si inseriscono nel sistema, così vengono registrati correttamente nel libro mastro. L’importazione in blocco è disponibile dal piano Gold in su.' },
        { q: 'Funziona su telefono?', a: 'Sì. Plot Ledge si installa sul telefono da un link, come un’app, senza passare dallo store.' },
      ],
    },
    'housing-society-management-software': {
      title: 'Software per la gestione di lottizzazioni',
      description: 'Gestisci progetti, blocchi, lotti, assegnazioni, rate e investitori in un unico sistema pensato per gli sviluppatori pakistani. Prova gratuita di 15 giorni.',
      h1: 'Software per la gestione di lottizzazioni residenziali per sviluppatori',
      lead: 'Gestisci un progetto residenziale dal primo lotto inserito all’ultima rata: inventario, lettere di assegnazione, incassi e quote degli investitori, con traccia di chi ha fatto cosa.',
      sections: [
        { heading: 'Un inventario fedele al terreno', body: 'Progetti, blocchi e lotti, con categorie d’angolo, fronte parco e commerciali e un prezzo per ciascuno. Gli appartamenti hanno piani e unità, e una trattativa può riguardare un piano, più piani o tutti.' },
        { heading: 'Lettere di assegnazione e contratti', body: 'Lettere di assegnazione numerate con testo modificabile, contratti di vendita, lettere di estratto conto e di nulla osta, impaginati come veri moduli aziendali.' },
        { heading: 'Incassi e quote degli investitori', body: 'I piani rateali si riempiono in ordine, le ricevute sono numerate e i pagamenti dell’inventario si possono ripartire tra gli investitori, così il saldo di ciascuno è chiaro.' },
        { heading: 'Team, filiali e controllo', body: 'Dai a ogni persona l’accesso che serve al suo lavoro, gestisci più di una filiale e tieni un registro di controllo delle azioni sensibili.' },
      ],
      faqs: [
        { q: 'Posso gestire più progetti e blocchi?', a: 'Sì. Puoi aggiungere tutti i progetti che il tuo piano consente (5 con Silver, 25 con Gold, illimitati con Enterprise), ciascuno con i suoi blocchi e lotti.' },
        { q: 'Emette lettere di assegnazione?', a: 'Sì. Le lettere di assegnazione sono numerate, il testo è modificabile e un trasferimento annulla la lettera del precedente titolare, così il nuovo titolare ne riceve una nuova.' },
        { q: 'Gli investitori possono vedere la loro quota?', a: 'Registri gli investitori, ripartisci tra loro i pagamenti dell’inventario e vedi il saldo di ciascuno. È disponibile dal piano Gold in su.' },
        { q: 'I clienti possono controllare il proprio conto?', a: 'Sì. Un portale clienti permette agli acquirenti di accedere con il numero del documento d’identità e vedere trattative, pagamenti e libro mastro.' },
      ],
    },
    'installment-management-software': {
      title: 'Software per la gestione delle rate',
      description: 'Incassa le rate dei lotti senza buchi: i pagamenti riempiono il piano in ordine, le ricevute sono numerate e i solleciti partono su WhatsApp. Prova gratuita di 15 giorni.',
      h1: 'Software per la gestione delle rate nelle vendite immobiliari',
      lead: 'Le vendite di lotti vivono di rate. Plot Ledge tiene corretto il piano, registra ogni pagamento al suo interno e ti mostra chi è in ritardo.',
      sections: [
        { heading: 'Un piano sempre corretto', body: 'I pagamenti riempiono il piano dalla prima rata non pagata, senza buchi. Se un acquirente versa più di una rata, l’eccedenza passa alle rate non pagate successive. L’anticipo resta separato dalle rate.' },
        { heading: 'Ricevute e distinte per ogni pagamento', body: 'Ogni pagamento riceve una ricevuta numerata che può riportare l’importo in lettere e il saldo residuo. Distinte bancarie e immagini degli assegni restano allegate al pagamento.' },
        { heading: 'Insegui ciò che è scaduto', body: 'Un unico report elenca ogni rata scaduta, con un sollecito WhatsApp già scritto e un’email di sollecito pronta da inviare.' },
      ],
      faqs: [
        { q: 'Come gestisce Plot Ledge un acquirente che paga di più?', a: 'L’importo in eccesso passa in ordine alle rate non pagate successive, così il piano resta coerente.' },
        { q: 'Invia i solleciti da solo?', a: 'Plot Ledge apre WhatsApp con il messaggio di sollecito già scritto e può inviare un’email di sollecito. Il messaggio WhatsApp lo invii tu. Non invia messaggi WhatsApp in automatico.' },
        { q: 'Posso stampare un estratto conto per un acquirente?', a: 'Sì. Il libro mastro del cliente si stampa in PDF, con i pagamenti elencati per numero di rata.' },
        { q: 'E se un pagamento è stato inserito in modo sbagliato?', a: 'Un pagamento non viene mai cancellato in silenzio. Annullarlo lo storna esattamente e lascia una traccia nel registro di controllo.' },
      ],
    },
    'real-estate-crm-pakistan': {
      title: 'CRM immobiliare per il Pakistan',
      description: 'Un CRM per le agenzie immobiliari pakistane: lead da Facebook e Instagram, richieste su WhatsApp, promemoria di follow-up e conversione in trattativa. Piano Gold, prova di 15 giorni.',
      h1: 'Un CRM immobiliare per le agenzie pakistane',
      lead: 'Raccogli ogni richiesta, fai follow-up in tempo e trasforma un lead in cliente e trattativa nello stesso sistema che contiene i tuoi lotti e i pagamenti.',
      sections: [
        { heading: 'I lead delle tue inserzioni arrivano da soli', body: 'Collega la tua Pagina Facebook e i lead delle tue inserzioni lead di Facebook e Instagram arrivano in Plot Ledge e vengono assegnati al tuo team. Vedi lead, clienti, trattative e ricavi per campagna, con spesa pubblicitaria, costo per lead e ritorno sulla spesa pubblicitaria.' },
        { heading: 'Richieste da WhatsApp, Messenger e Instagram', body: 'Chi scrive al tuo numero WhatsApp Business o alla tua Pagina collegati diventa un lead, con i suoi messaggi conservati nel lead.' },
        { heading: 'Follow-up che non si dimenticano', body: 'Imposta il prossimo follow-up su un lead e un contatore rosso di quelli in scadenza oggi e in ritardo compare sul menu Lead. Converti un lead in cliente in un solo passaggio e i duplicati vengono individuati dal numero di telefono.' },
      ],
      faqs: [
        { q: 'Quale piano include il modulo lead?', a: 'Lead, inserzioni lead Meta e acquisizione da WhatsApp sono disponibili dal piano Gold in su.' },
        { q: 'Risponde ai lead in automatico?', a: 'Non ancora. Plot Ledge acquisisce i lead e i messaggi in arrivo. Non invia risposte, modelli o ricevute.' },
        { q: 'Posso importare un elenco di lead esistente?', a: 'Sì. Importa un file CSV o Excel, con assegnazione automatica al tuo team e rilevamento dei duplicati dal numero di telefono.' },
        { q: 'Modifica le mie inserzioni Facebook?', a: 'No. La spesa pubblicitaria è in sola lettura. Plot Ledge legge i numeri e non modifica le tue campagne.' },
      ],
    },
    'property-dealer-accounting-software': {
      title: 'Software di contabilità per mediatori immobiliari',
      description: 'Libri mastri dei clienti, saldi tra mediatori e investitori, commissioni e report per le attività di lotti. Esporta in Excel o PDF con un clic. Prova gratuita di 15 giorni.',
      h1: 'Software di contabilità per mediatori e sviluppatori immobiliari',
      lead: 'Sai quanto deve ogni acquirente, quanto spetta a ogni mediatore e investitore e quanto ha guadagnato la tua attività, senza ricostruirlo dai quaderni a fine mese.',
      sections: [
        { heading: 'Libri mastri dei clienti di cui fidarsi', body: 'Ogni pagamento fatto da un cliente, dal più recente, ricercabile e pronto da stampare. Modifiche ed eliminazioni vengono scritte nel registro di controllo.' },
        { heading: 'Mediatori, investitori e commissioni', body: 'Tieni la posizione corrente tra mediatori con buoni e prove, ripartisci i pagamenti tra gli investitori e inserisci la commissione come totale unico per trattativa. Ogni venditore ha un portafoglio con i suoi guadagni.' },
        { heading: 'Report, esportazioni e contabilità', body: 'Report in PDF ed Excel, esportazione dei tuoi dati con ogni piano, backup dal piano Gold in su e, con Enterprise, un libro mastro generale a partita doppia con prestiti e investimenti.' },
      ],
      faqs: [
        { q: 'Posso esportare i miei dati?', a: 'Sì. Clienti, trattative, pagamenti, lotti, lead, investitori e libro mastro si possono esportare in Excel o CSV con ogni piano.' },
        { q: 'C’è un libro mastro a partita doppia?', a: 'Sì, con il piano Enterprise, insieme a prestiti, investimenti e registrazioni delle distinte.' },
        { q: 'Come viene gestita la commissione del mediatore?', a: 'La commissione è un totale unico inserito per trattativa e pagato dai primi pagamenti. Non c’è alcuna percentuale fissa integrata.' },
        { q: 'Il mio commercialista può avere un accesso suo?', a: 'Sì. I contabili hanno un ruolo dedicato e puoi concedere o togliere singoli permessi.' },
      ],
    },
    'plot-file-transfer-and-allotment-software': {
      title: 'Software per trasferimenti e assegnazioni di lotti',
      description: 'Gestisci trasferimenti di pratiche, annullamenti, rimborsi e lettere di assegnazione con documenti numerati e uno storico completo. Per i mediatori pakistani.',
      h1: 'Trasferimenti, annullamenti e lettere di assegnazione dei lotti, con tanto di storico',
      lead: 'Le trattative cambiano dopo la firma. Plot Ledge gestisce come si deve trasferimenti, annullamenti e rimborsi, numera ogni documento e conserva lo storico.',
      sections: [
        { heading: 'Trasferisci una pratica a un nuovo titolare', body: 'Un trasferimento riassegna la stessa trattativa al nuovo cliente, così pagamenti e saldo restano con essa. La lettera di assegnazione del precedente titolare viene annullata e il nuovo titolare ne riceve una nuova.' },
        { heading: 'Annulla e rimborsa indicando il motivo', body: 'Annulla una trattativa con un motivo obbligatorio e una trattenuta decisa caso per caso, ed emetti un buono di rimborso numerato. Una trattativa annullata può essere ripristinata.' },
        { heading: 'Uno storico che nessuno riscrive di nascosto', body: 'Ogni annullamento, rimborso, trasferimento e ripristino viene scritto nello storico della trattativa e nel registro di controllo, con chi l’ha fatto e quando.' },
      ],
      faqs: [
        { q: 'Che fine fanno i pagamenti quando una pratica viene trasferita?', a: 'La trattativa viene riassegnata, quindi pagamenti e saldo restano con essa.' },
        { q: 'Le lettere di assegnazione sono numerate?', a: 'Sì. Lettere di assegnazione, ricevute e buoni di rimborso hanno ciascuno la propria numerazione, senza buchi.' },
        { q: 'Chi può annullare o rimborsare una trattativa?', a: 'Per impostazione predefinita amministratori e contabili, e puoi concedere o togliere il permesso a singole persone.' },
        { q: 'Quale piano lo include?', a: 'Annullamento, trasferimento e rettifica sono disponibili dal piano Gold in su.' },
      ],
    },
  },
}

export default solutions
