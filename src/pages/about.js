/**
 * Chi sono: profilo, formazione, competenze, lingue, obiettivi, contatti e CV.
 */
(function (LB) {
"use strict";

const { load } = LB.data;
const { contactLinks } = LB.layout;
const { icon } = LB.icons;
const { docButtons, errorState, reveal, stagger } = LB.ui;
const { esc, hasValue, paragraphs, txt } = LB.utils;
const $ = (sel) => document.querySelector(sel);

function renderBio(p) {
  $("#about-bio").innerHTML = paragraphs(p.bio);
  if (hasValue(p.foto?.src)) {
    $("#about-photo").innerHTML = `<img src="${esc(p.foto.src)}" alt="${esc(p.foto.alt || p.nome)}" width="640" height="480">`;
  }
  $("#about-role").innerHTML = txt(p.ruolo);
  $("#about-facts").innerHTML = (p.dati || [])
    .map((f) => `<div class="fact"><dt>${esc(f.etichetta)}</dt><dd>${txt(f.valore)}</dd></div>`)
    .join("");
}

function renderContacts(p) {
  const links = contactLinks(p.contatti);
  $("#about-contacts").innerHTML = links.length
    ? `<ul class="info-list">${links
        .map(
          (c) =>
            `<li>${icon(c.icon)}<a href="${esc(c.href)}"${c.external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${esc(c.text)}</a></li>`
        )
        .join("")}</ul>`
    : `<p class="card__text" style="margin:0"><span class="ph">[Contatti da inserire: email, LinkedIn, GitHub… in data/profilo.js]</span></p>`;
}

function renderCv(p) {
  const cv = p.cv || {};
  $("#cv-text").innerHTML = txt(cv.descrizione, "Il curriculum completo in formato PDF.");
  $("#cv-updated").innerHTML = `Aggiornato: ${txt(cv.aggiornato, "[Data]")}`;
  $("#cv-actions").innerHTML = hasValue(cv.file)
    ? `<a class="btn btn--primary" href="${esc(cv.file)}" download target="_blank" rel="noopener">${icon("download", "icon--down")}Scarica il CV</a>
       <a class="btn btn--secondary" href="${esc(cv.file)}" target="_blank" rel="noopener" data-pdf-preview data-title="Curriculum vitae — ${esc(p.nome)}">${icon("eye")}Visualizza</a>`
    : docButtons("");
}

function renderEducation(p) {
  const box = $("#about-education");
  box.innerHTML = (p.formazione || [])
    .map(
      (f) => `
      <article class="card edu-item">
        <p class="edu-item__period">${txt(f.periodo)}</p>
        <div>
          <h3>${txt(f.titolo)}</h3>
          <p class="edu-item__school">${txt(f.istituto)}</p>
          <p>${txt(f.descrizione)}</p>
        </div>
      </article>`
    )
    .join("");
  stagger(box);
}

function renderSkills(p) {
  const box = $("#about-skills");
  box.innerHTML = (p.competenze || [])
    .map(
      (g) => `
      <article class="card skill-group">
        <div class="card__body">
          <span class="card__icon">${icon(g.icona || "layers")}</span>
          <h3>${txt(g.gruppo)}</h3>
          <ul class="chip-list">${(g.voci || []).map((v) => `<li class="chip">${txt(v)}</li>`).join("")}</ul>
        </div>
      </article>`
    )
    .join("");
  stagger(box);

  $("#about-languages").innerHTML = (p.lingue || []).length
    ? `<ul class="lang-list">${p.lingue.map((l) => `<li><span>${txt(l.lingua)}</span><span>${txt(l.livello)}</span></li>`).join("")}</ul>`
    : `<p class="card__text"><span class="ph">[Lingue da inserire]</span></p>`;

  $("#about-interests").innerHTML = (p.interessi || []).length
    ? `<ul class="chip-list">${p.interessi.map((i) => `<li class="chip">${txt(i)}</li>`).join("")}</ul>`
    : `<p class="card__text"><span class="ph">[Interessi da inserire]</span></p>`;
}

function renderGoals(p) {
  const box = $("#about-goals");
  box.innerHTML = (p.obiettivi || [])
    .map(
      (o) => `
      <article class="card goal-card">
        <div class="card__body">
          <span class="goal-card__label">${txt(o.orizzonte)}</span>
          <h3 class="card__title">${txt(o.titolo)}</h3>
          <p class="card__text">${txt(o.testo)}</p>
        </div>
      </article>`
    )
    .join("");
  stagger(box);
}

async function init() {
  try {
    const p = await load("profilo");
    renderBio(p);
    renderContacts(p);
    renderCv(p);
    renderEducation(p);
    renderSkills(p);
    renderGoals(p);
    reveal();
  } catch (err) {
    $("#about-bio").innerHTML = errorState(err);
  }
}

LB.pages = LB.pages || {};
LB.pages["chi-sono"] = init;
})(window.LB = window.LB || {});
