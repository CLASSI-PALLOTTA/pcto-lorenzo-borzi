/**
 * Header, menu mobile e footer comuni a tutte le pagine.
 * Le voci di menu sono definite una sola volta qui sotto.
 */
(function (LB) {
"use strict";

const { icon } = LB.icons;
const { esc, hasValue } = LB.utils;
const { initThemeToggle } = LB.theme;
const NAV = [
  { id: "home", label: "Home", href: "index.html" },
  { id: "chi-sono", label: "Chi sono", href: "chi-sono.html" },
  { id: "progetti", label: "Progetti", href: "progetti.html" },
  { id: "certificazioni", label: "Certificazioni", href: "certificazioni.html" },
  { id: "attestati", label: "Attestati", href: "attestati.html" },
  { id: "esperienze", label: "Esperienze", href: "esperienze.html" },
];

/** Costruisce i link di contatto validi (i campi vuoti o segnaposto vengono ignorati). */
function contactLinks(contatti = {}) {
  const defs = [
    { key: "email", icon: "mail", label: "Email", href: (v) => `mailto:${v}`, text: (v) => v },
    // accetta il nome utente (con o senza @) oppure l'indirizzo completo del profilo
    { key: "instagram", icon: "instagram", label: "Instagram", href: (v) => (/^https?:/i.test(v) ? v : `https://www.instagram.com/${v.replace(/^@/, "")}/`), text: (v) => (/^https?:/i.test(v) ? "Instagram" : `@${v.replace(/^@/, "")}`) },
    { key: "telefono", icon: "phone", label: "Telefono", href: (v) => `tel:${v.replace(/[^\d+]/g, "")}`, text: (v) => v },
    { key: "linkedin", icon: "linkedin", label: "LinkedIn", href: (v) => v, text: () => "LinkedIn" },
    { key: "github", icon: "github", label: "GitHub", href: (v) => v, text: () => "GitHub" },
    { key: "sitoWeb", icon: "globe", label: "Sito web", href: (v) => v, text: (v) => v.replace(/^https?:\/\//, "").replace(/\/$/, "") },
  ];
  return defs
    .filter((d) => hasValue(contatti[d.key]))
    .map((d) => {
      const v = String(contatti[d.key]).trim();
      return { icon: d.icon, label: d.label, href: d.href(v), text: d.text(v), external: /^https?:/i.test(d.href(v)) };
    });
}

function renderHeader(pageId, siteName) {
  const initials = siteName
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const links = NAV.map(
    (item) =>
      `<li><a class="nav__link" href="${item.href}"${item.id === pageId ? ' aria-current="page"' : ""}>${esc(item.label)}</a></li>`
  ).join("");

  return `
    <div class="container site-header__inner">
      <a class="brand" href="index.html" aria-label="${esc(siteName)} — torna alla Home">
        <span class="brand__mark" aria-hidden="true">${esc(initials)}</span>
        <span>${esc(siteName)}</span>
      </a>
      <nav class="nav" id="site-nav" aria-label="Navigazione principale">
        <ul class="nav__list">${links}</ul>
      </nav>
      <div class="header-actions">
        <!-- From Uiverse.io by Madflows - https://uiverse.io/Madflows/fresh-fireant-15
             MIT License, Copyright (c) Madflows (Folarin Lawal) -->
        <button class="theme-switch theme-toggle" type="button" aria-pressed="false" aria-label="Attiva tema scuro">
          <span class="theme-switch__slider" aria-hidden="true"></span>
        </button>
        <button class="icon-btn menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Apri il menu">
          ${icon("menu", "icon-menu")}${icon("close", "icon-close")}
        </button>
      </div>
    </div>`;
}

function initMobileMenu(header) {
  const toggle = header.querySelector(".menu-toggle");
  const nav = header.querySelector(".nav");
  if (!toggle || !nav) return;
  const mq = window.matchMedia("(max-width: 960px)");

  const setOpen = (open, { focusToggle = false } = {}) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Chiudi il menu" : "Apri il menu");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    if (open) nav.querySelector("a")?.focus();
    if (!open && focusToggle) toggle.focus();
  };

  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) setOpen(false, { focusToggle: true });
  });

  document.addEventListener("click", (e) => {
    if (nav.classList.contains("is-open") && !header.contains(e.target)) setOpen(false);
  });

  // Il menu si chiude quando si torna alla vista desktop
  mq.addEventListener?.("change", (e) => {
    if (!e.matches) setOpen(false);
  });

  // Chiude il menu se il focus da tastiera esce dal pannello
  nav.addEventListener("focusout", (e) => {
    if (mq.matches && nav.classList.contains("is-open") && !header.contains(e.relatedTarget)) setOpen(false);
  });
}

function initScrollState(header) {
  const update = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

function renderFooter(siteName, sito = {}, profilo = {}) {
  const year = new Date().getFullYear();
  const nav = NAV.map((i) => `<li><a href="${i.href}">${esc(i.label)}</a></li>`).join("");
  const contacts = contactLinks(profilo.contatti);
  // From Uiverse.io by dovatgabriel - https://uiverse.io/dovatgabriel/pretty-fireant-44
  // MIT License, Copyright (c) dovatgabriel (Gabriel)
  const contactHtml = contacts.length
    ? `<div class="social-card"><span aria-hidden="true">Contatti</span>${contacts
        .map(
          (c) =>
            `<a class="social-card__link" href="${esc(c.href)}" aria-label="${esc(c.label)}: ${esc(c.text)}" title="${esc(c.text)}"${c.external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${icon(c.icon)}</a>`
        )
        .join("")}</div>`
    : `<ul class="footer-links"><li><span class="ph" title="Compila la sezione contatti in data/profilo.js">[Contatti da inserire]</span></li></ul>`;

  const updated = hasValue(sito.ultimoAggiornamento)
    ? `Ultimo aggiornamento: ${esc(new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "long", year: "numeric" }).format(new Date(sito.ultimoAggiornamento)))}`
    : "";

  const descr = hasValue(sito.descrizioneFooter)
    ? esc(sito.descrizioneFooter)
    : "Portfolio personale: progetti, certificazioni ed esperienze del mio percorso.";

  return `
    <div class="container">
      <div class="site-footer__grid">
        <div class="site-footer__about">
          <a class="brand" href="index.html" aria-label="${esc(siteName)} — Home">
            <span class="brand__mark" aria-hidden="true">${esc(siteName.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase())}</span>
            <span>${esc(siteName)}</span>
          </a>
          <p style="margin-top: var(--sp-4)">${descr}</p>
        </div>
        <div>
          <h2>Sezioni</h2>
          <ul class="footer-links">${nav}</ul>
        </div>
        <div>
          <h2>Documenti</h2>
          <ul class="footer-links">
            <li><a href="chi-sono.html#cv">Curriculum vitae</a></li>
            <li><a href="certificazioni.html">Certificazioni</a></li>
            <li><a href="attestati.html">Attestati</a></li>
          </ul>
        </div>
        <div>
          <h2>Contatti</h2>
          ${contactHtml}
        </div>
      </div>
      <div class="site-footer__bottom">
        <p style="margin:0">© ${year} ${esc(siteName)}${updated ? ` · ${updated}` : ""}</p>
        <!-- From Uiverse.io by vinodjangid07 - https://uiverse.io/vinodjangid07/afraid-falcon-17
             MIT License, Copyright (c) vinodjangid07 (Vinod Jangid) -->
        <button class="top-btn" type="button" aria-label="Torna su">
          <svg class="top-btn__icon" viewBox="0 0 384 512" aria-hidden="true" focusable="false"><path d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>
        </button>
      </div>
    </div>`;
}

function initBackToTop(footer) {
  footer.querySelector(".top-btn")?.addEventListener("click", () => {
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
    // Riporta il focus all'inizio della pagina per chi naviga da tastiera
    document.querySelector(".skip-link")?.focus({ preventScroll: true });
  });
}

/** Inizializza header e footer. sito/profilo possono arrivare dopo (footer aggiornato in seguito). */
function initLayout({ pageId, siteName = "Lorenzo Borzì" }) {
  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");

  if (header) {
    header.innerHTML = renderHeader(pageId, siteName);
    initThemeToggle(header.querySelector(".theme-toggle"));
    initMobileMenu(header);
    initScrollState(header);
  }
  if (footer) {
    footer.innerHTML = renderFooter(siteName);
    initBackToTop(footer);
  }

  return {
    updateFooter(sito, profilo) {
      if (!footer) return;
      footer.innerHTML = renderFooter(siteName, sito, profilo);
      initBackToTop(footer);
    },
  };
}

LB.layout = { NAV, contactLinks, initLayout };
})(window.LB = window.LB || {});
