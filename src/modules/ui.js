/**
 * Componenti di interfaccia riutilizzabili: comparsa animata, ripple sui pulsanti,
 * visualizzatore PDF, lightbox immagini, stati vuoti/errore e pulsanti documento.
 */
(function (LB) {
"use strict";

const { icon } = LB.icons;
const { esc, fileExt, hasValue, prefersReducedMotion, txt } = LB.utils;
/* ---------- Comparsa delle sezioni allo scroll ---------- */
let observer;

function reveal(root = document) {
  const items = root.querySelectorAll("[data-reveal]:not(.is-visible)");
  if (!items.length) return;

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  observer ??= new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  items.forEach((el) => observer.observe(el));
}

/** Assegna ritardi progressivi ai figli di un contenitore (effetto "a cascata"). */
function stagger(container, step = 60, max = 8) {
  [...container.children].forEach((child, i) => {
    child.setAttribute("data-reveal", "");
    child.style.setProperty("--reveal-delay", `${Math.min(i, max) * step}ms`);
  });
}

/* ---------- Card inclinabili (.tilt): le zone del mouse coprono la card, il click va al suo link ---------- */
function initTiltClicks() {
  document.addEventListener("click", (e) => {
    const zone = e.target.closest(".tilt__grid");
    const link = zone?.closest(".tilt")?.querySelector("a.stretched");
    if (!link) return;
    // ponytail: Ctrl/⌘ = nuova scheda; il clic centrale sulle zone non apre schede → servirebbe "auxclick"
    if (e.ctrlKey || e.metaKey) window.open(link.href, "_blank", "noopener");
    else link.click();
  });
}

/* ---------- Feedback al click sui pulsanti ---------- */
function initRipple() {
  document.addEventListener("pointerdown", (e) => {
    const btn = e.target.closest(".btn");
    if (!btn || prefersReducedMotion()) return;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const span = document.createElement("span");
    span.className = "ripple";
    span.style.width = span.style.height = `${size}px`;
    span.style.left = `${e.clientX - rect.left - size / 2}px`;
    span.style.top = `${e.clientY - rect.top - size / 2}px`;
    btn.appendChild(span);
    span.addEventListener("animationend", () => span.remove());
  });
}

/* ---------- Stati di caricamento, vuoto ed errore ---------- */
function skeletons(n = 3) {
  return Array.from({ length: n }, () => '<div class="skeleton" aria-hidden="true"></div>').join("");
}

function emptyState({ title, text, iconName = "inbox", action = "" }) {
  return `
    <div class="empty-state fade-swap">
      <span class="card__icon">${icon(iconName)}</span>
      <h3>${esc(title)}</h3>
      ${text ? `<p>${text}</p>` : ""}
      ${action}
    </div>`;
}

function errorState(err) {
  return emptyState({
    title: "Contenuti non disponibili",
    text: `${esc(err?.message || "Si è verificato un errore.")}`,
    iconName: "info",
  });
}

/* ---------- Pulsanti per i documenti ---------- */
/**
 * Restituisce i pulsanti "Visualizza" e "Scarica" per un file.
 * "Visualizza" è un vero link (funziona anche senza JS) che il visualizzatore intercetta.
 */
function docButtons(file, { title = "Documento", size = "sm", downloadName } = {}) {
  if (!hasValue(file)) {
    return `<span class="badge badge--placeholder" title="Aggiungi il percorso del file nel JSON">File non ancora caricato</span>`;
  }
  const isPdf = fileExt(file) === "PDF";
  const cls = size === "sm" ? "btn btn--sm" : "btn";
  // target="_blank": se il browser ignora "download" (sito aperto da disco), il PDF si apre
  // in una nuova scheda invece di sostituire la pagina del sito
  const name = (downloadName ? ` download="${esc(downloadName)}"` : " download") + ' target="_blank" rel="noopener"';
  const view = `<a class="${cls} btn--secondary" href="${esc(file)}" target="_blank" rel="noopener"${
    isPdf ? ` data-pdf-preview data-title="${esc(title)}"` : ""
  }>${icon("eye")}<span>Visualizza</span></a>`;
  const dl = `<a class="${cls} btn--ghost" href="${esc(file)}"${name}>${icon("download", "icon--down")}<span>Scarica</span></a>`;
  return view + dl;
}

/** Elemento di elenco per un allegato (titolo, formato, azioni). */
function fileItem({ titolo, file, descrizione }) {
  const ext = hasValue(file) ? fileExt(file) : "—";
  return `
    <li class="file-item">
      <span class="file-item__icon">${icon("file")}</span>
      <div class="file-item__info">
        <p class="file-item__name">${txt(titolo)}</p>
        <p class="file-item__meta">${esc(ext)}${descrizione ? ` · ${txt(descrizione)}` : ""}</p>
      </div>
      <div class="file-item__actions">${docButtons(file, { title: titolo })}</div>
    </li>`;
}

/* ---------- Visualizzatore PDF (dialog) ---------- */
let pdfDialog;

function buildPdfDialog() {
  const d = document.createElement("dialog");
  d.className = "dialog dialog--pdf";
  d.setAttribute("aria-labelledby", "pdf-dialog-title");
  d.innerHTML = `
    <div class="dialog__header">
      <h2 class="dialog__title" id="pdf-dialog-title">Documento</h2>
      <div class="dialog__actions">
        <a class="btn btn--sm btn--secondary" data-role="open" href="#" target="_blank" rel="noopener">${icon("external")}<span>Nuova scheda</span></a>
        <a class="btn btn--sm btn--primary" data-role="download" href="#" download target="_blank" rel="noopener">${icon("download", "icon--down")}<span>Scarica</span></a>
        <button class="icon-btn" type="button" data-role="close" aria-label="Chiudi il visualizzatore">${icon("close")}</button>
      </div>
    </div>
    <div class="dialog__body">
      <!-- From Uiverse.io by mobinkakei - https://uiverse.io/mobinkakei/grumpy-turtle-41
           MIT License, Copyright (c) mobinkakei (Mobeen) -->
      <div class="bounce-loader" role="status" aria-label="Caricamento del documento">
        <div class="bounce-loader__circle"></div><div class="bounce-loader__circle"></div><div class="bounce-loader__circle"></div>
        <div class="bounce-loader__shadow"></div><div class="bounce-loader__shadow"></div><div class="bounce-loader__shadow"></div>
      </div>
      <iframe title="Anteprima del documento" loading="lazy"></iframe>
    </div>`;
  document.body.appendChild(d);
  d.querySelector('[data-role="close"]').addEventListener("click", () => d.close());
  // Loader visibile finché il PDF non ha finito di caricare
  d.querySelector("iframe").addEventListener("load", () => d.querySelector(".dialog__body").classList.remove("is-loading"));
  d.addEventListener("click", (e) => {
    if (e.target === d) d.close(); // click sullo sfondo
  });
  d.addEventListener("close", () => {
    d.querySelector("iframe").src = "about:blank";
    d._opener?.focus();
  });
  return d;
}

function openPdf(src, title, opener) {
  pdfDialog ??= buildPdfDialog();
  pdfDialog._opener = opener;
  pdfDialog.querySelector(".dialog__title").textContent = title || "Documento";
  pdfDialog.querySelector('[data-role="open"]').href = src;
  pdfDialog.querySelector('[data-role="download"]').href = src;
  pdfDialog.querySelector(".dialog__body").classList.add("is-loading");
  pdfDialog.querySelector("iframe").src = src;
  pdfDialog.showModal();
}

/**
 * Intercetta i link con [data-pdf-preview]: su schermi grandi apre il visualizzatore,
 * su smartphone lascia aprire il PDF in una nuova scheda (più affidabile su mobile).
 */
function initPdfViewer() {
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-pdf-preview]");
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    const small = window.matchMedia("(max-width: 760px), (pointer: coarse)").matches;
    if (small || typeof HTMLDialogElement !== "function") return;
    e.preventDefault();
    openPdf(link.getAttribute("href"), link.dataset.title, link);
  });
}

/* ---------- Lightbox immagini ---------- */
let imgDialog;

function openImage(src, alt, caption, opener) {
  if (!imgDialog) {
    imgDialog = document.createElement("dialog");
    imgDialog.className = "dialog dialog--image";
    imgDialog.setAttribute("aria-labelledby", "img-dialog-title");
    imgDialog.innerHTML = `
      <div class="dialog__header">
        <h2 class="dialog__title" id="img-dialog-title">Immagine</h2>
        <div class="dialog__actions">
          <button class="icon-btn" type="button" data-role="close" aria-label="Chiudi l'immagine">${icon("close")}</button>
        </div>
      </div>
      <div class="dialog__body"><img alt=""></div>
      <p class="dialog__caption"></p>`;
    document.body.appendChild(imgDialog);
    imgDialog.querySelector('[data-role="close"]').addEventListener("click", () => imgDialog.close());
    imgDialog.addEventListener("click", (e) => {
      if (e.target === imgDialog) imgDialog.close();
    });
    imgDialog.addEventListener("close", () => imgDialog._opener?.focus());
  }
  imgDialog._opener = opener;
  const img = imgDialog.querySelector("img");
  img.src = src;
  img.alt = alt || "";
  imgDialog.querySelector(".dialog__title").textContent = alt || "Immagine";
  const cap = imgDialog.querySelector(".dialog__caption");
  cap.textContent = caption || "";
  cap.hidden = !caption;
  imgDialog.showModal();
}

LB.ui = { reveal, stagger, initRipple, initTiltClicks, skeletons, emptyState, errorState, docButtons, fileItem, openPdf, initPdfViewer, openImage };
})(window.LB = window.LB || {});
