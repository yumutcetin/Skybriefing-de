// SkyBriefing – Beispielinhalte (Platzhalter). Echte Nachrichten ersetzen diese Einträge.
const ARTICLES = [
  { id: "lead", cat: "Start", icon: "✈", grad: "g-navy",
    title: "SkyBriefing geht an den Start",
    teaser: "Weltweite Luftfahrt-Nachrichten mit Bezug zu Deutschland – demokratisch, sachlich, in klarem Deutsch.",
    body: ["SkyBriefing bündelt die wichtigsten Nachrichten aus der weltweiten Luftfahrt, die Deutschland betreffen: Airlines, Flughäfen, Industrie, Politik, Arbeitswelt, Nachhaltigkeit und Sicherheit.",
           "Unser Anspruch: kurze, verständliche Nachrichten statt langer Analysen. Jeden Morgen fassen wir die fünf wichtigsten Themen im Morgen-Briefing zusammen.",
           "Dieser Beitrag ist ein Beispieltext und wird durch echte Redaktionsinhalte ersetzt."] },
  { id: "a1", cat: "Airlines", icon: "🛫", grad: "g-sky",
    title: "Beispiel: Neue Strecken ab deutschen Flughäfen",
    teaser: "Hier berichten wir über neue Verbindungen, Flotten und Tarife der Fluggesellschaften.",
    body: ["Beispieltext: In dieser Rubrik erscheinen Nachrichten zu Streckennetzen, Flugzeugflotten und Preisen – immer mit Blick darauf, was sich für Reisende in Deutschland ändert.",
           "Quellen sind Pressemitteilungen der Airlines, Flughäfen und Behörden. Wir schreiben in eigenen Worten und nennen die Quelle."] },
  { id: "a2", cat: "Flughäfen", icon: "🏢", grad: "g-teal",
    title: "Beispiel: Verkehrszahlen der deutschen Flughäfen",
    teaser: "Von Hamburg bis München: Betrieb, Ausbau und Passagierzahlen.",
    body: ["Beispieltext: Monatlich veröffentlichen die Flughäfen ihre Verkehrszahlen. Wir ordnen sie kurz ein und vergleichen mit dem Vorjahr.",
           "Auch Bauprojekte, Nachtflugregeln und Anbindung an Bahn und ÖPNV gehören in diese Rubrik."] },
  { id: "a3", cat: "Industrie", icon: "🏭", grad: "g-slate",
    title: "Beispiel: Airbus, Boeing und die Zulieferer",
    teaser: "Aufträge, Auslieferungen und Technik aus der Luftfahrtindustrie.",
    body: ["Beispieltext: Die Luftfahrtindustrie ist ein wichtiger Arbeitgeber in Deutschland. Wir berichten über Aufträge, Produktionszahlen und neue Flugzeugprogramme.",
           "Dabei bleiben wir sachlich und verzichten auf Börsenkommentare."] },
  { id: "a4", cat: "Politik", icon: "🏛️", grad: "g-red",
    title: "Beispiel: Entscheidungen aus Berlin und Brüssel",
    teaser: "Luftverkehrsteuer, Verbraucherschutz, Regulierung – verständlich erklärt.",
    body: ["Beispieltext: Politische Entscheidungen wirken direkt auf Ticketpreise, Arbeitsplätze und Klimaschutz. Wir erklären, was beschlossen wurde und wen es betrifft.",
           "Unsere Haltung ist demokratisch; wir berichten, statt zu kommentieren."] },
  { id: "a5", cat: "Arbeitswelt", icon: "🧑‍✈️", grad: "g-amber",
    title: "Beispiel: Tarifverhandlungen in der Luftfahrt",
    teaser: "Piloten, Kabine, Bodenpersonal: Arbeitsbedingungen und Verhandlungen.",
    body: ["Beispieltext: Hinter jedem Flug stehen Menschen. Wir berichten über Tarifverhandlungen, Arbeitszeiten und Personalien bei Airlines, Flughäfen und Dienstleistern.",
           "Stimmen der Beschäftigten und ihrer Gewerkschaften gehören für uns selbstverständlich dazu."] },
  { id: "a6", cat: "Arbeitswelt", icon: "🧳", grad: "g-green",
    title: "Beispiel: Fachkräftemangel am Boden",
    teaser: "Gepäckabfertigung, Sicherheit, Technik: Wo Personal fehlt.",
    body: ["Beispieltext: An vielen Flughäfen fehlt Personal. Wir zeigen, welche Berufe gesucht sind und was Arbeitgeber und Politik dagegen tun."] },
  { id: "a7", cat: "Nachhaltigkeit", icon: "🌱", grad: "g-green",
    title: "Beispiel: SAF und effizientere Flugzeuge",
    teaser: "Wie die Luftfahrt ihren CO₂-Ausstoß senken will.",
    body: ["Beispieltext: Nachhaltiger Flugkraftstoff (SAF), neue Triebwerke und leichtere Flugzeuge: Wir verfolgen, was davon in Deutschland ankommt und was es bringt."] },
  { id: "a8", cat: "Sicherheit", icon: "🛡️", grad: "g-navy",
    title: "Beispiel: Sicherheit im Luftverkehr",
    teaser: "Zwischenfälle, Untersuchungen und neue Vorschriften – nüchtern berichtet.",
    body: ["Beispieltext: Bei Zwischenfällen berichten wir nur gesicherte Fakten und verweisen auf die zuständigen Untersuchungsstellen. Spekulationen überlassen wir anderen."] },
  { id: "a9", cat: "Airlines", icon: "🎫", grad: "g-sky",
    title: "Beispiel: Was sich bei Tickets und Gebühren ändert",
    teaser: "Handgepäck, Sitzplatzwahl, Umbuchung: Regeln im Überblick.",
    body: ["Beispieltext: Airlines ändern laufend ihre Tarifregeln. Wir fassen die Änderungen kurz zusammen, damit Reisende nicht überrascht werden."] },
];

const CATS = ["alle", "Airlines", "Flughäfen", "Industrie", "Politik", "Arbeitswelt", "Nachhaltigkeit", "Sicherheit"];
const grid = document.getElementById("grid");
const workGrid = document.getElementById("work-grid");
const filtersEl = document.getElementById("filters");
const emptyEl = document.getElementById("empty");
let activeFilter = "alle";

function cardHTML(a) {
  return `<article class="card card-click" data-article="${a.id}" tabindex="0" role="button" aria-label="Artikel öffnen: ${a.title}">
    <div class="card-visual ${a.grad}" aria-hidden="true"><span>${a.icon}</span></div>
    <span class="kicker">${a.cat} · Beispiel</span>
    <h3>${a.title}</h3>
    <p>${a.teaser}</p>
    <p class="meta">Redaktion · Beispielinhalt</p>
  </article>`;
}

function renderGrid() {
  const items = ARTICLES.filter(a => a.id !== "lead" && (activeFilter === "alle" || a.cat === activeFilter));
  grid.innerHTML = items.map(cardHTML).join("");
  emptyEl.hidden = items.length > 0;
  bindCards(grid);
}

function renderFilters() {
  filtersEl.innerHTML = CATS.map(c =>
    `<button class="filter-btn${c === activeFilter ? " active" : ""}" data-filter="${c}">${c === "alle" ? "Alle" : c}</button>`).join("");
  filtersEl.querySelectorAll(".filter-btn").forEach(b =>
    b.addEventListener("click", () => setFilter(b.dataset.filter)));
}

function setFilter(cat) {
  activeFilter = cat;
  renderFilters();
  renderGrid();
}

function bindCards(scope) {
  scope.querySelectorAll("[data-article]").forEach(el => {
    el.addEventListener("click", () => openArticle(el.dataset.article));
    el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openArticle(el.dataset.article); } });
  });
}

// Morgen-Briefing: erste fünf Themen
document.getElementById("briefing-list").innerHTML =
  ARTICLES.slice(1, 6).map(a => `<li><a href="#" data-article="${a.id}"><strong>${a.cat}:</strong> ${a.title.replace("Beispiel: ", "")}</a></li>`).join("");
bindCards(document.getElementById("briefing-list"));
bindCards(document.querySelector(".hero"));

workGrid.innerHTML = ARTICLES.filter(a => a.cat === "Arbeitswelt").map(cardHTML).join("");
bindCards(workGrid);

// Masthead-Navigation setzt den Filter
document.querySelectorAll(".cats a[data-filter]").forEach(a =>
  a.addEventListener("click", () => setFilter(a.dataset.filter)));

// Datum im Kopf
document.getElementById("today").textContent =
  new Date().toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

// Modal
const modal = document.getElementById("modal");
function openArticle(id) {
  const a = ARTICLES.find(x => x.id === id);
  if (!a) return;
  document.getElementById("modal-visual").textContent = a.icon;
  document.getElementById("modal-visual").className = "modal-visual " + a.grad;
  document.getElementById("modal-kicker").textContent = a.cat + " · Beispiel";
  document.getElementById("modal-title").textContent = a.title;
  document.getElementById("modal-meta").textContent = "Redaktion SkyBriefing · Beispielinhalt (Platzhalter)";
  document.getElementById("modal-body").innerHTML = a.body.map(p => `<p>${p}</p>`).join("");
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("modal-close").focus();
}
function closeModal() { modal.hidden = true; document.body.style.overflow = ""; }
document.getElementById("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

// Newsletter (Platzhalter, noch kein Versand) – Einwilligung (DSGVO/KVKK) ist Pflicht
document.getElementById("newsletter-form").addEventListener("submit", e => {
  e.preventDefault();
  const msg = document.getElementById("newsletter-msg");
  const email = document.getElementById("newsletter-email");
  const consent = document.getElementById("newsletter-consent");
  if (!email.value || !email.checkValidity()) {
    msg.textContent = "Bitte geben Sie eine gültige E-Mail-Adresse ein.";
    email.focus();
    return;
  }
  if (!consent.checked) {
    msg.textContent = "Bitte bestätigen Sie die Einwilligung zum Newsletter-Versand (Datenschutzerklärung).";
    consent.focus();
    return;
  }
  msg.textContent =
    "Vielen Dank! Die Anmeldung wird mit dem offiziellen Start freigeschaltet (Double-Opt-in).";
  e.target.reset();
});

renderFilters();
renderGrid();
