/* Italian (it) localization overlay for all 52 taxonomy topics. */
(() => {
  "use strict";
  const TAIL = " Questa pagina inquadra l'argomento nel suo contesto e presenta i termini correlati e i punti chiave per approfondire. Per decisioni tecniche, legali o finanziarie, consulta sempre la documentazione ufficiale e fonti specialistiche.";
  const GROUPS = {
    "Core concepts": "Concetti fondamentali",
    "Companies & brands": "Aziende e marchi",
    "Hardware & devices": "Hardware e dispositivi",
    "Support & compatibility": "Supporto e compatibilità",
    "Software by use": "Software per utilizzo",
    "Systems & editions": "Sistemi ed edizioni",
    "Artificial intelligence": "Intelligenza artificiale",
    "Economics & markets": "Economia e mercati",
    "Natural sciences": "Scienze naturali",
    "Education & disciplines": "Istruzione e discipline",
    "Geography & places": "Geografia e luoghi",
    "Industry & products": "Industria e prodotti",
    "Sports & entertainment": "Sport e intrattenimento"
  };
  const BY_ID = {
    "scientific-terminology": ["Terminologia scientifica", "Termini utilizzati per descrivere fenomeni, principi e processi nelle diverse discipline scientifiche.", "Concetti fondamentali"],
    "technical-concepts": ["Concetti tecnici", "Nozioni che spiegano il funzionamento dei sistemi digitali, dei dispositivi e dei servizi informatici.", "Concetti fondamentali"],
    "economic-terms": ["Termini economici", "Concetti utili per comprendere mercati, produzione, prezzi e politiche economiche.", "Concetti fondamentali"],
    "legal-concepts": ["Concetti giuridici", "Panoramica introduttiva di principi e termini legali; per interpretazioni vincolanti fa fede la normativa vigente.", "Concetti fondamentali"],
    "samsung": ["Samsung", "Azienda tecnologica focalizzata su elettronica, dispositivi e servizi digitali.", "Aziende e marchi"],
    "apple": ["Apple", "Azienda tecnologica che sviluppa dispositivi, software e servizi digitali in un ecosistema integrato.", "Aziende e marchi"],
    "hp": ["HP", "Marchio tecnologico noto per computer, soluzioni di stampa e sistemi per il lavoro.", "Aziende e marchi"],
    "microsoft": ["Microsoft", "Azienda specializzata in software, servizi cloud e dispositivi, nota in particolare per Windows.", "Aziende e marchi"],
    "cpu-processor": ["Processore CPU", "Unità che esegue le istruzioni ed elabora i dati nei computer e nei dispositivi digitali.", "Hardware e dispositivi"],
    "computer-printer": ["Stampante", "Dispositivo che produce copie cartacee a partire da documenti digitali o immagini.", "Hardware e dispositivi"],
    "scanner": ["Scanner", "Dispositivo che acquisisce digitalmente documenti cartacei o fotografie per l'archiviazione e l'elaborazione.", "Hardware e dispositivi"],
    "router": ["Router", "Dispositivo che instrada il traffico di dati tra reti e terminali connessi.", "Hardware e dispositivi"],
    "printer-drivers": ["Driver di stampa", "Software che consente al sistema operativo di comunicare con la stampante e inviare i lavori di stampa.", "Supporto e compatibilità"],
    "audio-drivers": ["Driver audio", "Componenti software che permettono al sistema operativo di gestire l'hardware audio e la riproduzione sonora.", "Supporto e compatibilità"],
    "network-drivers": ["Driver di rete", "Consentono al sistema operativo di controllare le schede di rete e le comunicazioni cablate o wireless.", "Supporto e compatibilità"],
    "firmware": ["Firmware", "Software di basso livello che gestisce le funzioni essenziali all'interno dei dispositivi elettronici.", "Supporto e compatibilità"],
    "design-software": ["Software di progettazione", "Applicazioni per creare grafiche, impaginazioni e contenuti multimediali pronti per la pubblicazione.", "Software per utilizzo"],
    "photo-editing": ["Fotoritocco", "Strumenti per ritoccare immagini, migliorare la qualità e gestire colori, livelli e formati di esportazione.", "Software per utilizzo"],
    "video-editing": ["Montaggio video", "Software per tagliare e unire clip, elaborare l'audio e aggiungere effetti e titoli.", "Software per utilizzo"],
    "developer-tools": ["Strumenti per sviluppatori", "Ambienti e utilità per scrivere, testare, gestire e monitorare il software.", "Software per utilizzo"],
    "windows-11": ["Windows 11", "Sistema operativo desktop caratterizzato da diverse edizioni, requisiti hardware e aggiornamenti regolari.", "Sistemi ed edizioni"],
    "macos": ["macOS", "Sistema operativo di Apple per computer Mac con stretta integrazione tra hardware e software.", "Sistemi ed edizioni"],
    "linux": ["Linux", "Famiglia di sistemi operativi basata sul kernel Linux con un'ampia varietà di distribuzioni.", "Sistemi ed edizioni"],
    "android-ios": ["Android e iOS", "I due principali sistemi operativi mobili, ciascuno con il proprio ecosistema di app, aggiornamenti e funzionalità.", "Sistemi ed edizioni"],
    "artificial-intelligence": ["Intelligenza artificiale", "Disciplina dedicata allo sviluppo di sistemi in grado di svolgere compiti associati alle capacità cognitive umane.", "Intelligenza artificiale"],
    "machine-learning": ["Apprendimento automatico", "Sottocampo dell'IA in cui i modelli apprendono schemi dai dati per eseguire compiti specifici.", "Intelligenza artificiale"],
    "cloud-computing": ["Cloud computing", "Fornitura su richiesta di potenza di calcolo, archiviazione e risorse di rete tramite Internet.", "Intelligenza artificiale"],
    "cybersecurity": ["Sicurezza informatica", "Pratiche e tecnologie dedicate alla protezione di sistemi, reti e dati dalle minacce digitali.", "Intelligenza artificiale"],
    "economic-inflation": ["Inflazione", "Aumento generalizzato e persistente del livello dei prezzi nel corso del tempo.", "Economia e mercati"],
    "currency-exchange": ["Tasso di cambio", "Valore di una valuta rispetto a un'altra, influenzato da fattori economici e di mercato.", "Economia e mercati"],
    "stocks": ["Azioni", "Titoli finanziari che rappresentano una quota di proprietà in una società secondo il quadro giuridico vigente.", "Economia e mercati"],
    "accounting": ["Contabilità", "Sistema per registrare, classificare, riepilogare e rendicontare le operazioni finanziarie.", "Economia e mercati"],
    "physics": ["Fisica", "Studio della materia, dell'energia, del moto, delle forze e delle leggi che regolano i fenomeni naturali.", "Scienze naturali"],
    "chemistry": ["Chimica", "Studio della struttura, delle proprietà e delle trasformazioni della materia e delle sue reazioni.", "Scienze naturali"],
    "biology": ["Biologia", "Studio degli organismi viventi, della loro struttura, funzioni, evoluzione e habitat.", "Scienze naturali"],
    "astronomy": ["Astronomia", "Studio dei corpi celesti, dello spazio e dei fenomeni al di fuori dell'atmosfera terrestre.", "Scienze naturali"],
    "university-majors": ["Corsi di laurea", "Indirizzi accademici offerti dalle università attraverso diversi percorsi e titoli di studio.", "Istruzione e discipline"],
    "academic-degrees": ["Titoli accademici", "Qualifiche universitarie conferite al completamento di un programma di studi strutturato.", "Istruzione e discipline"],
    "scientific-method": ["Metodo scientifico", "Approccio sistematico basato su formulazione di domande, ipotesi, verifica sperimentale e analisi dei risultati.", "Istruzione e discipline"],
    "inventions": ["Invenzioni", "Nuove soluzioni, strumenti o processi concepiti per risolvere un problema o svolgere una specifica funzione.", "Istruzione e discipline"],
    "countries-capitals": ["Paesi e capitali", "Panoramica degli Stati, delle relative capitali, posizioni e caratteristiche geografiche.", "Geografia e luoghi"],
    "continents": ["Continenti", "Grandi masse terrestri della Terra, la cui suddivisione può variare in base al modello geografico.", "Geografia e luoghi"],
    "oceans-seas": ["Oceani e mari", "Bacini di acqua salata distinti per estensione, profondità e caratteristiche geografiche.", "Geografia e luoghi"],
    "rivers": ["Fiumi e corsi d'acqua", "Corsi d'acqua naturali continentali fondamentali per gli ecosistemi e gli insediamenti umani.", "Geografia e luoghi"],
    "3d-printing": ["Stampa 3D", "Processo produttivo che realizza oggetti strato dopo strato partendo da modelli digitali.", "Industria e prodotti"],
    "raw-materials": ["Materie prime", "Materiali di base impiegati nei processi di lavorazione e produzione per ottenere altri beni.", "Industria e prodotti"],
    "industrial-machines": ["Macchinari industriali", "Impianti utilizzati per produrre, sagomare, assemblare e movimentare materiali.", "Industria e prodotti"],
    "technical-specifications": ["Specifiche tecniche", "Informazioni sulle caratteristiche, prestazioni e requisiti d'uso di un prodotto o dispositivo.", "Industria e prodotti"],
    "olympic-sports": ["Sport olimpici", "Panoramica delle discipline presenti nel programma olimpico, delle gare e delle regole essenziali.", "Sport e intrattenimento"],
    "football-rules": ["Regole del calcio", "Introduzione alle norme generali del calcio, all'arbitraggio e allo svolgimento delle partite.", "Sport e intrattenimento"],
    "sports-equipment": ["Attrezzatura sportiva", "Equipaggiamento per allenamento e competizione, adatto alla singola disciplina e al livello tecnico.", "Sport e intrattenimento"],
    "video-games": ["Videogiochi", "Giochi interattivi per computer, console, dispositivi mobili o piattaforme cloud.", "Sport e intrattenimento"]
  };
  const payload = Object.freeze({
    groups: Object.freeze(GROUPS),
    byId: Object.freeze(Object.fromEntries(
      Object.entries(BY_ID).map(([id, [title, summary, group]]) => [
        id,
        Object.freeze({ title, summary, group, content: summary + TAIL })
      ])
    ))
  });
  window.FUNCTIVO_TAXONOMY_IT = payload;
  if (Array.isArray(window.FUNCTIVO_TAXONOMY?.topics)) {
    for (const topic of window.FUNCTIVO_TAXONOMY.topics) {
      const it = payload.byId[topic.id];
      if (it) {
        topic.titleIt = it.title;
        topic.summaryIt = it.summary;
        topic.groupIt = it.group;
        topic.contentIt = it.content;
      }
    }
  }
})();
