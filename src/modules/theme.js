/**
 * Gestione tema chiaro/scuro.
 * Il tema iniziale viene applicato da uno script inline nell'<head> di ogni pagina
 * (per evitare il "flash" di colori sbagliati); qui gestiamo il pulsante.
 */
(function (LB) {
"use strict";

const STORAGE_KEY = "lb-theme";

function currentTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* localStorage non disponibile (es. navigazione privata): il tema vale solo per la sessione */
  }
}

function applyTheme(theme) {
  const root = document.documentElement;
  root.classList.add("theme-transition");
  root.setAttribute("data-theme", theme);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#141517" : "#f4f4f2");
  window.setTimeout(() => root.classList.remove("theme-transition"), 300);
}

function updateButton(btn) {
  const dark = currentTheme() === "dark";
  btn.setAttribute("aria-pressed", String(dark));
  btn.setAttribute("aria-label", dark ? "Attiva tema chiaro" : "Attiva tema scuro");
  btn.title = dark ? "Tema chiaro" : "Tema scuro";
}

function initThemeToggle(btn) {
  if (!btn) return;
  updateButton(btn);
  btn.addEventListener("click", () => {
    // L'interruttore si anima da solo (CSS su aria-pressed): niente attesa
    const next = currentTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
    saveTheme(next);
    updateButton(btn);
  });

  // Se l'utente non ha mai scelto, segui il tema di sistema anche quando cambia
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener?.("change", (e) => {
    let stored = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch {
      /* ignorato */
    }
    if (!stored) {
      applyTheme(e.matches ? "dark" : "light");
      updateButton(btn);
    }
  });
}

LB.theme = { currentTheme, initThemeToggle };
})(window.LB = window.LB || {});
