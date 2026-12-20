/**
 * Home: presentazione, accesso rapido alle sezioni, progetti in evidenza, ultime esperienze.
 */
(function (LB) {
"use strict";

const { load, visible } = LB.data;
const { projectCard, timelineItem } = LB.cards;
const { icon } = LB.icons;
const { emptyState, errorState, reveal, stagger } = LB.ui;
const { esc, hasValue, txt } = LB.utils;
const $ = (sel) => document.querySelector(sel);

function renderProfile(p) {
  $("#hero-status").innerHTML = txt(p.stato);
  $("#hero-role").innerHTML = txt(p.ruolo);
  $("#hero-intro").innerHTML = txt(p.intro);

  if (hasValue(p.foto?.src)) {
    $("#hero-photo").innerHTML = `<img src="${esc(p.foto.src)}" alt="${esc(p.foto.alt || p.nome)}" width="640" height="480">`;
  }

  const facts = (p.dati || []).slice(0, 4);
  $("#hero-facts").innerHTML = facts
    .map((f) => `<div class="fact"><dt>${esc(f.etichetta)}</dt><dd>${txt(f.valore)}</dd></div>`)
    .join("");

  // Pulsante CV (solo se il file è indicato)
  const cvBtns = document.querySelectorAll("[data-cv-link]");
  cvBtns.forEach((btn) => {
    if (hasValue(p.cv?.file)) {
      btn.href = p.cv.file;
      btn.hidden = false;
    } else {
      btn.hidden = true;
    }
  });

  // Contatto: email se presente, altrimenti la sezione contatti della pagina "Chi sono"
  const contact = $("#cta-contact");
  if (contact && hasValue(p.contatti?.email)) {
    contact.href = `mailto:${p.contatti.email}`;
  }
}

function setCount(key, n, singular, pluralForm) {
  const el = document.querySelector(`[data-count="${key}"]`);
  if (!el) return;
  el.innerHTML = `${n}<small>${n === 1 ? singular : pluralForm}</small>`;
}

async function renderCounts() {
  const tasks = [
    ["progetti", "progetti", "progetto", "progetti"],
    ["certificazioni", "certificazioni", "certificazione", "certificazioni"],
    ["attestati", "attestati", "attestato", "attestati"],
    ["esperienze", "esperienze", "esperienza", "esperienze"],
  ];
  await Promise.all(
    tasks.map(async ([file, key, s, pl]) => {
      try {
        const data = await load(file);
        const items = await visible(data[key] || []);
        setCount(key, items.length, s, pl);
      } catch {
        /* conteggio non disponibile: resta vuoto */
      }
    })
  );
}

async function renderFeatured() {
  const box = $("#featured-projects");
  try {
    const { progetti = [] } = await load("progetti");
    const list = await visible(progetti);
    // i 3 più recenti tra quelli in evidenza (sort stabile: a parità di anno vale l'ordine del file)
  const featured = list.filter((p) => p.inEvidenza).sort((a, b) => (Number(b.anno) || 0) - (Number(a.anno) || 0)).slice(0, 3);
    const items = featured.length ? featured : list.slice(0, 3);
    if (!items.length) {
      box.innerHTML = emptyState({ title: "Nessun progetto ancora", text: "I progetti compariranno qui appena aggiunti in <code>data/progetti.js</code>." });
      return;
    }
    box.innerHTML = items.map((p) => projectCard(p)).join("");
    stagger(box);
    reveal(box);
  } catch (err) {
    box.innerHTML = errorState(err);
  }
}

async function renderTimeline() {
  const box = $("#recent-experiences");
  try {
    const data = await load("esperienze");
    const tipi = Object.fromEntries((data.tipi || []).map((t) => [t.id, t]));
    const list = (await visible(data.esperienze || []))
      .slice()
      .sort((a, b) => String(b.inizio).localeCompare(String(a.inizio)))
      .slice(0, 3);
    if (!list.length) {
      box.outerHTML = emptyState({ title: "Nessuna esperienza ancora", text: "Aggiungi le esperienze in <code>data/esperienze.js</code>." });
      return;
    }
    box.innerHTML = list.map((e) => timelineItem(e, tipi, { compact: true })).join("");
    stagger(box, 80);
    reveal(box);
  } catch (err) {
    box.outerHTML = errorState(err);
  }
}

async function init() {
  try {
    const profilo = await load("profilo");
    renderProfile(profilo);
  } catch (err) {
    $("#hero-intro").innerHTML = esc(err.message);
  }
  await Promise.all([renderCounts(), renderFeatured(), renderTimeline()]);
  document.querySelectorAll("[data-icon]").forEach((el) => {
    el.innerHTML = icon(el.dataset.icon);
  });
}

LB.pages = LB.pages || {};
LB.pages["home"] = init;
})(window.LB = window.LB || {});
