/**
 * Controller generico per ricerca e filtri.
 * Collega i campi di una toolbar a uno stato, lo sincronizza con l'URL
 * (così i risultati filtrati si possono condividere o aggiungere ai preferiti)
 * e chiama onChange(state) a ogni modifica.
 *
 * Markup supportato dentro `root`:
 *   <input name="q">                         → ricerca testuale
 *   <select name="categoria">                → filtro a tendina
 *   <div data-filter-group="tipo"><button data-value="x">  → filtro a chip
 *   <button data-filter-reset>               → azzera tutto
 */
(function (LB) {
"use strict";

const { debounce, esc, getParams, normalize, setParams } = LB.utils;
const ALL = "tutti";

function bindFilters({ root, keys, defaults = {}, onChange }) {
  const params = getParams();
  const state = {};
  keys.forEach((k) => {
    state[k] = params.get(k) ?? defaults[k] ?? (k === "q" ? "" : ALL);
  });

  const fields = (k) => root.querySelectorAll(`[name="${k}"]`);
  const group = (k) => root.querySelector(`[data-filter-group="${k}"]`);

  function syncUI() {
    keys.forEach((k) => {
      fields(k).forEach((f) => {
        if (f.tagName === "SELECT" && ![...f.options].some((o) => o.value === state[k])) state[k] = defaults[k] ?? ALL;
        f.value = state[k];
      });
      group(k)
        ?.querySelectorAll("[data-value]")
        .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.value === state[k])));
    });
  }

  function commit() {
    const urlState = { ...state };
    keys.forEach((k) => {
      if (state[k] === defaults[k]) urlState[k] = null;
    });
    setParams(urlState);
    syncUI();
    onChange({ ...state });
  }

  const onInput = debounce((e) => {
    state[e.target.name] = e.target.value.trim();
    commit();
  }, 160);

  root.addEventListener("input", (e) => {
    if (e.target.matches("input[name]") && keys.includes(e.target.name)) onInput(e);
  });

  root.addEventListener("change", (e) => {
    if (e.target.matches("select[name]") && keys.includes(e.target.name)) {
      state[e.target.name] = e.target.value;
      commit();
    }
  });

  root.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-filter-group] [data-value]");
    if (chip) {
      const k = chip.closest("[data-filter-group]").dataset.filterGroup;
      state[k] = chip.dataset.value;
      commit();
      return;
    }
    if (e.target.closest("[data-filter-reset]")) reset();
  });

  // Invio nella ricerca non deve ricaricare la pagina
  root.addEventListener("submit", (e) => e.preventDefault());

  function reset() {
    keys.forEach((k) => {
      state[k] = defaults[k] ?? (k === "q" ? "" : ALL);
    });
    commit();
    root.querySelector('input[name="q"]')?.focus();
  }

  syncUI();
  onChange({ ...state });

  return { state, reset, set: (k, v) => ((state[k] = v), commit()) };
}

/** True se l'oggetto contiene tutti i termini cercati (ricerca AND, senza accenti). */
function matchesQuery(haystack, query) {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return true;
  const text = normalize(haystack);
  return terms.every((t) => text.includes(t));
}

/** Opzioni <option> per una select, con voce "Tutti" iniziale. */
function optionsHtml(values, allLabel) {
  return [`<option value="${ALL}">${esc(allLabel)}</option>`]
    .concat(values.map((v) => `<option value="${esc(v.value ?? v)}">${esc(v.label ?? v)}</option>`))
    .join("");
}

/** Pulsanti a chip per un gruppo di filtri, con conteggio. */
function chipsHtml(options) {
  return options
    .map(
      (o) =>
        `<li><button class="filter-chip" type="button" data-value="${esc(o.value)}" aria-pressed="false">${esc(o.label)}${
          o.count !== undefined ? `<span class="filter-chip__count">${o.count}</span>` : ""
        }</button></li>`
    )
    .join("");
}

LB.filters = { ALL, bindFilters, matchesQuery, optionsHtml, chipsHtml };
})(window.LB = window.LB || {});
