/*
 * Progetti (pagine Progetti e dettaglio progetto)
 * ----------------------------------------------------------------------------
 * Modifica solo i valori tra le parentesi graffe { }: la sintassi è quella JSON
 * (testi tra virgolette doppie, nessuna virgola dopo l'ultimo elemento).
 * Non cancellare la riga "window.DATI..." qui sotto né il punto e virgola finale.
 */
window.DATI = window.DATI || {};
window.DATI.progetti = {
  "progetti": [
    {
      "id": "the-way-of-the-warrior",
      "segnaposto": false,
      "inEvidenza": true,
      "titolo": "The Way Of The Warrior",
      "anno": 2025,
      "categoria": "Progetto scolastico",
      "periodo": "Aprile 2025 (a.s. 2024-25)",
      "contesto": "Informatica, classe 3ª",
      "ruolo": "Sviluppo in coppia con Giovanni Fabrizi",
      "sintesi": "Videogioco d'azione 2D a piattaforme in C# e Windows Forms: un samurai affronta ondate di nemici e, dopo averne sconfitti dieci, un boss finale.",
      "descrizione": [
        "The Way Of The Warrior è un videogioco d'azione 2D a piattaforme che ho sviluppato in C# con Windows Forms durante il terzo anno, lavorando in coppia con il compagno di classe Giovanni Fabrizi. Il giocatore controlla un samurai armato di spada: si muove con A e D, salta con la barra spaziatrice, attacca con il tasto sinistro del mouse e mette in pausa con Esc.",
        "I nemici compaiono a intervalli casuali da destra o da sinistra e inseguono il personaggio. Ognuno va colpito più volte prima di essere sconfitto. Dopo dieci nemici arriva il boss finale: sconfiggerlo significa vincere la partita. Se invece la barra della vita si esaurisce, il gioco mostra quanti nemici sono stati sconfitti e torna al menu iniziale. Durante la partita compaiono a caso due pozioni: una restituisce parte della vita, l'altra aumenta la velocità per dieci secondi.",
        "Il gioco non usa un motore grafico: gravità, salto, collisioni con le piattaforme, colpi e animazioni sono scritti a mano. Ogni animazione è una sequenza di immagini gestita da timer, con le versioni specchiate per le due direzioni, e l'attacco usa una hitbox invisibile posizionata davanti al personaggio. Completano il progetto il menu iniziale, la schermata delle istruzioni e il menu di pausa."
      ],
      "obiettivi": [
        "Realizzare un videogioco completo e giocabile in C# con Windows Forms",
        "Gestire fisica di base (gravità, salto, piattaforme) e collisioni senza un motore grafico",
        "Coordinare più timer per animazioni, movimento dei nemici e generazione casuale di nemici e pozioni"
      ],
      "risultati": "Il gioco è completo: menu, istruzioni, pausa, dieci nemici, boss finale, pozioni e schermata di fine partita. Con questo progetto ho imparato a usare C# in ambiti diversi: cambiare le immagini per creare le animazioni, gestire le interazioni con gli elementi grafici e collegare più form tra loro tramite tasti e pulsanti.",
      "tecnologie": ["C#", ".NET Framework", "Windows Forms", "Visual Studio"],
      "copertina": {
        "src": "immagini/progetti/the-way-of-the-warrior-gioco.jpg",
        "alt": "Schermata di gioco di The Way Of The Warrior: il samurai su un livello a piattaforme mentre un nemico si avvicina"
      },
      "immagini": [
        {
          "src": "immagini/progetti/the-way-of-the-warrior-menu.jpg",
          "alt": "Menu iniziale di The Way Of The Warrior con il logo e il pulsante Inizia partita",
          "didascalia": "Il menu iniziale, con i pulsanti per iniziare la partita, leggere le istruzioni e uscire."
        },
        {
          "src": "immagini/progetti/the-way-of-the-warrior-gioco.jpg",
          "alt": "Schermata di gioco con il samurai, un nemico, il contatore dei nemici sconfitti e la barra della vita",
          "didascalia": "Una partita in corso: il contatore dei nemici sconfitti in alto e la barra della vita in basso."
        }
      ]
    },
    {
      "id": "the-last-extension",
      "segnaposto": false,
      "inEvidenza": true,
      "titolo": "The Last Extension",
      "anno": 2026,
      "categoria": "Progetto personale",
      "periodo": "Ottobre 2026",
      "contesto": "Progetto personale nel tempo libero",
      "ruolo": "Ideazione, storia, direzione e test; codice scritto da Claude (vibe coding)",
      "sintesi": "Gioco horror psicologico in prima persona realizzato con Godot Engine: un turno di notte in una vecchia centrale telefonica, dove in fondo al corridoio compare una porta che il giorno prima non c'era.",
      "descrizione": [
        "The Last Extension è un horror psicologico in prima persona. Il giocatore fa il turno di notte in una vecchia centrale telefonica, all'interno 207: le linee sono mute e i corridoi vuoti, finché in fondo al corridoio compare una porta che il giorno prima non c'era. Una partita dura tra mezz'ora e un'ora.",
        "L'ho realizzato con Godot Engine in vibe coding: il codice è stato scritto da Claude, un assistente di intelligenza artificiale. Io ho ideato il gioco, scritto la storia e guidato lo sviluppo passo per passo, descrivendo cosa volevo ottenere, provando ogni versione e chiedendo le correzioni. Il codice è in GDScript, diviso in script per giocatore, livelli, oggetti, eventi della storia, interfaccia e audio.",
        "Quasi tutto è generato da codice: le texture e gran parte dei suoni (suonerie, ronzio dei neon, fruscio delle linee, vento) vengono prodotti da uno script Python scritto apposta, e anche i personaggi sono costruiti e animati via codice. Solo alcuni effetti sonori vengono da Kenney, con licenza libera CC0.",
        "Il gioco ha salvataggio automatico, obiettivo sempre visibile, lingua italiana e inglese, cinque livelli di qualità grafica (da Bassissima per i PC più deboli a Ultra con illuminazione globale) e impostazioni per luminosità, volume, sensibilità del mouse e schermo intero. Il progetto è versionato con Git su un repository GitHub privato."
      ],
      "obiettivi": [
        "Realizzare un gioco 3D completo, dall'idea alla versione esportata per Windows",
        "Costruire un'atmosfera horror con luci, suoni e regia degli eventi",
        "Usare l'intelligenza artificiale come strumento di sviluppo mantenendo il controllo su idea, storia e risultato"
      ],
      "risultati": "La versione 1.0.0 è completa e si avvia con un doppio clic su Windows 10 e 11, senza installazione. Comprende storia completa, menu, impostazioni, salvataggi, traduzione inglese e preset grafici per PC di potenza diversa.",
      "tecnologie": ["Godot Engine 4", "GDScript", "Python", "Claude (IA)", "Git", "GitHub"],
      "copertina": {
        "src": "immagini/progetti/the-last-extension-porta.jpg",
        "alt": "Corridoio della centrale telefonica con una porta in fondo da cui filtra una luce rossa"
      },
      "immagini": [
        {
          "src": "immagini/progetti/the-last-extension-menu.jpg",
          "alt": "Menu principale di The Last Extension sullo sfondo di un lungo corridoio",
          "didascalia": "Il menu principale."
        },
        {
          "src": "immagini/progetti/the-last-extension-corridoio.jpg",
          "alt": "Corridoio illuminato dai neon con bacheca, schedario e orologio marcatempo",
          "didascalia": "Il corridoio della centrale, con il marcatempo."
        },
        {
          "src": "immagini/progetti/the-last-extension-centralino.jpg",
          "alt": "Stanza buia con una scrivania illuminata da una lampada e il quadro del centralino",
          "didascalia": "La sala del centralino."
        },
        {
          "src": "immagini/progetti/the-last-extension-corridoio-buio.jpg",
          "alt": "Corridoio in penombra con la porta Equipment Room e una luce rossa in fondo",
          "didascalia": "Lo stesso corridoio, più buio."
        },
        {
          "src": "immagini/progetti/the-last-extension-porta.jpg",
          "alt": "Corridoio con una porta in fondo da cui filtra una luce rossa",
          "didascalia": "La porta che ieri non c'era."
        }
      ],
      "link": [
        { "etichetta": "Scarica su itch.io", "url": "https://bborizz.itch.io/the-last-extension" }
      ]
    },
    {
      "id": "chroma",
      "segnaposto": false,
      "inEvidenza": true,
      "titolo": "CHROMA",
      "anno": 2026,
      "categoria": "Progetto personale",
      "periodo": "Novembre – dicembre 2026",
      "contesto": "Progetto personale nel tempo libero",
      "ruolo": "Idea, progettazione, direzione e test; codice scritto da Claude (vibe coding)",
      "sintesi": "Web app con otto giochi interattivi che esplorano come una persona percepisce i colori e spiegano in modo chiaro che cosa è stato osservato nelle risposte. Nata dopo che un mio compagno di classe ha scoperto di poter essere daltonico.",
      "descrizione": [
        "L'idea di CHROMA è nata quando un mio compagno di classe ha scoperto di poter essere daltonico. Ho pensato a uno strumento semplice e piacevole da usare, che aiutasse a capire come si percepiscono i colori e spiegasse il daltonismo senza linguaggio tecnico.",
        "L'ho realizzato in vibe coding: il codice è stato scritto da Claude, un assistente di intelligenza artificiale. Io ho avuto l'idea, deciso funzioni e aspetto dell'app, guidato lo sviluppo e provato ogni versione chiedendo le correzioni.",
        "L'app propone otto giochi: Hidden Number, Find the Odd One, Color Order, Color Match, Same or Different, Real Life Colors, Color Memory e Color Pairs. Ogni gioco osserva un aspetto diverso della visione dei colori, e le coppie di colori rosso-verde e blu-giallo sono costruite sulle linee di confusione del modello di Brettel, Viénot e Mollon (1997). Un motore di analisi confronta le risposte con diversi modelli di osservatore e costruisce un profilo che separa sempre i dati osservati dalle interpretazioni.",
        "Ci sono anche una sezione che spiega come nasce il colore e simula le diverse forme di daltonismo, i progressi con statistiche, grafici e traguardi, una modalità di allenamento e un Privacy Center. Tutti i dati restano sul dispositivo: non servono account, server o invio di informazioni. CHROMA non è un dispositivo medico e non sostituisce un test clinico."
      ],
      "obiettivi": [
        "Aiutare chi ha dubbi sulla propria visione dei colori a capirla meglio, in modo semplice e senza ansia",
        "Spiegare il daltonismo con giochi, simulazioni e testi chiari",
        "Rispettare la privacy: nessun account e nessun dato inviato fuori dal dispositivo"
      ],
      "risultati": "La versione 2.0 è completa: otto giochi, profilo, progressi, allenamento e Privacy Center. Il codice è verificato da 87 test automatici e da un test in un browser reale, e l'app si può usare anche offline come singolo file HTML.",
      "tecnologie": ["React", "TypeScript", "Vite", "Vitest", "Playwright", "Claude (IA)"],
      "copertina": {
        "src": "immagini/progetti/chroma-giochi.png",
        "alt": "Pagina dei giochi di CHROMA con le schede colorate di Hidden Number e Find the Odd One"
      },
      "immagini": [
        {
          "src": "immagini/progetti/chroma-giochi.png",
          "alt": "Pagina Gioca di CHROMA con il titolo Otto modi di guardare il colore e le schede dei giochi",
          "didascalia": "La scelta dei giochi: ognuno osserva un aspetto diverso della visione dei colori."
        },
        {
          "src": "immagini/progetti/chroma-hidden-number.png",
          "alt": "Scheda del gioco Hidden Number con durata, numero di prove e istruzioni",
          "didascalia": "Hidden Number: istruzioni e consigli per preparare lo schermo prima di giocare."
        },
        {
          "src": "immagini/progetti/chroma-scopri.png",
          "alt": "Sezione Scopri con il grafico delle curve di risposta dei coni S, M e L",
          "didascalia": "La sezione Scopri spiega come nasce il colore a partire dai tre tipi di coni."
        }
      ],
      "link": [
        { "etichetta": "Prova CHROMA", "url": "documenti/progetti/CHROMA.html" }
      ]
    },
    {
      "id": "boost",
      "segnaposto": false,
      "inEvidenza": true,
      "titolo": "Boost",
      "anno": 2026,
      "categoria": "Hackathon",
      "periodo": "17-18 dicembre 2026 (24 ore)",
      "contesto": "Hackathon InnovaYoung all'IIS Volterra Elia di Ancona: 2° posto",
      "ruolo": "Squadra CLAUDERS, sei studenti. Mi sono occupato della pagina in cui il candidato svolge il test e della versione per PC",
      "sintesi": "Piattaforma green per selezionare il personale con prove pratiche a tempo invece dei CV: il candidato ferma il video di un lavoro vero nell'istante dell'errore o esplora una scena e risponde toccando gli oggetti. Secondo posto all'Hackathon InnovaYoung.",
      "descrizione": [
        "In 24 ore, con la squadra CLAUDERS (sei studenti dell'IIS Marconi-Pieralisi di Jesi), dovevamo ideare una piattaforma per rivoluzionare la selezione del personale con escape room virtuali, prove tecniche e sfide interattive, in qualsiasi settore ma senza privilegiare l'informatica. Oltre al prototipo funzionante bisognava presentare la startup: modello di business, piano economico e pitch, davanti a una giuria tecnica e a una di business. All'asta iniziale ci è stata assegnata l'identità green.",
        "Boost parte da un'idea semplice: le competenze si dimostrano, non si dichiarano. Il datore di lavoro crea una posizione e manda un link, il candidato svolge il test dal telefono senza installare nulla e il datore riceve una classifica. Le prove sono pensate per i mestieri pratici: nella più originale il candidato guarda il video di un lavoro vero, come uno squat o un cablaggio, e lo mette in pausa nell'istante esatto dell'errore. Nei quiz a scene esplora un ambiente, per esempio il bancone di un bar, e risponde toccando gli oggetti. Chi supera un test ottiene un Boost, un certificato verificabile che vale anche per candidarsi ad altre aziende senza rifare la prova.",
        "L'identità green è entrata nel progetto, non solo nella presentazione: i server sono pensati per funzionare a energia solare con batteria e passare a un cloud rinnovabile quando il sole non basta, ogni test mostra quanta CO₂ è costato e all'iscrizione le aziende vengono filtrate in base al codice ATECO, escludendo i settori ad alto impatto ambientale.",
        "Io mi sono occupato della pagina in cui il candidato svolge il test: il timer deciso dal server, che non si aggira cambiando l'orologio del telefono; il salvataggio delle risposte, che non si perdono ricaricando la pagina; la domanda \"ferma il video sull'errore\" e la pagina finale con il certificato. Ho curato anche la versione per PC accanto a quella per telefono, il tema chiaro e scuro e alcuni elementi di gioco del test."
      ],
      "obiettivi": [
        "Costruire in 24 ore un prototipo funzionante, non solo un'idea",
        "Valutare le competenze pratiche con prove interattive invece che con CV e colloqui",
        "Rendere il test affidabile anche da telefono: tempo controllato dal server, risposte che non si perdono, soluzioni mai inviate al browser"
      ],
      "risultati": "Secondo posto all'Hackathon InnovaYoung. Abbiamo consegnato il prototipo funzionante, i mockup dell'interfaccia, il business plan e il pitch, presentati in quindici minuti tra parte business, parte tecnica e domande della giuria. Ho imparato a lavorare in squadra sotto pressione e a usare piattaforme nuove per me, come Docker.",
      "tecnologie": ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "Supabase", "Docker"],
      "copertina": {
        "src": "immagini/progetti/boost-home.jpg",
        "alt": "Pagina iniziale di Boost con il titolo Le competenze si dimostrano, non si dichiarano e i pulsanti per aziende e candidati"
      },
      "immagini": [
        {
          "src": "immagini/progetti/boost-quiz-scena.jpg",
          "alt": "Quiz a scene Bartending Base: il bancone di un bar disegnato con gli oggetti da toccare, il timer e i pallini delle domande",
          "didascalia": "Quiz a scene: il candidato esplora il bancone di un bar e risponde toccando gli oggetti."
        },
        {
          "src": "immagini/progetti/boost-domanda.jpg",
          "alt": "Domanda a scelta multipla sulla dose di caffè per un espresso, con il timer e l'omino sulla barra delle risposte",
          "didascalia": "Una domanda a scelta multipla: in alto il timer e l'omino che avanza a ogni risposta."
        },
        {
          "src": "immagini/progetti/boost-certificato.jpg",
          "alt": "Certificato di competenza per la prova Bartending Base con punteggio, tempo impiegato, data di rilascio e codice di verifica",
          "didascalia": "Il certificato che si ottiene superando il test, con il codice per verificarlo."
        }
      ]
    }
  ]
};
