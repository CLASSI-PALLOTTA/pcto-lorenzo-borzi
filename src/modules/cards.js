/**
 * Template delle card condivise tra più pagine (Home, Progetti, Esperienze).
 */
(function (LB) {
"use strict";

const { icon } = LB.icons;
const { esc, formatPeriod, hasValue, txt } = LB.utils;
const { fileItem } = LB.ui;
const placeholderBadge = (item) =>
  item?.segnaposto ? '<span class="badge badge--placeholder" title="Voce di esempio da sostituire">Segnaposto</span>' : "";

/** Card di un progetto per le griglie. */
function projectCard(p, { headingLevel = 3 } = {}) {
  const h = `h${headingLevel}`;
  const tech = Array.isArray(p.tecnologie) ? p.tecnologie : [];
  const shown = tech.slice(0, 4);
  const more = tech.length - shown.length;
  const cover = hasValue(p.copertina?.src)
    ? `<img src="${esc(p.copertina.src)}" alt="${esc(p.copertina.alt || "")}" loading="lazy" width="800" height="500">`
    : "";

  // From Uiverse.io by kennyotsu - https://uiverse.io/kennyotsu/witty-deer-12
  // MIT License, Copyright (c) kennyotsu (kotsu)
  // .tilt__grid sta sopra la card: 25 zone per l'inclinazione (CSS), il click va al link (ui.js)
  return `
    <div class="tilt">
    <article class="card card--interactive project-card tilt__card">
      <div class="card__media">
        ${cover}
        <div class="card__badges">
          ${p.inEvidenza ? `<span class="badge">${icon("star")}In evidenza</span>` : ""}
          ${placeholderBadge(p)}
        </div>
      </div>
      <div class="card__body">
        <div class="card__meta">
          <span>${icon("calendar")}${txt(p.anno, "[Anno]")}</span>
          <span>${icon("folder")}${txt(p.categoria, "[Categoria]")}</span>
        </div>
        <${h} class="card__title"><a class="stretched" href="progetto.html?id=${encodeURIComponent(p.id)}">${txt(p.titolo)}</a></${h}>
        <p class="card__text">${txt(p.sintesi)}</p>
        ${
          shown.length
            ? `<ul class="chip-list" aria-label="Tecnologie">${shown.map((t) => `<li class="chip">${txt(t)}</li>`).join("")}${
                more > 0 ? `<li class="chip">+${more}</li>` : ""
              }</ul>`
            : ""
        }
      </div>
    </article>
    <div class="tilt__grid" aria-hidden="true">${"<span></span>".repeat(25)}</div>
    </div>`;
}

/** Elemento della timeline delle esperienze. */
function timelineItem(e, tipi = {}, { headingLevel = 3, compact = false } = {}) {
  const h = `h${headingLevel}`;
  const tipo = tipi[e.tipo] || { nome: e.tipo, icona: "star" };
  const activities = Array.isArray(e.attivita) && e.attivita.length && !compact
    ? `<ul class="check-list">${e.attivita.map((a) => `<li>${icon("check")}<span>${txt(a)}</span></li>`).join("")}</ul>`
    : "";
  const skills = Array.isArray(e.competenze) && e.competenze.length && !compact
    ? `<ul class="chip-list" aria-label="Competenze sviluppate">${e.competenze.map((c) => `<li class="chip">${txt(c)}</li>`).join("")}</ul>`
    : "";
  const files = Array.isArray(e.allegati) && e.allegati.length && !compact
    ? `<ul class="file-list">${e.allegati.map(fileItem).join("")}</ul>`
    : "";

  return `
    <li class="timeline__item" id="esp-${esc(e.id)}">
      <span class="timeline__dot">${icon(tipo.icona || "star")}</span>
      <article class="card">
        <div class="card__body">
          <div class="card__badges">
            <span class="badge">${esc(tipo.nome)}</span>
            ${placeholderBadge(e)}
          </div>
          <div>
            <p class="timeline__year" style="margin:0">${formatPeriod(e.inizio, e.fine)}</p>
            <${h} class="card__title" style="margin-top:var(--sp-1)">${txt(e.titolo)}</${h}>
            <p class="timeline__org">${txt(e.organizzazione)}</p>
            ${e.luogo ? `<p class="card__meta timeline__place"><span>${icon("mapPin")}${txt(e.luogo)}</span></p>` : ""}
          </div>
          ${e.descrizione ? `<p class="card__text">${txt(e.descrizione)}</p>` : ""}
          ${activities}
          ${skills}
          ${files}
        </div>
      </article>
    </li>`;
}

LB.cards = { placeholderBadge, projectCard, timelineItem };
})(window.LB = window.LB || {});
