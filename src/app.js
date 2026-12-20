/**
 * Punto di ingresso comune a tutte le pagine (caricato per ultimo).
 * Ogni pagina dichiara il proprio identificativo con <body data-page="...">
 * e include lo script della sezione in src/pages/, che si registra in LB.pages.
 */
(function (LB) {
"use strict";

const { initLayout } = LB.layout;
const { loadAll } = LB.data;
const { initPdfViewer, initRipple, initTiltClicks, reveal } = LB.ui;

// La pagina di dettaglio di un progetto evidenzia "Progetti" nel menu
const NAV_ALIAS = { progetto: "progetti" };

async function start() {
  const pageId = document.body.dataset.page || "";
  const layout = initLayout({ pageId: NAV_ALIAS[pageId] || pageId });
  document.documentElement.classList.add("app-ready");

  initRipple();
  initTiltClicks();
  initPdfViewer();
  reveal(); // elementi statici già presenti nell'HTML

  loadAll("sito", "profilo")
    .then(({ sito, profilo }) => layout.updateFooter(sito, profilo))
    .catch(() => {
      /* il footer resta nella versione base */
    });

  const init = (LB.pages || {})[pageId];
  if (!init) return;
  try {
    await init();
  } catch (err) {
    console.error(err);
  } finally {
    reveal(); // elementi generati dinamicamente
  }
}

start();
})(window.LB = window.LB || {});
