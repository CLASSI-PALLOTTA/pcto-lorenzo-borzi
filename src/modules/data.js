/**
 * Caricamento dei contenuti dalla cartella /data.
 *
 * Ogni file di dati (es. data/progetti.js) contiene un oggetto in formato JSON assegnato a
 * window.DATI.<nome>. Viene caricato con un normale tag <script>, così il sito funziona
 * anche aprendo index.html con un doppio clic, senza server.
 * Ogni file viene caricato una sola volta per pagina.
 */
(function (LB) {
"use strict";

const DATA_FILES = {
  sito: "data/sito.js",
  profilo: "data/profilo.js",
  progetti: "data/progetti.js",
  certificazioni: "data/certificazioni.js",
  attestati: "data/attestati.js",
  esperienze: "data/esperienze.js",
};

class DataError extends Error {
  constructor(message, file) {
    super(message);
    this.name = "DataError";
    this.file = file;
  }
}

window.DATI = window.DATI || {};
const cache = new Map();
const syntaxErrors = {};

// Registra la riga di un eventuale errore di sintassi in un file di dati
window.addEventListener("error", (e) => {
  const name = Object.keys(DATA_FILES).find((k) => e.filename && e.filename.includes(DATA_FILES[k]));
  if (name) syntaxErrors[name] = e.lineno;
});

/** Carica un file di dati per nome (chiave di DATA_FILES). Restituisce una Promise. */
function load(name) {
  const path = DATA_FILES[name];
  if (!path) return Promise.reject(new DataError(`File dati sconosciuto: ${name}`, name));

  if (!cache.has(name)) {
    const request = new Promise((resolve, reject) => {
      if (window.DATI[name]) {
        resolve(window.DATI[name]);
        return;
      }
      const script = document.createElement("script");
      script.src = path;
      script.onload = () => {
        if (window.DATI[name]) {
          resolve(window.DATI[name]);
        } else {
          const line = syntaxErrors[name] ? ` (riga ${syntaxErrors[name]})` : "";
          reject(new DataError(`Il file ${path} contiene un errore${line}: controlla virgole, virgolette e parentesi.`, path));
        }
      };
      script.onerror = () => reject(new DataError(`Impossibile trovare il file ${path}.`, path));
      document.head.appendChild(script);
    }).catch((err) => {
      cache.delete(name);
      throw err;
    });
    cache.set(name, request);
  }
  return cache.get(name);
}

/** Carica più file in parallelo: loadAll("profilo", "progetti") → { profilo, progetti }. */
async function loadAll(...names) {
  const values = await Promise.all(names.map(load));
  return Object.fromEntries(names.map((n, i) => [n, values[i]]));
}

/**
 * Filtra le voci segnaposto se in data/sito.js "mostraSegnaposto" è false.
 * Così, una volta inseriti i contenuti reali, basta un'impostazione per nascondere gli esempi.
 */
async function visible(items) {
  const sito = await load("sito").catch(() => ({}));
  if (sito.mostraSegnaposto === false) return items.filter((i) => !i.segnaposto);
  return items;
}

LB.data = { DATA_FILES, DataError, load, loadAll, visible };
})(window.LB = window.LB || {});
