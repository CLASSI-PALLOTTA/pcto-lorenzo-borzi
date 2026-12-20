/*
 * Esperienze (timeline)
 * ----------------------------------------------------------------------------
 * Modifica solo i valori tra le parentesi graffe { }: la sintassi è quella JSON
 * (testi tra virgolette doppie, nessuna virgola dopo l'ultimo elemento).
 * Non cancellare la riga "window.DATI..." qui sotto né il punto e virgola finale.
 */
window.DATI = window.DATI || {};
window.DATI.esperienze = {
  "tipi": [
    { "id": "scuola", "nome": "Percorso scolastico", "icona": "graduation" },
    { "id": "pcto", "nome": "PCTO", "icona": "briefcase" },
    { "id": "erasmus", "nome": "Erasmus+", "icona": "plane" },
    { "id": "lavoro", "nome": "Lavoro", "icona": "tool" },
    { "id": "altro", "nome": "Altre esperienze", "icona": "star" }
  ],
  "esperienze": [
    {
      "id": "fsl-marconi-pieralisi",
      "segnaposto": false,
      "tipo": "pcto",
      "titolo": "Formazione Scuola-Lavoro — Assistente tecnico informatico",
      "organizzazione": "IIS Marconi-Pieralisi, reparto informatico",
      "luogo": "Jesi (AN)",
      "inizio": "2026-05",
      "fine": "2026-09",
      "descrizione": "Ho svolto la Formazione Scuola-Lavoro nel reparto informatico della mia scuola, che si occupa della manutenzione dei computer e della preparazione dei laboratori, in due periodi: dal 18 al 30 maggio e dal 7 al 18 settembre 2026. Ho lavorato con tre tecnici informatici e altri due studenti, in un clima cordiale e collaborativo: i tecnici mi hanno spiegato i compiti passo per passo e mi hanno aiutato ogni volta che serviva. Come tutor aziendale avevo un professore, che insieme ai tecnici mi assegnava le mansioni. All'inizio alcune procedure erano nuove per me, come installare le immagini disco e montare correttamente gli hard disk; seguendo le loro istruzioni e chiedendo quando non ero sicuro, con la pratica sono diventato più sicuro e autonomo. Le mansioni erano soprattutto pratiche e fisiche, quindi non ho avuto occasione di applicare i concetti studiati a lezione. L'esperienza mi ha fatto scoprire che mi piacciono le attività pratiche e mi ha fatto pensare a un futuro lavoro nel campo dell'hardware.",
      "attivita": [
        "Aggiornamento dei computer della scuola, anche a Windows 11 (circa un'ora e mezza per ogni PC)",
        "Installazione e configurazione di software",
        "Montaggio di PC e monitor e preparazione dei laboratori per le lezioni",
        "Riordino dei cavi e dell'attrezzatura informatica",
        "Spostamento e organizzazione di apparecchiature e materiali"
      ],
      "competenze": [
        "Manutenzione di hardware e software",
        "Installazione di software con chiavetta USB, Windows Update e Visual Studio Installer",
        "Gestione del tempo",
        "Lavoro in squadra",
        "Autonomia"
      ],
      "allegati": [
        {
          "titolo": "Presentazione delle esperienze di Formazione Scuola-Lavoro ed Erasmus+ (in inglese)",
          "file": "documenti/esperienze/Borzi_Lorenzo_FSL_Erasmus_presentazione.pdf",
          "descrizione": "Presentazione preparata per inglese, 21 slide"
        }
      ]
    },
    {
      "id": "erasmus-fix-me-malaga",
      "segnaposto": false,
      "tipo": "erasmus",
      "titolo": "Erasmus+ — Assistente in un laboratorio di riparazioni elettroniche",
      "organizzazione": "FIX ME Málaga",
      "luogo": "Málaga, Spagna",
      "inizio": "2026-06",
      "fine": "2026-06",
      "descrizione": "Con il progetto Erasmus+ ho lavorato da FIX ME Málaga, un piccolo negozio con laboratorio che ripara computer, console, televisori e altri dispositivi elettronici e vende accessori. Lo staff era formato da tre tecnici e una commessa, e lavoravo cinque giorni a settimana, circa sei ore al giorno, comunicando in spagnolo, inglese e italiano. Il mio ruolo era soprattutto aiutare i tecnici: le attività più semplici, come pulire console e componenti dei PC, le svolgevo da solo, mentre per le riparazioni più difficili lavoravo con loro, che mi hanno mostrato per esempio come smontare e rimontare una PS5. I tecnici erano anche i miei tutor aziendali e mi confrontavo spesso con loro. Anche qui le mansioni erano pratiche, senza occasioni di applicare la teoria studiata a scuola. L'alloggio era lontano e ogni giorno facevo circa 45 minuti di autobus all'andata e altrettanti al ritorno, quindi ho dovuto organizzare bene il mio tempo. L'esperienza mi ha fatto scoprire l'interesse per la riparazione di dispositivi elettronici e mi ha fatto considerare questo settore come possibile lavoro futuro.",
      "attivita": [
        "Pulizia di console PS5 e PC",
        "Smontaggio e rimontaggio di console PS5, PC e portatili",
        "Supporto ai tecnici nelle riparazioni di PC, portatili e console",
        "Collaudo dei dispositivi dopo la riparazione",
        "Spostamento di materiali tra negozio e laboratorio e riordino degli attrezzi"
      ],
      "competenze": [
        "Riparazione e manutenzione di dispositivi elettronici",
        "Uso di cacciaviti, attrezzi di base e multimetro",
        "Comunicazione in spagnolo, inglese e italiano",
        "Gestione del tempo",
        "Lavoro in squadra"
      ],
      "allegati": [
        {
          "titolo": "Presentazione delle esperienze di Formazione Scuola-Lavoro ed Erasmus+ (in inglese)",
          "file": "documenti/esperienze/Borzi_Lorenzo_FSL_Erasmus_presentazione.pdf",
          "descrizione": "Presentazione preparata per inglese, 21 slide"
        }
      ]
    }
  ]
};
