// Testo italiano per le pagine delle funzionalità (/features e /features/<slug>). Vedi docs/i18n.md.
import type { Messages } from '@/i18n/messages'

const featurePages: Messages['featurePages'] = {
  eyebrow: 'Funzionalità',
  indexTitle: 'Tutte le funzionalità di Plot Ledge',
  indexLead: 'Tutto ciò su cui si regge un’attività di lotti, dal primo inserimento in inventario all’ultima ricevuta. Scegli una funzionalità per vedere cosa fa.',
  indexMetaTitle: 'Tutte le funzionalità',
  breadcrumbHome: 'Home',
  breadcrumbFeatures: 'Funzionalità',
  breadcrumbLabel: 'Briciole di pane',
  tiers: { gold: 'Piano Gold e superiori', enterprise: 'Piano Enterprise' },
  sectionPoints: 'Cosa puoi fare',
  sectionSteps: 'Come funziona',
  sectionNote: 'Da sapere',
  sectionInApp: 'Nell’app',
  sectionMore: 'Altro in {group}',
  sectionAll: 'Scopri le altre funzionalità',
  allFeatures: 'Tutte le funzionalità',
  cta: { title: 'Provalo con i tuoi lotti.', text: 'Prenota una demo gratuita e imposteremo con te un progetto, una trattativa e un piano rateale.', demo: 'Prenota una demo gratuita', whatsapp: 'Scrivici su WhatsApp' },
  pages: {
    'projects-blocks-plots': {
      headline: 'Ogni progetto, blocco e lotto in un unico inventario.',
      summary: 'Imposta progetti, blocchi e lotti con misure, categorie e prezzi. Gli appartamenti hanno anche piani e unità.',
      points: [
        { title: 'Progetti, blocchi e lotti', text: 'Raggruppa i lotti per progetto e blocco. Il numero di un lotto è unico all’interno del suo progetto e blocco, quindi niente doppi inserimenti.' },
        { title: 'Categorie di lotti', text: 'Segna i lotti come standard, d’angolo, fronte parco o commerciali, ciascuno con il suo prezzo.' },
        { title: 'Appartamenti con piani', text: 'Aggiungi piani e unità con un prezzo per piano. Una trattativa può riguardare un piano, più piani o tutti.' },
      ],
      steps: [
        { title: 'Crea il progetto', text: 'Aggiungi il progetto e dividilo in blocchi.' },
        { title: 'Aggiungi i lotti', text: 'Inserisci numeri, misure, categorie e prezzi, oppure importali da un foglio.' },
        { title: 'Lascia che siano le trattative ad aggiornare lo stato', text: 'I lotti diventano prenotati o venduti quando salvi le trattative, così i conteggi restano giusti.' },
      ],
    },
    'plan-map': {
      headline: 'Vedi a colpo d’occhio cosa è libero, prenotato o venduto.',
      summary: 'Una mappa interattiva in tempo reale di ogni progetto, colorata in base allo stato, così nessuno deve chiedere quali lotti restano.',
      points: [
        { title: 'Colori di stato in tempo reale', text: 'I lotti disponibili, prenotati e venduti hanno colori diversi e si aggiornano quando le trattative cambiano.' },
        { title: 'Numeri nell’ordine in cui si leggono', text: 'I numeri dei lotti si ordinano in modo naturale: il lotto 2 viene prima del lotto 10.' },
        { title: 'Richieste di inventario', text: 'I membri del team possono richiedere un lotto dentro il sistema invece di riservarlo in una chat.' },
      ],
      steps: [
        { title: 'Apri un progetto', text: 'Scegli il progetto o il blocco che vuoi guardare.' },
        { title: 'Leggi i colori', text: 'I lotti liberi, prenotati e venduti compaiono su un’unica mappa.' },
        { title: 'Controlla prima di promettere', text: 'Guarda la mappa prima di dire a un acquirente che un lotto è disponibile.' },
      ],
    },
    'bulk-import': {
      headline: 'Porta clienti e lotti da Excel o CSV.',
      summary: 'Porta i tuoi fogli esistenti in Plot Ledge invece di digitarli di nuovo.',
      points: [
        { title: 'Clienti e lotti', text: 'Importa entrambi da file Excel o CSV, usando i modelli forniti.' },
        { title: 'Anteprima prima di salvare', text: 'Vedi prima cosa verrà importato. L’importazione è tutto o niente, a meno che tu non scelga di saltare le righe non valide.' },
        { title: 'I duplicati vengono individuati', text: 'Il controllo dei duplicati impedisce di aggiungere due volte lo stesso cliente o lotto.' },
      ],
      steps: [
        { title: 'Scarica il modello', text: 'Compila i tuoi clienti o lotti nelle stesse colonne.' },
        { title: 'Carica e guarda l’anteprima', text: 'Controlla l’anteprima e correggi le righe segnalate.' },
        { title: 'Conferma l’importazione', text: 'Tutto viene caricato in un solo passaggio e l’importazione resta registrata nel registro di audit.' },
      ],
      note: 'I pagamenti non si importano. Vanno inseriti perché vengano registrati nel libro mastro insieme alla commissione. Disponibile dal piano Gold in su.',
    },
    'deals-customers': {
      headline: 'Acquirente, lotto, prezzo e profitto in un unico record.',
      summary: 'Ogni vendita è una trattativa che collega cliente, venditore e lotto o lotti, con il prezzo e il profitto.',
      points: [
        { title: 'Clienti con i loro dati', text: 'Conserva CNIC, telefono, indirizzo, stato e provenienza di ogni cliente.' },
        { title: 'Un record per trattativa', text: 'Una trattativa lega insieme acquirente, venditore, lotto o lotti, prezzo di vendita e stato della trattativa.' },
        { title: 'Commissione e spese', text: 'Inserisci la commissione del dealer come totale unico per trattativa. Spese come permesso di pianificazione o rilievo sono tracciate a parte rispetto al prezzo del lotto.' },
      ],
      steps: [
        { title: 'Aggiungi il cliente', text: 'Crea il cliente una sola volta e riutilizzalo per ogni trattativa.' },
        { title: 'Crea la trattativa', text: 'Scegli il lotto o i lotti, il venditore, il prezzo e il piano di pagamento.' },
        { title: 'Condividi il profilo della trattativa', text: 'Stampa o invia un profilo PDF della trattativa.' },
      ],
    },
    'payment-plan-templates': {
      headline: 'Salva un piano di pagamento una volta. Usalo su qualsiasi trattativa.',
      summary: 'Crea come modelli i piani che offri, poi applicane uno a una trattativa con un clic invece di digitare ogni rata.',
      points: [
        { title: 'Modelli per i tuoi piani abituali', text: 'Salva un piano una volta e applicalo a qualsiasi trattativa.' },
        { title: 'Piani di pagamento misti', text: 'Combina acconto, rate e altri pagamenti in un solo piano.' },
        { title: 'Un riepilogo in tempo reale', text: 'Vedi i totali e il calendario mentre costruisci il piano, prima di salvarlo.' },
      ],
      steps: [
        { title: 'Costruisci il piano', text: 'Imposta l’acconto, il numero di rate e i loro importi.' },
        { title: 'Salvalo come modello', text: 'Dagli un nome che il tuo team riconosca.' },
        { title: 'Applicalo a una trattativa', text: 'Scegli il modello quando crei la trattativa e modificalo se serve.' },
      ],
    },
    'deal-changes': {
      headline: 'Annulla, trasferisci o modifica una trattativa, con un registro di tutto.',
      summary: 'Le trattative reali cambiano. Plot Ledge gestisce come si deve annullamenti, rimborsi e trasferimenti, e conserva la cronologia.',
      points: [
        { title: 'Annullamenti e rimborsi', text: 'Annulla una trattativa con un motivo obbligatorio e una trattenuta decisa caso per caso, ed emetti un voucher di rimborso numerato.' },
        { title: 'Trasferimenti', text: 'Trasferisci una pratica a un nuovo cliente. La stessa trattativa viene riassegnata, quindi pagamenti e saldo restano su di essa.' },
        { title: 'Una cronologia su ogni trattativa', text: 'Ogni annullamento, rimborso, trasferimento e ripristino viene scritto nella cronologia della trattativa e nel registro di audit.' },
      ],
      steps: [
        { title: 'Apri la trattativa', text: 'Scegli annulla, rimborsa, trasferisci o ripristina.' },
        { title: 'Inserisci i dettagli', text: 'Indica il motivo e l’eventuale trattenuta. Un trasferimento indica il nuovo titolare.' },
        { title: 'Stampa i documenti', text: 'I voucher di rimborso e la nuova lettera di assegnazione sono numerati automaticamente.' },
      ],
      note: 'Un trasferimento annulla la lettera di assegnazione del titolare precedente, quindi il nuovo titolare ne riceve una nuova. Disponibile dal piano Gold in su.',
    },
    'salesperson-wallet': {
      headline: 'Commissioni e rendimento del team, senza quaderno.',
      summary: 'Ogni venditore ha un portafoglio con i suoi guadagni, e puoi vedere come sta andando tutto il team.',
      points: [
        { title: 'Un portafoglio per venditore', text: 'La commissione viene pagata con i primi pagamenti di una trattativa e compare nel portafoglio del venditore.' },
        { title: 'Solo le sue trattative', text: 'Un venditore vede solo le proprie trattative e il proprio portafoglio, non tutta l’azienda.' },
        { title: 'Rendimento del team', text: 'Confronta i venditori e vedi lo storico delle transazioni su tutte le trattative.' },
      ],
      steps: [
        { title: 'Assegna la trattativa', text: 'Scegli il venditore quando la crei.' },
        { title: 'Inserisci la commissione', text: 'Digita una commissione totale per la trattativa. Non c’è una percentuale fissa.' },
        { title: 'Segui il portafoglio', text: 'Guarda i guadagni crescere man mano che arrivano i pagamenti.' },
      ],
      note: 'Disponibile dal piano Gold in su.',
    },
    'installment-plans': {
      headline: 'I pagamenti riempiono il piano in ordine, senza buchi.',
      summary: 'Piani rateali che si tengono in ordine da soli: ogni pagamento va dove deve andare e il calendario resta corretto.',
      points: [
        { title: 'Riempito in ordine', text: 'I pagamenti riempiono il piano a partire dalla prima rata non pagata, senza buchi.' },
        { title: 'L’eccedenza va avanti', text: 'Se un acquirente paga più di una rata, l’eccedenza va alle rate successive non pagate.' },
        { title: 'Acconti tenuti a parte', text: 'L’acconto viene tracciato separatamente dalle rate.' },
      ],
      steps: [
        { title: 'Scegli o costruisci il piano', text: 'Usa un modello salvato oppure imposta il piano sulla trattativa.' },
        { title: 'Registra ogni pagamento', text: 'Inserisci il pagamento quando arriva. Il piano si aggiorna da solo.' },
        { title: 'Vedi cosa è dovuto', text: 'Le rate pagate, in sospeso e scadute sono segnate in modo chiaro.' },
      ],
    },
    'receipts-slips': {
      headline: 'Una ricevuta per ogni pagamento, con la distinta allegata.',
      summary: 'Ogni pagamento ha una ricevuta univoca, e la distinta bancaria o l’immagine dell’assegno restano con esso.',
      points: [
        { title: 'Ricevute numerate', text: 'I numeri delle ricevute vanno in ordine senza buchi, e una ricevuta può mostrare l’importo in lettere e il saldo residuo.' },
        { title: 'Distinte e assegni allegati', text: 'Allega la distinta bancaria o l’immagine dell’assegno al pagamento a cui appartiene, con i dati del voucher e dello strumento.' },
        { title: 'Suddivisione tra più lotti', text: 'Dividi un pagamento su più lotti quando un acquirente ne possiede più di uno.' },
      ],
      steps: [
        { title: 'Registra il pagamento', text: 'Inserisci l’importo, il lotto o i lotti e i dati dello strumento.' },
        { title: 'Allega la distinta', text: 'Carica la distinta o l’immagine dell’assegno.' },
        { title: 'Consegna la ricevuta', text: 'Stampa o condividi una ricevuta PDF numerata.' },
      ],
      note: 'Un pagamento non viene mai cancellato di nascosto. Annullarlo lo storna esattamente e lascia una traccia.',
    },
    'client-ledger': {
      headline: 'Tutta la storia di un cliente, in un unico libro mastro ricercabile.',
      summary: 'Ogni pagamento fatto da un cliente, dal più recente, pronto da stampare quando chiede “quanto ho pagato?”.',
      points: [
        { title: 'Cerca e trova', text: 'Cerca nel libro mastro per cliente e vedi prima i pagamenti più recenti.' },
        { title: 'Ricevute a saldo unico', text: 'Incassa un unico pagamento da un cliente e assegnalo ai suoi lotti.' },
        { title: 'Un PDF quando lo chiedono', text: 'Stampa il libro mastro in PDF, con i pagamenti elencati per numero di rata.' },
      ],
      steps: [
        { title: 'Trova il cliente', text: 'Cerca per nome o per pratica.' },
        { title: 'Leggi il libro mastro', text: 'Vedi ogni pagamento, la sua ricevuta e quanto resta.' },
        { title: 'Stampa o condividi', text: 'Consegna un PDF pulito invece di scorrere le chat.' },
      ],
      note: 'Modifiche ed eliminazioni vengono scritte nel registro di audit, così del libro mastro ci si può fidare.',
    },
    'overdue-reminders': {
      headline: 'Sollecita le rate scadute senza cercare i numeri.',
      summary: 'Un report delle scadenze mostra chi è in ritardo, con un promemoria pronto da inviare.',
      points: [
        { title: 'Un unico elenco delle scadute', text: 'Vedi tutte le rate scadute in un solo report.' },
        { title: 'Promemoria WhatsApp pronto', text: 'Apri WhatsApp con il messaggio di promemoria già scritto.' },
        { title: 'Email di promemoria', text: 'Invia un’email di promemoria dalla stessa schermata.' },
      ],
      steps: [
        { title: 'Apri il report delle scadute', text: 'Vedi chi è in ritardo e di quanto.' },
        { title: 'Invia il promemoria', text: 'Tocca per aprire il messaggio WhatsApp o inviare l’email.' },
        { title: 'Registra il pagamento', text: 'Quando l’acquirente paga, la rata si chiude e sparisce dall’elenco.' },
      ],
      note: 'I promemoria si aprono in WhatsApp e li invii tu. Plot Ledge non invia messaggi WhatsApp da solo.',
    },
    'investors-profit-split': {
      headline: 'La quota di ogni investitore, sempre aggiornata.',
      summary: 'Registra chi ha messo i soldi, dividi i pagamenti di inventario tra gli investitori e vedi il saldo di ciascuno.',
      points: [
        { title: 'Investitori a registro', text: 'Tieni traccia di ogni investitore e di quanto ha versato.' },
        { title: 'Pagamenti divisi tra investitori', text: 'Dividi un pagamento di inventario tra gli investitori, così le quote non si calcolano mai con la calcolatrice.' },
        { title: 'Saldi in qualsiasi momento', text: 'Vedi il saldo di ogni investitore quando un socio lo chiede.' },
      ],
      steps: [
        { title: 'Aggiungi gli investitori', text: 'Registra ogni investitore e il suo contributo.' },
        { title: 'Dividi i pagamenti', text: 'Dividi i pagamenti di inventario tra di loro.' },
        { title: 'Condividi i saldi', text: 'Mostra a ogni investitore a che punto si trova.' },
      ],
      note: 'Disponibile dal piano Gold in su.',
    },
    'dealer-mutuals': {
      headline: 'Chi deve cosa a chi tra dealer, con le prove.',
      summary: 'Quando i dealer si scambiano pratiche e denaro, i conti reciproci si complicano in fretta. Tienili chiari, con voucher e prove.',
      points: [
        { title: 'Chi deve a chi', text: 'Tieni la posizione aggiornata tra i dealer, così nessuno si affida alla memoria.' },
        { title: 'Voucher e prove', text: 'Allega voucher e prove ai progetti di saldo.' },
        { title: 'PDF di riepilogo', text: 'Stampa un riepilogo delle quote del dealer e un riepilogo totale per ogni dealer.' },
      ],
      steps: [
        { title: 'Registra lo scambio', text: 'Inserisci cosa è passato tra i dealer.' },
        { title: 'Allega la prova', text: 'Aggiungi il voucher o la prova al saldo.' },
        { title: 'Stampa il riepilogo', text: 'Consegna un PDF quando è il momento di regolare i conti.' },
      ],
      note: 'Disponibile dal piano Gold in su.',
    },
    'reports-exports': {
      headline: 'Stampa o esporta quando lo chiede un socio, un investitore o il commercialista.',
      summary: 'Report ed esportazioni pronti con un clic, in PDF ed Excel.',
      points: [
        { title: 'PDF ed Excel', text: 'PDF del libro mastro, PDF dei voucher ed esportazioni Excel.' },
        { title: 'Esporta i tuoi dati', text: 'Esporta clienti, trattative, pagamenti, lotti, contatti, investitori e libro mastro in Excel o CSV, su ogni piano.' },
        { title: 'Backup', text: 'Scarica un backup completo dei tuoi dati in Excel o JSON dal piano Gold in su.' },
      ],
      steps: [
        { title: 'Scegli il report', text: 'Scegli il libro mastro, un voucher o un’esportazione di dati.' },
        { title: 'Scarica o stampa', text: 'Ottieni un PDF o un foglio di calcolo.' },
        { title: 'Inoltralo', text: 'Condividilo con chi lo ha chiesto.' },
      ],
      note: 'Enterprise aggiunge report consolidati tra più filiali.',
    },
    'general-ledger': {
      headline: 'Prestiti, investimenti e un vero libro mastro a partita doppia.',
      summary: 'Per le attività più grandi che hanno bisogno di una vera contabilità accanto alla vendita dei lotti.',
      points: [
        { title: 'Libro mastro a partita doppia', text: 'Un libro mastro generale che registra entrambi i lati di ogni scrittura.' },
        { title: 'Prestiti e investimenti', text: 'Tieni traccia dei prestiti ricevuti o concessi e degli investimenti fatti.' },
        { title: 'Registri delle distinte', text: 'Conserva i registri delle distinte e importali da Excel.' },
      ],
      steps: [
        { title: 'Registra la scrittura', text: 'Registra il prestito, l’investimento o il pagamento.' },
        { title: 'Abbina le distinte', text: 'Importa i registri delle distinte da Excel e collegali.' },
        { title: 'Controlla i conti', text: 'Vedi il libro mastro ogni volta che serve al tuo commercialista.' },
      ],
      note: 'Disponibile sul piano Enterprise.',
    },
    'meta-lead-ads': {
      headline: 'I contatti di Facebook e Instagram arrivano da soli.',
      summary: 'Collega la tua Pagina Facebook e i contatti dalle tue inserzioni arrivano in Plot Ledge e vengono assegnati al tuo team.',
      points: [
        { title: 'I contatti arrivano in automatico', text: 'I contatti dalle inserzioni per lead di Facebook e Instagram vengono aggiunti e assegnati al tuo team senza copiare un foglio.' },
        { title: 'Vedi cosa porta ogni campagna', text: 'Contatti, clienti, trattative e ricavi per fonte e per campagna, per qualsiasi intervallo di date.' },
        { title: 'Costo per contatto e per cliente', text: 'Vedi la spesa pubblicitaria per campagna con costo per contatto, costo per cliente e ritorno sulla spesa pubblicitaria.' },
      ],
      steps: [
        { title: 'Collega la tua Pagina', text: 'Accedi con Facebook e scegli la Pagina e l’account pubblicitario.' },
        { title: 'I contatti arrivano', text: 'I nuovi contatti arrivano e vengono assegnati. Si possono importare anche i contatti degli ultimi 90 giorni.' },
        { title: 'Seguili fino alla trattativa', text: 'Contatta, trasforma in cliente e apri la trattativa dallo stesso contatto.' },
      ],
      note: 'La spesa pubblicitaria è in sola lettura. Plot Ledge non modifica le tue inserzioni. Disponibile dal piano Gold in su.',
    },
    'whatsapp-capture': {
      headline: 'I messaggi sul tuo numero WhatsApp diventano contatti.',
      summary: 'Chi scrive al tuo numero WhatsApp Business collegato viene aggiunto come contatto, con i suoi messaggi conservati sul contatto.',
      points: [
        { title: 'I messaggi diventano contatti', text: 'Un nuovo mittente viene aggiunto automaticamente come contatto.' },
        { title: 'La conversazione resta collegata', text: 'I suoi messaggi restano sul contatto, nella sua cronologia.' },
        { title: 'Anche Messenger e Instagram', text: 'Anche i messaggi diretti inviati alla tua Pagina collegata diventano contatti.' },
      ],
      steps: [
        { title: 'Collega il tuo numero', text: 'Collega il tuo numero WhatsApp Business.' },
        { title: 'Le persone ti scrivono', text: 'Ogni nuovo mittente compare come contatto.' },
        { title: 'Assegna e segui', text: 'Passa il contatto a un venditore e imposta il prossimo follow-up.' },
      ],
      note: 'Plot Ledge cattura i messaggi in arrivo. Non invia ancora risposte, modelli o ricevute. Disponibile dal piano Gold in su.',
    },
    'follow-up-reminders': {
      headline: 'Non perdere più un contatto per una telefonata dimenticata.',
      summary: 'Ogni contatto può avere una data di follow-up, e il sistema conta cosa è in scadenza.',
      points: [
        { title: 'Date di follow-up', text: 'Imposta il prossimo follow-up su un contatto e conserva la cronologia di ogni cambio di stato.' },
        { title: 'Un conteggio che ti trova', text: 'Un numero rosso con i follow-up di oggi e quelli scaduti compare sul menu Contatti. Un venditore vede i suoi.' },
        { title: 'Da contatto a cliente', text: 'Trasforma un contatto in cliente in un solo passaggio. I duplicati vengono trovati dal numero di telefono e si possono unire.' },
      ],
      steps: [
        { title: 'Registra la chiamata', text: 'Annota cos’è successo e imposta la data del prossimo follow-up.' },
        { title: 'Guarda il conteggio', text: 'Il menu Contatti mostra cosa è in scadenza.' },
        { title: 'Converti', text: 'Quando il contatto è pronto, trasformalo in cliente e apri la trattativa.' },
      ],
      note: 'Ogni contatto ha anche un link WhatsApp per avviare la chat. I promemoria compaiono nell’app. Avvisi email o push al responsabile non sono ancora disponibili. Disponibile dal piano Gold in su.',
    },
    'agreements-letters': {
      headline: 'Contratti di vendita e lettere, pronti da stampare.',
      summary: 'I documenti che servono a una vendita di lotti, impaginati come veri moduli commerciali.',
      points: [
        { title: 'Contratto di vendita', text: 'Una lettera di offerta e le condizioni di vendita per ogni trattativa.' },
        { title: 'Estratti e avvisi', text: 'Lettere di estratto conto, di sollecito, di inadempienza e di liberatoria.' },
        { title: 'Lettere di assegnazione', text: 'Lettere di assegnazione numerate con testo modificabile e una nota a piè di pagina per le ricevute.' },
      ],
      steps: [
        { title: 'Scegli il documento', text: 'Scegli il contratto o la lettera per la trattativa.' },
        { title: 'Controlla i dati', text: 'I tuoi dati bancari e il testo vengono dalle tue impostazioni.' },
        { title: 'Stampa o invia', text: 'Ottieni un PDF pulito con moduli e tabelle a righe.' },
      ],
      note: 'I documenti riportano la regola del no contanti e i tuoi dati bancari.',
    },
    'customer-portal': {
      headline: 'Lascia che gli acquirenti controllino da soli trattative e pagamenti.',
      summary: 'Un portale dove i tuoi clienti vedono a che punto sono, così smettono di telefonare per chiedere.',
      points: [
        { title: 'Accesso semplice', text: 'I clienti accedono con il numero del documento d’identità. Trattini, spazi e maiuscole vengono ignorati.' },
        { title: 'Le loro trattative', text: 'Vedono solo le proprie trattative.' },
        { title: 'Pagamenti e libro mastro', text: 'Vedono i propri pagamenti e il proprio libro mastro.' },
      ],
      steps: [
        { title: 'Condividi il link del portale', text: 'Dai ai clienti il tuo indirizzo.' },
        { title: 'Accedono', text: 'Usano il numero del documento d’identità.' },
        { title: 'Vedono l’ultimo aggiornamento', text: 'Ogni pagamento che registri compare per loro.' },
      ],
    },
    'roles-branches': {
      headline: 'L’accesso giusto per titolare, contabile e agente.',
      summary: 'Dai a ogni persona l’accesso che serve al suo lavoro, filiale per filiale.',
      points: [
        { title: 'Ruoli adatti a un’agenzia', text: 'Admin, contabile e venditore, con un ruolo portale per i clienti. I venditori vedono solo le proprie trattative.' },
        { title: 'Permessi per persona', text: 'Un insieme di 32 permessi con valori predefiniti per ogni ruolo, che puoi concedere o togliere a una singola persona.' },
        { title: 'Filiali', text: 'Gestisci più di una filiale, con assegnazioni e accessi che seguono la filiale.' },
      ],
      steps: [
        { title: 'Aggiungi il tuo team', text: 'Invita collaboratori e venditori.' },
        { title: 'Imposta cosa possono fare', text: 'Usa i valori predefiniti del ruolo, poi regola per i singoli.' },
        { title: 'Dividi per filiale', text: 'Aggiungi filiali se hai più di un ufficio.' },
      ],
      note: 'Solo un admin può creare o modificare un admin. I limiti sulle filiali dipendono dal tuo piano.',
    },
    'white-label-domain': {
      headline: 'Il tuo nome, i tuoi colori, il tuo dominio.',
      summary: 'Presenta Plot Ledge ai tuoi clienti come un sistema tutto tuo.',
      points: [
        { title: 'Il tuo marchio', text: 'Il nome della tua azienda, i tuoi colori e il tuo logo.' },
        { title: 'Il tuo dominio', text: 'Usa un dominio personalizzato con HTTPS e una pagina di accesso con il tuo marchio.' },
        { title: 'La tua valuta', text: 'Imposta il tuo simbolo di valuta, e ognuno vede le date nel proprio fuso orario.' },
      ],
      steps: [
        { title: 'Inviaci il tuo marchio', text: 'Applichiamo il tuo nome, i tuoi colori e il tuo logo.' },
        { title: 'Punta il tuo dominio', text: 'Ti aiutiamo a collegare il tuo dominio.' },
        { title: 'Condividi il tuo indirizzo', text: 'Collaboratori e clienti accedono dal tuo indirizzo.' },
      ],
      note: 'Il marchio viene configurato dal team di Plot Ledge. Un dominio personalizzato è un extra a Rs 5,000 al mese.',
    },
    'phone-app': {
      headline: 'Installala sul telefono da un link.',
      summary: 'Plot Ledge si installa sul telefono come un’app, senza app store.',
      points: [
        { title: 'Si installa da un link', text: 'Apri la pagina di installazione, inquadra il codice QR e tocca Installa. Su iPhone, aggiungila alla schermata Home da Safari.' },
        { title: 'Si apre in fretta', text: 'La struttura dell’app è salvata sul telefono, quindi si apre veloce anche con poco segnale.' },
        { title: 'Si aggiorna da sola', text: 'Compare un avviso quando è pronta una nuova versione.' },
      ],
      steps: [
        { title: 'Inquadra il codice', text: 'Inquadra il codice QR con la fotocamera del telefono.' },
        { title: 'Tocca Installa', text: 'Aggiungila alla schermata Home.' },
        { title: 'Accedi', text: 'Usa lo stesso account del computer.' },
      ],
      note: 'Senza connessione si apre solo l’app. I tuoi dati richiedono una connessione.',
    },
    'audit-log': {
      headline: 'Le azioni sensibili sono registrate: chi, cosa e quando.',
      summary: 'Quando cambia qualcosa di importante, puoi vedere chi l’ha fatto e quando.',
      points: [
        { title: 'Modifiche a trattative e pagamenti', text: 'Annullamenti, rimborsi, trasferimenti ed eliminazioni di trattative, pagamenti annullati e lettere di assegnazione emesse.' },
        { title: 'Accessi e impostazioni', text: 'Modifiche a ruoli e permessi, impostazioni e filiali.' },
        { title: 'Dati in entrata e in uscita', text: 'Esportazioni, importazioni e backup.' },
      ],
      steps: [
        { title: 'Lavora come al solito', text: 'Non c’è nulla da fare in più. Le azioni sensibili vengono registrate automaticamente.' },
        { title: 'Apri il registro di audit', text: 'Un admin può leggerlo in qualsiasi momento.' },
        { title: 'Trova chi ha fatto cosa', text: 'Ogni voce mostra la persona, l’azione e l’orario.' },
      ],
    },
  },
}
export default featurePages
