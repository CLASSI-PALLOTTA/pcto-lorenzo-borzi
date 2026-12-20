/**
 * Esperienze: timeline del percorso (scuola, PCTO, Erasmus+, lavoro…) con filtro per tipo.
 */
(function (LB) {
"use strict";

const { load, visible } = LB.data;
const { timelineItem } = LB.cards;
const { ALL, bindFilters, chipsHtml } = LB.filters;
const { emptyState, errorState, reveal, stagger } = LB.ui;
const { plural } = LB.utils;
const $ = (sel) => document.querySelector(sel);

async function init() {
  const list = $("#timeline");
  const toolbar = $("#exp-toolbar");
  const status = $("#exp-status");

  let data;
  let items;
  try {
    data = await load("esperienze");
    // Dalla più recente alla meno recente (in base alla data di inizio)
    items = (await visible(data.esperienze || [])).slice().sort((a, b) => String(b.inizio).localeCompare(String(a.inizio)));
  } catch (err) {
    list.outerHTML = errorState(err);
    toolbar.hidden = true;
    return;
  }

  const tipiList = data.tipi || [];
  const tipi = Object.fromEntries(tipiList.map((t) => [t.id, t]));
  const used = tipiList.filter((t) => items.some((e) => e.tipo === t.id));

  $("#exp-filter").innerHTML = chipsHtml([
    { value: ALL, label: "Tutte", count: items.length },
    ...used.map((t) => ({ value: t.id, label: t.nome, count: items.filter((e) => e.tipo === t.id).length })),
  ]);

  bindFilters({
    root: toolbar,
    keys: ["tipo"],
    defaults: { tipo: ALL },
    onChange(state) {
      const results = items.filter((e) => state.tipo === ALL || e.tipo === state.tipo);
      status.textContent = plural(results.length, "esperienza", "esperienze");

      if (!results.length) {
        list.innerHTML = `<li>${emptyState({
          title: "Nessuna esperienza",
          text: "Aggiungi le esperienze in <code>data/esperienze.js</code>.",
          iconName: "briefcase",
        })}</li>`;
        list.classList.remove("timeline");
        return;
      }
      list.classList.add("timeline");
      list.innerHTML = results.map((e) => timelineItem(e, tipi, { headingLevel: 2 })).join("");
      stagger(list, 70);
      reveal(list);
    },
  });
}

LB.pages = LB.pages || {};
LB.pages["esperienze"] = init;
})(window.LB = window.LB || {});
