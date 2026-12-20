/**
 * Scheda di dettaglio di un progetto: progetto.html?id=<id-del-progetto>
 */
(function (LB) {
"use strict";

const { load, visible } = LB.data;
const { placeholderBadge } = LB.cards;
const { icon } = LB.icons;
const { emptyState, errorState, fileItem, openImage, reveal } = LB.ui;
const { esc, getParams, hasValue, isExternal, paragraphs, setMeta, txt } = LB.utils;
const $ = (sel) => document.querySelector(sel);

// From Uiverse.io by Jedi-hongbin - https://uiverse.io/Jedi-hongbin/modern-sloth-8
// MIT License, Copyright (c) Jedi-hongbin (hongbin)
const BACK_BUTTON = `<a class="back-btn" href="progetti.html">
  <svg height="16" width="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" aria-hidden="true" focusable="false"><path d="M874.690416 495.52477c0 11.2973-9.168824 20.466124-20.466124 20.466124l-604.773963 0 188.083679 188.083679c7.992021 7.992021 7.992021 20.947078 0 28.939099-4.001127 3.990894-9.240455 5.996574-14.46955 5.996574-5.239328 0-10.478655-1.995447-14.479783-5.996574l-223.00912-223.00912c-3.837398-3.837398-5.996574-9.046027-5.996574-14.46955 0-5.433756 2.159176-10.632151 5.996574-14.46955l223.019353-223.029586c7.992021-7.992021 20.957311-7.992021 28.949332 0 7.992021 8.002254 7.992021 20.957311 0 28.949332l-188.073446 188.073446 604.753497 0C865.521592 475.058646 874.690416 484.217237 874.690416 495.52477z"></path></svg>
  <span>Tutti i progetti</span>
</a>`;

function notFound(root) {
  root.innerHTML = `<div class="container section">${emptyState({
    title: "Progetto non trovato",
    text: "Il progetto richiesto non esiste o è stato rimosso.",
    iconName: "search",
    action: `<a class="btn btn--primary" href="progetti.html">${icon("arrowLeft")}Torna ai progetti</a>`,
  })}</div>`;
  setMeta({ title: "Progetto non trovato — Lorenzo Borzì" });
}

function section(title, body) {
  return body ? `<section class="detail-section" data-reveal><h2>${esc(title)}</h2>${body}</section>` : "";
}

function render(p, prev, next) {
  const description = Array.isArray(p.descrizione) ? p.descrizione : [p.descrizione].filter(Boolean);
  const goals = (p.obiettivi || []).length
    ? `<ul class="check-list">${p.obiettivi.map((o) => `<li>${icon("check")}<span>${txt(o)}</span></li>`).join("")}</ul>`
    : "";
  const gallery = (p.immagini || []).filter((i) => hasValue(i.src));
  const galleryHtml = gallery.length
    ? `<div class="gallery">${gallery
        .map(
          (img, i) => `
        <figure class="gallery__item">
          <button class="gallery__btn" type="button" data-gallery="${i}" aria-label="Ingrandisci: ${esc(img.alt || `immagine ${i + 1}`)}">
            <img src="${esc(img.src)}" alt="${esc(img.alt || "")}" loading="lazy" width="600" height="450">
          </button>
          ${img.didascalia ? `<figcaption>${txt(img.didascalia)}</figcaption>` : ""}
        </figure>`
        )
        .join("")}</div>`
    : "";
  const files = (p.allegati || []).length ? `<ul class="file-list">${p.allegati.map(fileItem).join("")}</ul>` : "";
  const links = (p.link || []).filter((l) => hasValue(l.url));
  const tech = p.tecnologie || [];

  const meta = [
    ["Anno", p.anno],
    ["Categoria", p.categoria],
    ["Periodo", p.periodo],
    ["Contesto", p.contesto],
    ["Ruolo", p.ruolo],
  ].filter(([, v]) => v !== undefined && v !== "");

  return `
    <header class="page-hero">
      <div class="container">
        <nav aria-label="Percorso di navigazione">
          <ol class="breadcrumb">
            <li><a href="index.html">Home</a></li>
            <li><a href="progetti.html">Progetti</a></li>
            <li aria-current="page">${txt(p.titolo)}</li>
          </ol>
        </nav>
        <div class="card__badges" style="margin-bottom:var(--sp-4)">
          <span class="badge">${txt(p.categoria, "[Categoria]")}</span>
          ${placeholderBadge(p)}
        </div>
        <h1>${txt(p.titolo)}</h1>
        <p class="page-hero__lead">${txt(p.sintesi)}</p>
      </div>
    </header>

    <div class="container section">
      <div class="detail-grid">
        <div>
          ${hasValue(p.copertina?.src) ? `<div class="detail-cover" data-reveal><img src="${esc(p.copertina.src)}" alt="${esc(p.copertina.alt || "")}" width="1200" height="600"></div>` : ""}
          ${section("Descrizione", description.length ? `<div class="prose">${paragraphs(description)}</div>` : "")}
          ${section("Obiettivi", goals)}
          ${section("Risultati", hasValue(p.risultati) || p.risultati ? `<div class="prose">${paragraphs(p.risultati)}</div>` : "")}
          ${section("Immagini", galleryHtml)}
          ${section("Allegati", files)}
        </div>

        <aside class="detail-aside" aria-label="Informazioni sul progetto">
          <div class="card meta-card" data-reveal>
            <div class="card__body">
              <dl>${meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${txt(v)}</dd></div>`).join("")}</dl>
            </div>
          </div>
          ${
            tech.length
              ? `<div class="card" data-reveal><div class="card__body"><h2 class="card__title" style="font-size:var(--fs-base)">Tecnologie e strumenti</h2>
                 <ul class="chip-list">${tech.map((t) => `<li class="chip">${txt(t)}</li>`).join("")}</ul></div></div>`
              : ""
          }
          ${
            links.length
              ? `<div class="card" data-reveal><div class="card__body"><h2 class="card__title" style="font-size:var(--fs-base)">Collegamenti</h2>
                 <div class="btn-row">${links
                   .map(
                     (l) =>
                       `<a class="btn btn--secondary btn--sm" href="${esc(l.url)}"${isExternal(l.url) ? ' target="_blank" rel="noopener noreferrer"' : ""}>${icon("external")}${esc(l.etichetta || "Apri")}</a>`
                   )
                   .join("")}</div></div></div>`
              : ""
          }
          ${BACK_BUTTON}
        </aside>
      </div>

      <nav class="pager" aria-label="Altri progetti">
        ${prev ? `<a href="progetto.html?id=${encodeURIComponent(prev.id)}"><small>← Progetto precedente</small><strong>${txt(prev.titolo)}</strong></a>` : "<span></span>"}
        ${next ? `<a class="pager__next" href="progetto.html?id=${encodeURIComponent(next.id)}"><small>Progetto successivo →</small><strong>${txt(next.titolo)}</strong></a>` : ""}
      </nav>
    </div>`;
}

async function init() {
  const root = $("#project-root");
  const id = getParams().get("id");

  let projects;
  try {
    const data = await load("progetti");
    projects = await visible(data.progetti || []);
  } catch (err) {
    root.innerHTML = `<div class="container section">${errorState(err)}</div>`;
    return;
  }

  // Stesso ordine dell'archivio (dal più recente)
  projects = projects.slice().sort((a, b) => (b.anno || 0) - (a.anno || 0));
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) {
    notFound(root);
    return;
  }

  const p = projects[index];
  root.innerHTML = render(p, projects[index - 1], projects[index + 1]);
  setMeta({
    title: `${String(p.titolo).replace(/^\[|\]$/g, "")} — Progetti di Lorenzo Borzì`,
    description: String(p.sintesi || "").replace(/^\[|\]$/g, ""),
  });

  const gallery = (p.immagini || []).filter((i) => hasValue(i.src));
  root.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-gallery]");
    if (!btn) return;
    const img = gallery[Number(btn.dataset.gallery)];
    const caption = hasValue(img.didascalia) ? img.didascalia : "";
    openImage(img.src, img.alt, caption, btn);
  });

  reveal(root);
}

LB.pages = LB.pages || {};
LB.pages["progetto"] = init;
})(window.LB = window.LB || {});
