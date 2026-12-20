/**
 * Archivio progetti: ricerca testuale, filtri per categoria e anno, ordinamento.
 * Lo stato dei filtri è salvato nell'URL (es. progetti.html?categoria=PCTO&anno=2025).
 */
(function (LB) {
"use strict";

const { load, visible } = LB.data;
const { projectCard } = LB.cards;
const { ALL, bindFilters, chipsHtml, matchesQuery, optionsHtml } = LB.filters;
const { emptyState, errorState, reveal, skeletons, stagger } = LB.ui;
const { normalize, plural } = LB.utils;
const $ = (sel) => document.querySelector(sel);

/** Testo su cui avviene la ricerca. */
const haystack = (p) =>
  [p.titolo, p.sintesi, p.categoria, p.anno, p.contesto, p.ruolo, ...(p.tecnologie || []), ...(p.descrizione || [])].join(" ");

/**
 * Punteggio di pertinenza di un progetto rispetto ai termini cercati.
 * Viene usato solo quando c'è una ricerca attiva: i risultati con punteggio
 * più alto compaiono per primi (a parità di punteggio vale l'ordinamento scelto).
 */
function relevance(project, terms) {
  // TODO(human): assegna un punteggio in base a DOVE compaiono i termini.
  // Ora restituisce sempre 0, quindi vale solo l'ordinamento scelto (funziona già così).
  // Suggerimento: usa normalize() sui campi e confrontali con ogni termine in `terms`.
  return 0;
}

const SORTERS = {
  recenti: (a, b) => (b.anno || 0) - (a.anno || 0),
  "meno-recenti": (a, b) => (a.anno || 0) - (b.anno || 0),
  titolo: (a, b) => String(a.titolo).localeCompare(String(b.titolo), "it"),
};

async function init() {
  const grid = $("#projects-grid");
  const toolbar = $("#projects-toolbar");
  const status = $("#projects-status");
  grid.innerHTML = skeletons(3);

  let projects;
  try {
    const data = await load("progetti");
    projects = await visible(data.progetti || []);
  } catch (err) {
    grid.innerHTML = errorState(err);
    toolbar.hidden = true;
    return;
  }

  // Opzioni dei filtri ricavate automaticamente dai dati
  const categories = [...new Set(projects.map((p) => p.categoria).filter(Boolean))].sort((a, b) => a.localeCompare(b, "it"));
  const years = [...new Set(projects.map((p) => p.anno).filter(Boolean))].sort((a, b) => b - a);

  $("#filter-categoria").innerHTML = chipsHtml([
    { value: ALL, label: "Tutte", count: projects.length },
    ...categories.map((c) => ({ value: c, label: c, count: projects.filter((p) => p.categoria === c).length })),
  ]);
  $("#filter-anno").innerHTML = optionsHtml(years.map(String), "Tutti gli anni");

  bindFilters({
    root: toolbar,
    keys: ["q", "categoria", "anno", "ordine"],
    defaults: { q: "", categoria: ALL, anno: ALL, ordine: "recenti" },
    onChange(state) {
      const terms = normalize(state.q).split(/\s+/).filter(Boolean);
      const sorter = SORTERS[state.ordine] || SORTERS.recenti;

      const results = projects
        .filter((p) => state.categoria === ALL || p.categoria === state.categoria)
        .filter((p) => state.anno === ALL || String(p.anno) === state.anno)
        .filter((p) => matchesQuery(haystack(p), state.q))
        .map((p) => ({ p, score: terms.length ? relevance(p, terms) : 0 }))
        .sort((a, b) => b.score - a.score || sorter(a.p, b.p))
        .map((r) => r.p);

      const active = state.q || state.categoria !== ALL || state.anno !== ALL;
      status.innerHTML = active
        ? `<span><strong>${plural(results.length, "progetto", "progetti")}</strong> su ${projects.length}</span>`
        : `<span><strong>${plural(projects.length, "progetto", "progetti")}</strong> in archivio</span>`;
      $("#projects-reset").hidden = !active;

      if (!results.length) {
        grid.innerHTML = emptyState({
          title: projects.length ? "Nessun progetto trovato" : "Nessun progetto ancora",
          text: projects.length
            ? "Prova a modificare la ricerca o a rimuovere qualche filtro."
            : "Aggiungi il primo progetto in <code>data/progetti.js</code>.",
          iconName: "search",
          action: projects.length ? '<button class="btn btn--secondary" type="button" data-filter-reset-proxy>Azzera i filtri</button>' : "",
        });
        grid.querySelector("[data-filter-reset-proxy]")?.addEventListener("click", () => $("#projects-reset").click());
        return;
      }

      grid.innerHTML = results.map((p) => projectCard(p, { headingLevel: 2 })).join("");
      stagger(grid, 50);
      reveal(grid);
    },
  });
}

LB.pages = LB.pages || {};
LB.pages["progetti"] = init;
})(window.LB = window.LB || {});
