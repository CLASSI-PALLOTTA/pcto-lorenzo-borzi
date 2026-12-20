/**
 * Funzioni di utilità condivise da tutte le pagine.
 */
(function (LB) {
"use strict";

/** Escape dei caratteri HTML per inserire testo in modo sicuro nei template. */
function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Un valore è "segnaposto" se è vuoto oppure scritto tra parentesi quadre,
 * es. "[DA COMPILARE: nome dell'istituto]".
 */
function isPlaceholder(value) {
  if (value === null || value === undefined) return true;
  const s = String(value).trim();
  return s === "" || (s.startsWith("[") && s.endsWith("]"));
}

/** Vero se il valore contiene un dato reale (non vuoto e non segnaposto). */
function hasValue(value) {
  return !isPlaceholder(value);
}

/**
 * Restituisce HTML sicuro per un testo: se è un segnaposto lo evidenzia
 * visivamente così è facile capire cosa va ancora compilato.
 */
function txt(value, fallback = "[Da compilare]") {
  const s = value === null || value === undefined || String(value).trim() === "" ? fallback : String(value);
  if (isPlaceholder(s)) {
    return `<span class="ph" title="Contenuto segnaposto da sostituire">${esc(s)}</span>`;
  }
  return esc(s);
}

/** Converte un array (o una stringa) in paragrafi HTML. */
function paragraphs(value) {
  const list = Array.isArray(value) ? value : [value];
  return list.filter((p) => p !== undefined && p !== null).map((p) => `<p>${txt(p)}</p>`).join("");
}

const MONTH_FMT = new Intl.DateTimeFormat("it-IT", { month: "long", year: "numeric" });
const DAY_FMT = new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "long", year: "numeric" });

/**
 * Formatta date in formato "AAAA", "AAAA-MM" o "AAAA-MM-GG" in italiano.
 * Se la data è un segnaposto la restituisce evidenziata.
 */
function formatDate(value) {
  if (isPlaceholder(value)) return txt(value, "[Data]");
  const s = String(value);
  const parts = s.split("-").map(Number);
  if (parts.some(Number.isNaN)) return esc(s);
  if (parts.length === 1) return esc(String(parts[0]));
  if (parts.length === 2) return esc(MONTH_FMT.format(new Date(parts[0], parts[1] - 1, 1)));
  return esc(DAY_FMT.format(new Date(parts[0], parts[1] - 1, parts[2])));
}

/** Formatta un periodo "inizio – fine" (fine null = "in corso"). */
function formatPeriod(start, end) {
  const a = formatDate(start);
  if (end === null) return `${a} – in corso`;
  if (end === undefined || end === "" || end === start) return a;
  return `${a} – ${formatDate(end)}`;
}

/** Anno numerico da una data "AAAA-MM-GG" (o null). */
function yearOf(value) {
  if (isPlaceholder(value)) return null;
  const y = parseInt(String(value).slice(0, 4), 10);
  return Number.isNaN(y) ? null : y;
}

/** Normalizza un testo per la ricerca: minuscolo e senza accenti. */
function normalize(value) {
  return String(value ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();
}

/** Ritarda l'esecuzione di fn finché l'utente smette di digitare. */
function debounce(fn, wait = 180) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}

/** Pluralizzazione semplice in italiano. */
function plural(n, singular, pluralForm) {
  return `${n} ${n === 1 ? singular : pluralForm}`;
}

/** Restituisce l'estensione di un file in maiuscolo (es. "PDF"). */
function fileExt(path) {
  const m = String(path || "").split("?")[0].match(/\.([a-z0-9]+)$/i);
  return m ? m[1].toUpperCase() : "FILE";
}

/** Vero se l'URL è esterno al sito. */
function isExternal(url) {
  return /^https?:\/\//i.test(String(url || ""));
}

/** Imposta titolo e meta description della pagina (SEO). */
function setMeta({ title, description }) {
  if (title) {
    document.title = title;
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
  }
  if (description) {
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
  }
}

/** Legge i parametri della query string. */
function getParams() {
  return new URLSearchParams(window.location.search);
}

/** Aggiorna la query string senza ricaricare la pagina. */
function setParams(params) {
  const url = new URL(window.location.href);
  Object.entries(params).forEach(([key, value]) => {
    if (value === null || value === undefined || value === "" || value === "tutti") url.searchParams.delete(key);
    else url.searchParams.set(key, value);
  });
  try {
    window.history.replaceState(null, "", url);
  } catch {
    /* alcuni browser lo bloccano sui file aperti da disco: i filtri funzionano comunque */
  }
}

/** Rispetta la preferenza dell'utente per animazioni ridotte. */
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

LB.utils = { esc, isPlaceholder, hasValue, txt, paragraphs, formatDate, formatPeriod, yearOf, normalize, debounce, plural, fileExt, isExternal, setMeta, getParams, setParams, prefersReducedMotion };
})(window.LB = window.LB || {});
