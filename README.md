# Portfolio — Lorenzo Borzì

Sito portfolio personale statico (HTML, CSS e JavaScript vanilla, senza framework, backend o database).
Sito online: https://classi-pallotta.github.io/pcto-lorenzo-borzi/
Tutti i contenuti sono nei file della cartella `data/` (scritti in formato JSON); documenti e immagini sono in `documenti/` e `immagini/`.

---

## 1. Aprire il sito

**Basta un doppio clic su `index.html`.** Non serve installare nulla né avviare un server:
il sito funziona aprendolo dal disco, da una chiavetta USB oppure pubblicato online.

---

## 2. Struttura delle cartelle

```
├── index.html            Home
├── chi-sono.html         Profilo, formazione, competenze, obiettivi, CV
├── progetti.html         Archivio progetti con ricerca e filtri
├── progetto.html         Scheda di dettaglio (progetto.html?id=...)
├── certificazioni.html   Certificazioni ufficiali (PDF)
├── attestati.html        Attestati di corsi e competizioni (foto)
├── esperienze.html       Timeline (scuola, PCTO, Erasmus+, lavoro)
├── 404.html              Pagina "non trovata"
├── data/                 ← CONTENUTI DA MODIFICARE
│   ├── sito.js               impostazioni generali
│   ├── profilo.js            dati personali, contatti, CV, formazione, competenze, obiettivi
│   ├── progetti.js
│   ├── certificazioni.js
│   ├── attestati.js
│   └── esperienze.js
├── documenti/            ← PDF e foto (cv/, certificazioni/, attestati/, esperienze/, progetti/)
├── immagini/             ← immagini (progetti/, favicon.svg)
├── docs/                 documentazione del progetto (verbali di riunione)
├── css/
│   ├── variables.css         font e variabili (colori, misure, tema chiaro/scuro)
│   ├── layout.css            layout, componenti e pagine
│   └── fonts/                Manrope e Inter (ospitati nel sito, nessuna richiesta a Google)
└── src/
    ├── app.js                punto di ingresso comune (caricato per ultimo)
    ├── modules/              componenti riutilizzabili (layout, tema, filtri, card, PDF…)
    └── pages/                logica di ogni pagina
```

---

## 3. Inserire i contenuti reali

### Come sono fatti i file di dati
Ogni file in `data/` ha questa forma:

```js
window.DATI = window.DATI || {};
window.DATI.progetti = {
  "progetti": [ … ]
};
```

Tutto ciò che sta tra la prima `{` e l'ultima `};` è **JSON normale**: è l'unica parte da modificare.
Le righe con `window.DATI` e il `;` finale vanno lasciati come sono: servono a far funzionare il sito
anche con il doppio clic (il browser non permette di leggere file `.json` aperti dal disco).

### Segnaposto
Tutto ciò che va ancora compilato è **scritto tra parentesi quadre**, ad esempio `"[Nome dell'istituto]"`.
Il sito evidenzia questi testi con un riquadro tratteggiato, così si vede subito cosa manca.
Le voci di esempio hanno anche `"segnaposto": true` e mostrano il badge **Segnaposto**.

Quando sostituisci una voce di esempio con una reale:
1. scrivi i testi veri, **senza** parentesi quadre;
2. imposta `"segnaposto": false` (oppure elimina la riga).

Quando tutti i contenuti saranno reali, in `data/sito.js` imposta `"mostraSegnaposto": false`:
le voci di esempio rimaste verranno nascoste automaticamente.

### Cosa modificare, file per file

| File | Contenuto |
|------|-----------|
| `data/sito.js` | Data di ultimo aggiornamento, testo del footer, visibilità dei segnaposto |
| `data/profilo.js` | Ruolo, introduzione, biografia, foto, dati principali, **contatti**, **CV**, formazione, competenze, lingue, obiettivi, interessi |
| `data/progetti.js` | Elenco progetti |
| `data/certificazioni.js` | Elenco attestati |
| `data/esperienze.js` | Elenco esperienze e tipi (scuola, PCTO, Erasmus+, lavoro, altro) |

**Contatti:** in `profilo.js`, sotto `contatti`, compila solo i campi che vuoi mostrare
(`email`, `telefono`, `linkedin`, `github`, `sitoWeb`). I campi vuoti non vengono mostrati,
così nel sito non compaiono link non funzionanti.
Per LinkedIn, GitHub e sito web usa l'indirizzo completo (`https://...`).

**Foto profilo:** copia la foto in `immagini/profilo/` (formato orizzontale 4:3, ad es. 1200×900 px)
e aggiorna `foto.src` e `foto.alt` in `profilo.js`.

### Aggiungere un progetto
Copia un blocco in `data/progetti.js` e modificalo. I campi principali:

```json
{
  "id": "nome-progetto",              // univoco, senza spazi: diventa progetto.html?id=nome-progetto
  "inEvidenza": true,                 // mostrato in Home
  "titolo": "…",
  "anno": 2026,                       // numero: usato per il filtro per anno
  "categoria": "Progetto scolastico", // i filtri si creano automaticamente dalle categorie usate
  "periodo": "…", "contesto": "…", "ruolo": "…",
  "sintesi": "…",                     // testo breve per la card
  "descrizione": ["paragrafo 1", "paragrafo 2"],
  "obiettivi": ["…", "…"],
  "risultati": "…",
  "tecnologie": ["…", "…"],
  "copertina": { "src": "immagini/progetti/…", "alt": "…" },
  "immagini": [{ "src": "…", "alt": "…", "didascalia": "…" }],
  "allegati": [{ "titolo": "…", "file": "documenti/progetti/….pdf", "descrizione": "…" }],
  "link": [{ "etichetta": "Codice sorgente", "url": "https://…" }]
}
```
(I commenti `//` servono solo da spiegazione: non vanno scritti nel file.)

### Documenti PDF
1. Copia il PDF nella cartella giusta (`documenti/cv/`, `documenti/certificazioni/`, `documenti/progetti/`).
2. Indica il percorso nel campo `file`, ad esempio `"documenti/certificazioni/inglese-b2.pdf"`.
3. Se il campo `file` è vuoto, il sito mostra "File non ancora caricato" al posto dei pulsanti.

I PDF di esempio attuali hanno la scritta "DOCUMENTO SEGNAPOSTO": puoi eliminarli o sovrascriverli.

**Attenzione al nome del file:** se rinomini o sostituisci un PDF con un nome diverso, aggiorna anche il
percorso nel file di dati, altrimenti il pulsante non trova il documento.
Il CV attuale è `documenti/cv/Borzi_Lorenzo_CV.pdf`, indicato in `data/profilo.js` (campo `cv.file`).

**"Scarica" aprendo il sito da disco:** con il doppio clic su `index.html`, il browser per sicurezza
non permette di scaricare direttamente i file locali, quindi il PDF si apre in una nuova scheda
(da lì si salva con l'icona di download). Una volta pubblicato online, "Scarica" scarica il file direttamente.

Consigli: usa nomi di file senza spazi né accenti (`relazione-pcto-2025.pdf`) e,
per i documenti pubblici, **non includere dati sensibili** (indirizzo di casa, codice fiscale, firma…).

### Errori comuni
- I testi vanno tra virgolette doppie `"…"`; se nel testo serve una virgoletta doppia scrivi `\"`.
- Dopo l'ultimo elemento di un elenco o di un oggetto **non** va la virgola.
- Se una pagina mostra "Contenuti non disponibili", il messaggio indica quale file contiene l'errore.
  Aprilo con VS Code: gli errori di sintassi vengono sottolineati in rosso.

---

## 4. Pubblicare il sito

Il sito è completamente statico e funziona su qualsiasi hosting di file statici.
Si possono caricare tutti i file così come sono, senza bisogno di build.

- **GitHub Pages:** crea un repository, carica i file, poi *Settings → Pages → Deploy from branch* (`main`, cartella `/root`).
  Il file `.nojekyll` è già presente.
- **Netlify:** trascina la cartella del sito su <https://app.netlify.com/drop>.
- **Altri hosting (Altervista, Aruba…):** carica il contenuto della cartella via FTP nella cartella pubblica.

Il file `README.md` non serve al sito, ma lasciarlo non crea problemi.

Quando avrai un dominio definitivo puoi aggiungere una `sitemap.xml` e la riga `Sitemap:` in `robots.txt`.

---

## 5. Personalizzare lo stile

Tutti i colori, i font e le misure sono variabili CSS in `css/variables.css`
(sezione *2. DESIGN TOKEN*), separate per tema chiaro (`:root`) e scuro (`[data-theme="dark"]`).
- `--accent` è il verde salvia decorativo (#829783).
- `--accent-ink` e `--btn-bg` sono le varianti più scure usate per testi e pulsanti, scelte per rispettare il contrasto WCAG AA.

Le voci del menu sono definite una sola volta in `src/modules/layout.js` (costante `NAV`).

---

## 6. Accessibilità e qualità

- Navigazione completa da tastiera, link "Vai al contenuto principale" e focus ben visibile.
- Menu mobile chiudibile con `Esc`; visualizzatori PDF e immagini con focus gestito.
- Contrasto dei colori verificato (AA) in entrambi i temi.
- Animazioni disattivate automaticamente se il sistema richiede movimento ridotto (`prefers-reduced-motion`).
- Tema chiaro/scuro: segue il sistema finché non si sceglie, poi la scelta viene ricordata.
- I filtri vengono salvati nell'URL: ad esempio `progetti.html?categoria=PCTO&anno=2025` si può condividere.
