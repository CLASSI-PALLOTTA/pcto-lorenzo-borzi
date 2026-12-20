/**
 * Pagine Certificazioni e Attestati: elenco con ente, data, descrizione e documento (PDF o foto).
 * Include una ricerca testuale e un filtro per anno.
 */
(function (LB) {
"use strict";

const { load, visible } = LB.data;
const { placeholderBadge } = LB.cards;
const { ALL, bindFilters, matchesQuery, optionsHtml } = LB.filters;
const { icon } = LB.icons;
const { docButtons, emptyState, errorState, openImage, reveal, skeletons, stagger } = LB.ui;
const { esc, fileExt, formatDate, hasValue, isExternal, plural, txt, yearOf } = LB.utils;
const $ = (sel) => document.querySelector(sel);

// Le due pagine condividono layout e filtri: cambiano solo i dati e i testi
const PAGES = {
  certificazioni: { file: "certificazioni", folder: "documenti/certificazioni/", one: "certificazione", many: "certificazioni" },
  attestati: { file: "attestati", folder: "documenti/attestati/", one: "attestato", many: "attestati" },
};
const isImage = (file) => ["JPG", "JPEG", "PNG", "WEBP"].includes(hasValue(file) ? fileExt(file) : "");

function card(c) {
  const verify = hasValue(c.verifica)
    ? `<a class="btn btn--sm btn--ghost" href="${esc(c.verifica)}"${isExternal(c.verifica) ? ' target="_blank" rel="noopener noreferrer"' : ""}>${icon("external")}<span>Verifica</span></a>`
    : "";
  // attestato reale senza PDF pubblicato: niente pulsanti né badge "file non caricato"
  const docs = hasValue(c.file) || c.segnaposto ? docButtons(c.file, { title: c.titolo }) : "";
  const footer = docs || verify ? `<div class="card__footer">${docs}${verify}</div>` : "";
  // From Uiverse.io by Tiagoadag - https://uiverse.io/Tiagoadag/cuddly-catfish-6
  // MIT License, Copyright (c) Tiagoadag
  return `
    <div class="glow-card">
    <article class="card cert-card glow-card__inner">
      ${
        isImage(c.file)
          ? `<button class="card__media cert-card__thumb" type="button" data-cert-image="${esc(c.file)}" data-title="${esc(c.titolo)}" aria-label="Ingrandisci l'attestato: ${esc(c.titolo)}"><img src="${esc(c.file)}" alt="Foto dell'attestato ${esc(c.titolo)}" loading="lazy"></button>`
          : ""
      }
      <div class="card__body">
        <div class="cert-card__head">
          <span class="card__icon">${icon("award")}</span>
          <div class="card__badges">${c.categoria ? `<span class="badge badge--neutral">${txt(c.categoria)}</span>` : ""}${placeholderBadge(c)}</div>
        </div>
        <h2 class="card__title">${txt(c.titolo)}</h2>
        <p class="cert-card__issuer">${txt(c.ente, "[Ente]")}</p>
        <div class="card__meta">
          <span>${icon("calendar")}<time${hasValue(c.data) ? ` datetime="${esc(c.data)}"` : ""}>${formatDate(c.data)}</time></span>
          ${c.codice ? `<span>${icon("info")}${txt(c.codice)}</span>` : ""}
        </div>
        <p class="card__text">${txt(c.descrizione)}</p>
      </div>
      ${footer}
    </article>
    </div>`;
}

async function init(page) {
  const cfg = PAGES[page];
  const grid = $("#cert-grid");
  const toolbar = $("#cert-toolbar");
  const status = $("#cert-status");
  grid.innerHTML = skeletons(3);

  // Anteprima della foto ingrandita
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cert-image]");
    if (btn) openImage(btn.dataset.certImage, btn.querySelector("img")?.alt || "", btn.dataset.title, btn);
  });

  let certs;
  try {
    const data = await load(cfg.file);
    certs = (await visible(data[cfg.file] || [])).slice().sort((a, b) => String(b.data).localeCompare(String(a.data)));
  } catch (err) {
    grid.innerHTML = errorState(err);
    toolbar.hidden = true;
    return;
  }

  const years = [...new Set(certs.map((c) => yearOf(c.data)).filter(Boolean))].sort((a, b) => b - a);
  $("#cert-anno").innerHTML = optionsHtml(years.map(String), "Tutti gli anni");

  bindFilters({
    root: toolbar,
    keys: ["q", "anno"],
    defaults: { q: "", anno: ALL },
    onChange(state) {
      const results = certs
        .filter((c) => state.anno === ALL || String(yearOf(c.data)) === state.anno)
        .filter((c) => matchesQuery([c.titolo, c.ente, c.categoria, c.descrizione].join(" "), state.q));

      const active = state.q || state.anno !== ALL;
      status.innerHTML = `<span><strong>${plural(results.length, cfg.one, cfg.many)}</strong>${active ? ` su ${certs.length}` : ""}</span>`;
      $("#cert-reset").hidden = !active;

      if (!results.length) {
        grid.innerHTML = emptyState({
          title: certs.length ? `Nessun risultato` : `Ancora nessun elemento in questa pagina`,
          text: certs.length
            ? "Prova a modificare la ricerca o il filtro per anno."
            : `Aggiungi i documenti in <code>data/${cfg.file}.js</code> e i file in <code>${cfg.folder}</code>.`,
          iconName: "award",
        });
        return;
      }
      grid.innerHTML = results.map(card).join("");
      stagger(grid, 50);
      reveal(grid);
    },
  });
}

LB.pages = LB.pages || {};
LB.pages["certificazioni"] = () => init("certificazioni");
LB.pages["attestati"] = () => init("attestati");
})(window.LB = window.LB || {});
