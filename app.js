(() => {
  const D = window.LEX_CIVIL_DATA;
  const STORAGE_KEY = "lex-civilis-acto-juridico-v1";
  const app = document.getElementById("app");
  const toast = document.getElementById("toast");

  const navItems = [
    { id: "escritorio", label: "Escritorio", icon: "layout-dashboard" },
    { id: "ruta", label: "Ruta", icon: "route" },
    { id: "codex", label: "Codex", icon: "book-open" },
    { id: "articulos", label: "Artículos", icon: "hash" },
    { id: "practica", label: "Práctica", icon: "scan-search" },
    { id: "oral", label: "Oral", icon: "mic" },
    { id: "errores", label: "Errores", icon: "radar" }
  ];

  const defaultState = {
    route: "escritorio",
    selectedModule: D.modules[0]?.id,
    selectedCodex: D.codexEntries[0]?.concepto,
    codexQuery: "",
    mode: "articulo-exacto",
    exactIndex: 0,
    inverseIndex: 0,
    diagnosisIndex: 0,
    differenceIndex: 0,
    oralIndex: 0,
    answers: {},
    routeProgress: {},
    confidence: {},
    errors: [],
    oralRevealed: false,
    practicedOral: [],
    installDismissed: false
  };

  let toastTimer = null;
  let deferredInstallPrompt = null;
  let state = loadState();

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return mergeState(defaultState, saved || {});
    } catch (error) {
      return clone(defaultState);
    }
  }

  function mergeState(base, saved) {
    const merged = clone(base);
    Object.entries(saved).forEach(([key, value]) => {
      if (value && typeof value === "object" && !Array.isArray(value) && merged[key]) {
        merged[key] = { ...merged[key], ...value };
      } else {
        merged[key] = value;
      }
    });
    return merged;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      showToast("El archivo local se resistió a guardar progreso. Reintenta en este navegador.");
    }
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function icon(name) {
    return `<i data-lucide="${name}" aria-hidden="true"></i>`;
  }

  function refreshIcons() {
    if (window.lucide) {
      window.lucide.createIcons({ attrs: { "stroke-width": 1.8 } });
    }
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("visible");
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 2800);
  }

  function setRoute(route) {
    state.route = navItems.some((item) => item.id === route) ? route : "escritorio";
    saveState();
    render();
  }

  function currentModule() {
    return D.modules.find((module) => module.id === state.selectedModule) || D.modules[0];
  }

  function currentCodexEntries() {
    const query = normalize(state.codexQuery);
    if (!query) return D.codexEntries;
    return D.codexEntries.filter((entry) => {
      const haystack = [
        entry.concepto,
        entry.articulo,
        entry["definición_20_palabras"],
        entry["explicación_80_20"],
        entry.desarrollo_doctrinal,
        entry.error_frecuente
      ].join(" ");
      return normalize(haystack).includes(query);
    });
  }

  function currentCodexEntry() {
    const entries = currentCodexEntries();
    return entries.find((entry) => entry.concepto === state.selectedCodex) || entries[0] || D.codexEntries[0];
  }

  function normalize(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }

  function percent(part, total) {
    return total ? Math.round((part / total) * 100) : 0;
  }

  function routeKey(moduleId, phase) {
    return `${moduleId}::${phase}`;
  }

  function completedRouteCount(module) {
    return module.phases.filter((phase) => state.routeProgress[routeKey(module.id, phase)]).length;
  }

  function stats() {
    const phaseTotal = D.modules.reduce((sum, module) => sum + module.phases.length, 0);
    const phaseDone = D.modules.reduce((sum, module) => sum + completedRouteCount(module), 0);
    const articleMastered = D.articleMemory.filter((entry) => (state.confidence[entry.concepto] || 0) >= 4).length;
    const unresolved = state.errors.filter((error) => !error.resolved).length;
    return {
      phaseTotal,
      phaseDone,
      routePct: percent(phaseDone, phaseTotal),
      articleMastered,
      articleTotal: D.articleMemory.length,
      articlePct: percent(articleMastered, D.articleMemory.length),
      unresolved,
      oralDone: state.practicedOral.length,
      oralTotal: D.oralPrompts.length,
      oralPct: percent(state.practicedOral.length, D.oralPrompts.length)
    };
  }

  function render() {
    createNav();
    const views = {
      escritorio: renderDashboard,
      ruta: renderRoute,
      codex: renderCodex,
      articulos: renderArticles,
      practica: renderPractice,
      oral: renderOral,
      errores: renderErrors
    };
    app.innerHTML = (views[state.route] || renderDashboard)();
    app.focus({ preventScroll: true });
    refreshIcons();
  }

  function createNav() {
    const top = document.querySelector(".top-nav");
    const bottom = document.querySelector(".bottom-nav");
    if (!top || !bottom) return;
    top.innerHTML = navItems.map((item) => navButton(item)).join("");
    bottom.innerHTML = navItems
      .filter((item) => ["escritorio", "ruta", "codex", "practica", "errores"].includes(item.id))
      .map((item) => navButton(item))
      .join("");
  }

  function navButton(item) {
    return `
      <button class="nav-button ${item.id === state.route ? "active" : ""}" type="button" data-route="${item.id}" title="${escapeHtml(item.label)}">
        ${icon(item.icon)}
        <span>${escapeHtml(item.label)}</span>
      </button>
    `;
  }

  function pageTitle(eyebrow, title, body) {
    return `
      <section class="page-title">
        <div class="eyebrow">${escapeHtml(eyebrow)}</div>
        <h1>${escapeHtml(title)}</h1>
        <p>${escapeHtml(body)}</p>
      </section>
    `;
  }

  function renderDashboard() {
    const s = stats();
    const suggested = [
      "3 minutos: recita art. 1444, 1445, 1448, 1681 y 1682 sin mirar.",
      "9 minutos: modo Artículo exacto hasta fallar dos veces.",
      "8 minutos: un caso de diagnóstico jurídico con sanción y efecto.",
      "5 minutos: respuesta oral en 20 segundos, luego en 1 minuto."
    ];

    return `
      <section class="view dashboard-grid">
        <div class="hero-study">
          <div class="scanline"></div>
          <div class="eyebrow">Archivo civil I cargado</div>
          <h1>${escapeHtml(D.appName)}</h1>
          <p>${escapeHtml(D.subtitle)}. Estudio serio de acto jurídico, artículos de memoria, casos y oral de grado con una capa cyberpunk noir que no interrumpe el expediente.</p>
          <div class="hero-actions">
            <button class="button primary" type="button" data-route="practica">${icon("scan-search")}Entrar a práctica</button>
            <button class="button" type="button" data-route="articulos">${icon("hash")}Artículos de memoria</button>
            <button class="button ghost" type="button" data-route="oral">${icon("mic")}Simular oral</button>
          </div>
          <div class="source-strip">
            ${D.sources.map((source) => `<span>${escapeHtml(source)}</span>`).join("")}
          </div>
        </div>

        <aside class="status-panel">
          <h2>Panel de dominio</h2>
          ${metric("Ruta", s.routePct, `${s.phaseDone}/${s.phaseTotal} etapas`)}
          ${metric("Artículos", s.articlePct, `${s.articleMastered}/${s.articleTotal} con confianza alta`)}
          ${metric("Oral", s.oralPct, `${s.oralDone}/${s.oralTotal} pautas practicadas`)}
          <div class="alert-chip ${s.unresolved ? "danger" : "stable"}">
            ${icon(s.unresolved ? "triangle-alert" : "shield-check")}
            <span>${s.unresolved ? `${s.unresolved} errores pendientes` : "Sin errores pendientes"}</span>
          </div>
        </aside>

        <section class="panel wide">
          <div class="section-heading">
            <div>
              <span class="kicker">Sesión sugerida</span>
              <h2>25 minutos de estudio con fricción útil</h2>
            </div>
            <button class="button small" type="button" data-route="practica">${icon("play")}Comenzar</button>
          </div>
          <ol class="study-list">
            ${suggested.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
          </ol>
        </section>

        <section class="panel wide">
          <div class="section-heading">
            <div>
              <span class="kicker">Arquitectura jurídica</span>
              <h2>Existencia, validez y eficacia</h2>
            </div>
          </div>
          <div class="triad-grid">
            ${triadCard("Existencia", "Voluntad, objeto, causa y solemnidades cuando la ley las exige.", "Sin pulso jurídico: inexistencia o nulidad absoluta según tesis.")}
            ${triadCard("Validez", "Capacidad, voluntad exenta de vicios, objeto lícito y causa lícita.", "El acto nace, pero puede caer por nulidad absoluta o relativa.")}
            ${triadCard("Eficacia", "Producción de efectos queridos o atribuidos por la ley frente a partes y terceros.", "Puede haber inoponibilidad, resolución, resciliación, revocación o caducidad.")}
          </div>
        </section>

        <section class="panel wide">
          <div class="section-heading">
            <div>
              <span class="kicker">Ingeniería del aprendizaje</span>
              <h2>Reglas de estudio integradas</h2>
            </div>
          </div>
          <div class="principle-grid">
            ${D.studyPrinciples.map((principle) => `<div class="principle">${icon("zap")}<span>${escapeHtml(principle)}</span></div>`).join("")}
          </div>
        </section>

        <section class="module-preview wide">
          ${D.modules.map((module) => renderModuleMini(module)).join("")}
        </section>
      </section>
    `;
  }

  function metric(label, value, detail) {
    return `
      <div class="metric">
        <div class="metric-top">
          <span>${escapeHtml(label)}</span>
          <strong>${value}%</strong>
        </div>
        <div class="meter" aria-label="${escapeHtml(label)} ${value}%"><span style="width:${value}%"></span></div>
        <small>${escapeHtml(detail)}</small>
      </div>
    `;
  }

  function triadCard(title, body, effect) {
    return `
      <article class="triad-card">
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(body)}</p>
        <strong>${escapeHtml(effect)}</strong>
      </article>
    `;
  }

  function renderModuleMini(module) {
    const done = completedRouteCount(module);
    const pct = percent(done, module.phases.length);
    return `
      <article class="module-mini">
        <span>${escapeHtml(module.module)}</span>
        <h3>${escapeHtml(module.title)}</h3>
        <p>${escapeHtml(module.thesis)}</p>
        <div class="mini-footer">
          <small>${pct}% ruta</small>
          <button class="icon-button" type="button" data-action="select-module-route" data-module="${escapeHtml(module.id)}" title="Abrir módulo">
            ${icon("arrow-right")}
          </button>
        </div>
      </article>
    `;
  }

  function renderRoute() {
    const module = currentModule();
    const done = completedRouteCount(module);
    return `
      <section class="view">
        ${pageTitle("Ruta de dominio", "Del diagnóstico al repaso final", "Cada módulo sigue una secuencia de aprendizaje: medir, estudiar, recuperar, aplicar, decir en voz alta y repasar.")}
        <div class="route-layout">
          <aside class="module-list panel">
            ${D.modules.map((item) => {
              const pct = percent(completedRouteCount(item), item.phases.length);
              return `
                <button class="module-row ${item.id === module.id ? "active" : ""}" type="button" data-action="select-module" data-module="${escapeHtml(item.id)}">
                  <span>${escapeHtml(item.module)}</span>
                  <strong>${escapeHtml(item.title)}</strong>
                  <small>${pct}% completado</small>
                </button>
              `;
            }).join("")}
          </aside>

          <section class="panel module-detail">
            <div class="section-heading">
              <div>
                <span class="kicker">${escapeHtml(module.module)} · ${escapeHtml(module.priority)}</span>
                <h2>${escapeHtml(module.title)}</h2>
              </div>
              <span class="count-pill">${done}/${module.phases.length}</span>
            </div>
            <p class="lead">${escapeHtml(module.thesis)}</p>

            <div class="phase-grid">
              ${module.phases.map((phase) => {
                const key = routeKey(module.id, phase);
                const active = Boolean(state.routeProgress[key]);
                return `
                  <button class="phase ${active ? "done" : ""}" type="button" data-action="toggle-phase" data-module="${escapeHtml(module.id)}" data-phase="${escapeHtml(phase)}">
                    ${icon(active ? "check" : "circle")}
                    <span>${escapeHtml(phase)}</span>
                  </button>
                `;
              }).join("")}
            </div>

            <div class="detail-grid">
              <div>
                <h3>Temario exigible</h3>
                <div class="tag-cloud">
                  ${module.topics.map((topic) => `<span>${escapeHtml(topic)}</span>`).join("")}
                </div>
              </div>
              <div>
                <h3>Artículos ancla</h3>
                <div class="tag-cloud amber">
                  ${module.anchorArticles.map((article) => `<span>${escapeHtml(article)}</span>`).join("")}
                </div>
              </div>
            </div>

            <div class="exam-card">
              <h3>Movimiento de examen</h3>
              <p>${escapeHtml(module.examMove)}</p>
              <strong>${escapeHtml(module.memoryHook)}</strong>
            </div>
          </section>
        </div>
      </section>
    `;
  }

  function renderCodex() {
    const entries = currentCodexEntries();
    const entry = currentCodexEntry();
    const labels = {
      concepto: "Concepto",
      articulo: "Artículo",
      "definición_20_palabras": "Definición en 20 palabras",
      "explicación_80_20": "Explicación 80/20",
      desarrollo_doctrinal: "Desarrollo doctrinal",
      ejemplo_simple: "Ejemplo simple",
      ejemplo_difícil: "Ejemplo difícil",
      error_frecuente: "Error frecuente",
      pregunta_oral: "Pregunta oral",
      respuesta_20_segundos: "Respuesta en 20 segundos",
      respuesta_1_minuto: "Respuesta en 1 minuto",
      conexión_con_otros_conceptos: "Conexión con otros conceptos",
      sanción_o_efecto: "Sanción o efecto",
      nivel_de_memorización: "Nivel de memorización"
    };

    return `
      <section class="view">
        ${pageTitle("Codex doctrinal", "Cada entrada sirve para estudiar y responder", "No hay entradas decorativas: concepto, artículo, doctrina, ejemplos, error típico y respuesta oral.")}
        <div class="codex-layout">
          <aside class="panel codex-index">
            <label class="search-box">
              ${icon("search")}
              <input type="search" value="${escapeHtml(state.codexQuery)}" placeholder="Buscar concepto, artículo o sanción" data-action="codex-search">
            </label>
            <div class="index-count">${entries.length} entradas encontradas</div>
            <div class="codex-list">
              ${entries.map((item) => `
                <button class="codex-row ${entry && item.concepto === entry.concepto ? "active" : ""}" type="button" data-action="select-codex" data-concept="${escapeHtml(item.concepto)}">
                  <span>${escapeHtml(item.articulo)}</span>
                  <strong>${escapeHtml(item.concepto)}</strong>
                </button>
              `).join("")}
            </div>
          </aside>

          <article class="panel codex-detail">
            ${entry ? `
              <div class="section-heading">
                <div>
                  <span class="kicker">${escapeHtml(entry.tipo === "artículo" ? "Artículo de memoria" : "Concepto doctrinal")}</span>
                  <h2>${escapeHtml(entry.concepto)}</h2>
                </div>
                <span class="article-badge">${escapeHtml(entry.articulo)}</span>
              </div>
              <div class="codex-fields">
                ${D.requiredCodexFields.map((field) => `
                  <section class="field-block">
                    <h3>${escapeHtml(labels[field] || field)}</h3>
                    <p>${escapeHtml(entry[field])}</p>
                  </section>
                `).join("")}
              </div>
              <div class="confidence-bar">
                <span>Confianza de memoria</span>
                ${[1, 2, 3, 4, 5].map((level) => `
                  <button class="${(state.confidence[entry.concepto] || 0) >= level ? "lit" : ""}" type="button" data-action="confidence" data-key="${escapeHtml(entry.concepto)}" data-level="${level}" title="Nivel ${level}">
                    ${level}
                  </button>
                `).join("")}
              </div>
            ` : emptyState("Sin entradas", "La búsqueda dejó el archivo vacío. Ajusta el término y vuelve a entrar al neón.")}
          </article>
        </div>
      </section>
    `;
  }

  function renderArticles() {
    const mastered = D.articleMemory.filter((entry) => (state.confidence[entry.concepto] || 0) >= 4).length;
    return `
      <section class="view">
        ${pageTitle("Artículos de memoria", "Normas que deben aparecer rápido en la mente", "No se muestran textos literales completos cuando no hay certeza: referencia, utilidad, caso, error típico y efecto.")}
        <div class="panel memory-command">
          <div>
            <span class="kicker">Sistema de memoria</span>
            <h2>${mastered}/${D.articleMemory.length} artículos con confianza alta</h2>
            <p>Entrena ida y vuelta: concepto hacia artículo, artículo hacia institución, y caso hacia sanción. La memoria legal necesita varias puertas de entrada.</p>
          </div>
          <div class="hero-actions">
            <button class="button primary" type="button" data-action="mode-route" data-mode="articulo-exacto">${icon("hash")}Artículo exacto</button>
            <button class="button" type="button" data-action="mode-route" data-mode="articulo-inverso">${icon("rotate-ccw")}Artículo inverso</button>
          </div>
        </div>
        <section class="article-grid">
          ${D.articleMemory.map((entry) => {
            const confidence = state.confidence[entry.concepto] || 0;
            return `
              <article class="article-card">
                <div class="article-card-top">
                  <span>${escapeHtml(entry.articulo)}</span>
                  <div class="dots" aria-label="Confianza ${confidence} de 5">
                    ${[1, 2, 3, 4, 5].map((level) => `<i class="${confidence >= level ? "on" : ""}"></i>`).join("")}
                  </div>
                </div>
                <h3>${escapeHtml(entry.concepto)}</h3>
                <p>${escapeHtml(entry["explicación_80_20"])}</p>
                <small>${escapeHtml(entry.sanción_o_efecto)}</small>
                <button class="text-button" type="button" data-action="open-codex" data-concept="${escapeHtml(entry.concepto)}">
                  Ver entrada completa ${icon("arrow-right")}
                </button>
              </article>
            `;
          }).join("")}
        </section>
      </section>
    `;
  }

  function renderPractice() {
    const mode = D.modes.find((item) => item.id === state.mode) || D.modes[0];
    return `
      <section class="view">
        ${pageTitle("Práctica", "Recuperación activa bajo lluvia de neón", "El sistema registra errores frecuentes y los convierte en repaso. Si fallas, el expediente vuelve.")}
        <div class="mode-tabs">
          ${D.modes.map((item) => `
            <button class="${item.id === mode.id ? "active" : ""}" type="button" data-action="select-mode" data-mode="${escapeHtml(item.id)}">
              ${icon(item.icon)}
              <span>${escapeHtml(item.label)}</span>
            </button>
          `).join("")}
        </div>
        <section class="panel practice-panel">
          <div class="section-heading">
            <div>
              <span class="kicker">${escapeHtml(mode.label)}</span>
              <h2>${escapeHtml(mode.description)}</h2>
            </div>
          </div>
          ${renderPracticeMode(mode.id)}
        </section>
      </section>
    `;
  }

  function renderPracticeMode(mode) {
    if (mode === "articulo-inverso") return renderInverseMode();
    if (mode === "diagnostico") return renderDiagnosisMode();
    if (mode === "diferencias") return renderDifferenceMode();
    return renderExactMode();
  }

  function getArticleOptions(index, kind) {
    const total = D.articleMemory.length;
    const offsets = [0, 7, 13, 23];
    const options = offsets.map((offset) => D.articleMemory[(index + offset) % total]);
    const unique = [];
    options.forEach((item) => {
      if (!unique.some((entry) => entry.articulo === item.articulo)) unique.push(item);
    });
    while (unique.length < 4) {
      const item = D.articleMemory[(index + unique.length * 5 + 1) % total];
      if (!unique.some((entry) => entry.articulo === item.articulo)) unique.push(item);
    }
    return unique.map((item) => ({
      key: kind === "article" ? item.articulo : item.concepto,
      label: kind === "article" ? item.articulo : item.concepto,
      detail: kind === "article" ? item.concepto : item["explicación_80_20"]
    }));
  }

  function renderExactMode() {
    const index = state.exactIndex % D.articleMemory.length;
    const entry = D.articleMemory[index];
    const answer = state.answers[`exact-${index}`];
    const options = getArticleOptions(index, "article");
    return `
      <div class="quiz-card">
        <span class="kicker">Concepto detectado</span>
        <h3>${escapeHtml(entry.concepto)}</h3>
        <p>${escapeHtml(entry["explicación_80_20"])}</p>
        <div class="option-grid">
          ${options.map((option) => answerButton("exact", index, option, entry.articulo, answer)).join("")}
        </div>
        ${answer ? renderArticleFeedback(answer === entry.articulo, entry) : ""}
        <div class="practice-actions">
          <button class="button small" type="button" data-action="practice-prev" data-kind="exact">${icon("arrow-left")}Anterior</button>
          <button class="button primary small" type="button" data-action="practice-next" data-kind="exact">Siguiente${icon("arrow-right")}</button>
        </div>
      </div>
    `;
  }

  function renderInverseMode() {
    const index = state.inverseIndex % D.articleMemory.length;
    const entry = D.articleMemory[index];
    const answer = state.answers[`inverse-${index}`];
    const options = getArticleOptions(index, "concept");
    return `
      <div class="quiz-card">
        <span class="kicker">Artículo detectado</span>
        <h3>${escapeHtml(entry.articulo)}</h3>
        <p>¿Qué regula esta norma dentro del mapa de Derecho Civil I?</p>
        <div class="option-grid">
          ${options.map((option) => answerButton("inverse", index, option, entry.concepto, answer)).join("")}
        </div>
        ${answer ? renderArticleFeedback(answer === entry.concepto, entry) : ""}
        <div class="practice-actions">
          <button class="button small" type="button" data-action="practice-prev" data-kind="inverse">${icon("arrow-left")}Anterior</button>
          <button class="button primary small" type="button" data-action="practice-next" data-kind="inverse">Siguiente${icon("arrow-right")}</button>
        </div>
      </div>
    `;
  }

  function answerButton(type, index, option, correct, answer) {
    const selected = answer === option.key;
    const resultClass = !answer ? "" : option.key === correct ? "correct" : selected ? "wrong" : "dim";
    return `
      <button class="option ${resultClass}" type="button" data-action="answer-${type}" data-index="${index}" data-answer="${escapeHtml(option.key)}">
        <strong>${escapeHtml(option.label)}</strong>
        <span>${escapeHtml(option.detail)}</span>
      </button>
    `;
  }

  function renderArticleFeedback(correct, entry) {
    return `
      <div class="feedback ${correct ? "ok" : "bad"}">
        <strong>${correct ? "Diagnóstico correcto. La realidad jurídica permanece estable." : "Anomalía detectada. El artículo invocado no sostiene el expediente."}</strong>
        <p><b>Respuesta:</b> ${escapeHtml(entry.articulo)} · ${escapeHtml(entry.concepto)}. ${escapeHtml(entry.sanción_o_efecto)}</p>
      </div>
    `;
  }

  function renderDiagnosisMode() {
    const index = state.diagnosisIndex % D.diagnosticCases.length;
    const item = D.diagnosticCases[index];
    const answer = state.answers[`diagnosis-${index}`];
    const correct = answer !== undefined && Number(answer) === item.answerIndex;
    return `
      <div class="case-file">
        <div class="case-header">
          <span class="kicker">Caso ${index + 1}/${D.diagnosticCases.length}</span>
          <h3>${escapeHtml(item.title)}</h3>
        </div>
        <p class="case-facts">${escapeHtml(item.facts)}</p>
        <h4>${escapeHtml(item.question)}</h4>
        <div class="option-grid">
          ${item.options.map((option, optionIndex) => {
            const selected = Number(answer) === optionIndex;
            const resultClass = answer === undefined ? "" : optionIndex === item.answerIndex ? "correct" : selected ? "wrong" : "dim";
            return `
              <button class="option ${resultClass}" type="button" data-action="answer-diagnosis" data-index="${index}" data-answer="${optionIndex}">
                <strong>${escapeHtml(option)}</strong>
              </button>
            `;
          }).join("")}
        </div>
        ${answer !== undefined ? `
          <div class="feedback ${correct ? "ok" : "bad"}">
            <strong>${correct ? escapeHtml(item.feedback) : "El expediente se torció. Revisa requisito, institución, artículo, sanción y efecto."}</strong>
            ${diagnosisMatrix(item.correct)}
          </div>
        ` : ""}
        <div class="practice-actions">
          <button class="button small" type="button" data-action="practice-prev" data-kind="diagnosis">${icon("arrow-left")}Anterior</button>
          <button class="button primary small" type="button" data-action="practice-next" data-kind="diagnosis">Siguiente${icon("arrow-right")}</button>
        </div>
      </div>
    `;
  }

  function diagnosisMatrix(correct) {
    return `
      <div class="diagnosis-matrix">
        ${Object.entries(correct).map(([label, value]) => `
          <div>
            <span>${escapeHtml(label.replaceAll("_", " "))}</span>
            <strong>${escapeHtml(value)}</strong>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderDifferenceMode() {
    const index = state.differenceIndex % D.differenceDrills.length;
    const item = D.differenceDrills[index];
    const revealed = state.answers[`difference-${index}`] === "revealed";
    return `
      <div class="difference-card">
        <span class="kicker">Diferencia fina ${index + 1}/${D.differenceDrills.length}</span>
        <h3>${escapeHtml(item.pair)}</h3>
        <div class="versus">
          <strong>${escapeHtml(item.left)}</strong>
          <span>contra</span>
          <strong>${escapeHtml(item.right)}</strong>
        </div>
        ${revealed ? `
          <ul class="contrast-list">
            ${item.contrast.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
          </ul>
          <div class="exam-card">
            <h4>Trampa de examen</h4>
            <p>${escapeHtml(item.examTrap)}</p>
            <strong>${escapeHtml(item.memoryPhrase)}</strong>
          </div>
        ` : `
          <div class="concealed">
            <p>Responde en voz alta antes de revelar. Si no puedes separar ambos conceptos en 20 segundos, registra la anomalía.</p>
          </div>
        `}
        <div class="practice-actions">
          <button class="button small" type="button" data-action="practice-prev" data-kind="difference">${icon("arrow-left")}Anterior</button>
          <button class="button ${revealed ? "" : "primary"} small" type="button" data-action="reveal-difference" data-index="${index}">${icon("eye")}Revelar pauta</button>
          <button class="button danger small" type="button" data-action="log-difference" data-index="${index}">${icon("radar")}Registrar error</button>
          <button class="button primary small" type="button" data-action="practice-next" data-kind="difference">Siguiente${icon("arrow-right")}</button>
        </div>
      </div>
    `;
  }

  function renderOral() {
    const index = state.oralIndex % D.oralPrompts.length;
    const prompt = D.oralPrompts[index];
    const revealed = state.oralRevealed;
    const practiced = state.practicedOral.includes(prompt.id);
    return `
      <section class="view">
        ${pageTitle("Oral de grado", "Responder con estructura, no con humo", "Cada respuesta debe pasar por concepto, norma, clasificación, efecto, caso y error típico.")}
        <div class="oral-layout">
          <aside class="panel oral-rail">
            <h2>Marco de respuesta</h2>
            ${D.examFramework.map((step, stepIndex) => `
              <div class="oral-step">
                <span>${stepIndex + 1}</span>
                <strong>${escapeHtml(step)}</strong>
              </div>
            `).join("")}
          </aside>
          <section class="panel oral-main">
            <div class="section-heading">
              <div>
                <span class="kicker">Pregunta ${index + 1}/${D.oralPrompts.length}</span>
                <h2>${escapeHtml(prompt.question)}</h2>
              </div>
              <span class="alert-chip ${practiced ? "stable" : ""}">${practiced ? "Practicada" : "Pendiente"}</span>
            </div>
            <div class="oral-skeleton">
              ${oralLine("Concepto", prompt.concept)}
              ${oralLine("Norma", prompt.norm)}
              ${oralLine("Clasificación", prompt.classification)}
              ${oralLine("Efecto", prompt.effect)}
              ${oralLine("Caso", prompt.case)}
              ${oralLine("Error típico", prompt.commonError)}
            </div>
            ${revealed ? `
              <div class="answer-grid">
                <div class="answer-card">
                  <h3>Respuesta en 20 segundos</h3>
                  <p>${escapeHtml(prompt.model20)}</p>
                </div>
                <div class="answer-card">
                  <h3>Respuesta en 1 minuto</h3>
                  <p>${escapeHtml(prompt.model60)}</p>
                </div>
              </div>
            ` : `
              <div class="concealed">
                <p>Primero responde sin mirar. El examen oral premia estructura bajo presión, no poesía jurídica sin artículo.</p>
              </div>
            `}
            <div class="practice-actions">
              <button class="button small" type="button" data-action="oral-prev">${icon("arrow-left")}Anterior</button>
              <button class="button primary small" type="button" data-action="reveal-oral">${icon("eye")}Revelar pauta</button>
              <button class="button small" type="button" data-action="mark-oral">${icon("check")}Marcar practicada</button>
              <button class="button small" type="button" data-action="oral-next">Siguiente${icon("arrow-right")}</button>
            </div>
          </section>
        </div>
      </section>
    `;
  }

  function oralLine(label, value) {
    return `
      <div>
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(value)}</strong>
      </div>
    `;
  }

  function renderErrors() {
    const unresolved = state.errors.filter((error) => !error.resolved);
    const lowConfidence = D.articleMemory
      .filter((entry) => (state.confidence[entry.concepto] || 0) > 0 && (state.confidence[entry.concepto] || 0) < 4)
      .slice(0, 8);
    return `
      <section class="view">
        ${pageTitle("Errores frecuentes", "El sistema convierte fallos en repaso", "La memoria mejora cuando el error deja rastro, vuelve espaciado y se corrige con una respuesta mejor.")}
        <div class="error-layout">
          <section class="panel">
            <div class="section-heading">
              <div>
                <span class="kicker">Bitácora de anomalías</span>
              <h2>${unresolved.length === 1 ? "1 error pendiente" : `${unresolved.length} errores pendientes`}</h2>
              </div>
              <button class="button small" type="button" data-action="clear-resolved">${icon("archive")}Limpiar resueltos</button>
            </div>
            ${unresolved.length ? `
              <div class="error-list">
                ${unresolved.map((error) => `
                  <article class="error-card">
                    <span>${escapeHtml(error.type)}</span>
                    <h3>${escapeHtml(error.prompt)}</h3>
                    <p><b>Respuesta estable:</b> ${escapeHtml(error.expected)}</p>
                    <small>${escapeHtml(error.context)}</small>
                    <button class="button small" type="button" data-action="resolve-error" data-error="${escapeHtml(error.id)}">${icon("check")}Marcar resuelto</button>
                  </article>
                `).join("")}
              </div>
            ` : emptyState("Sin anomalías abiertas", "El archivo está limpio por ahora. No confíes demasiado: entra a diagnóstico jurídico.")}
          </section>

          <aside class="panel">
            <h2>Repaso automático</h2>
            <p>Cola generada con errores abiertos y artículos de baja confianza. No es castigo; es ingeniería de memoria.</p>
            <div class="review-queue">
              ${unresolved.slice(0, 5).map((error) => `<div>${icon("radar")}<span>${escapeHtml(error.prompt)}</span></div>`).join("")}
              ${lowConfidence.map((entry) => `<div>${icon("hash")}<span>${escapeHtml(entry.articulo)} · ${escapeHtml(entry.concepto)}</span></div>`).join("")}
            </div>
            <button class="button primary full" type="button" data-route="practica">${icon("play")}Abrir práctica</button>
          </aside>
        </div>
      </section>
    `;
  }

  function emptyState(title, body) {
    return `
      <div class="empty-state">
        ${icon("file-search")}
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(body)}</p>
      </div>
    `;
  }

  function selectPracticeMode(mode) {
    state.mode = mode;
    state.route = "practica";
    saveState();
    render();
  }

  function answerArticle(type, index, answer) {
    const entries = D.articleMemory;
    const entry = entries[index % entries.length];
    const correct = type === "exact" ? entry.articulo : entry.concepto;
    state.answers[`${type}-${index}`] = answer;
    if (answer === correct) {
      state.confidence[entry.concepto] = Math.max(state.confidence[entry.concepto] || 0, 4);
      showToast("Diagnóstico correcto. La memoria normativa queda más firme.");
    } else {
      logError(
        type === "exact" ? "Artículo exacto" : "Artículo inverso",
        type === "exact" ? entry.concepto : entry.articulo,
        `${entry.articulo} · ${entry.concepto}`,
        entry.sanción_o_efecto
      );
      showToast("Anomalía registrada para repaso automático.");
    }
    saveState();
    render();
  }

  function answerDiagnosis(index, answer) {
    const item = D.diagnosticCases[index % D.diagnosticCases.length];
    state.answers[`diagnosis-${index}`] = String(answer);
    if (Number(answer) === item.answerIndex) {
      showToast("Diagnóstico correcto. La realidad jurídica permanece estable.");
    } else {
      logError("Diagnóstico jurídico", item.title, `${item.correct.institucion} · ${item.correct.articulo}`, item.correct.sancion);
      showToast("Anomalía registrada: vuelve con requisito, artículo y sanción.");
    }
    saveState();
    render();
  }

  function logError(type, prompt, expected, context) {
    const signature = `${type}::${prompt}::${expected}`;
    const existing = state.errors.find((error) => error.signature === signature && !error.resolved);
    if (existing) {
      existing.count += 1;
      existing.lastSeen = new Date().toISOString();
      return;
    }
    state.errors.unshift({
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      signature,
      type,
      prompt,
      expected,
      context,
      count: 1,
      resolved: false,
      createdAt: new Date().toISOString(),
      lastSeen: new Date().toISOString()
    });
  }

  function movePractice(kind, direction) {
    const delta = direction === "prev" ? -1 : 1;
    if (kind === "exact") {
      state.exactIndex = mod(state.exactIndex + delta, D.articleMemory.length);
    } else if (kind === "inverse") {
      state.inverseIndex = mod(state.inverseIndex + delta, D.articleMemory.length);
    } else if (kind === "diagnosis") {
      state.diagnosisIndex = mod(state.diagnosisIndex + delta, D.diagnosticCases.length);
    } else {
      state.differenceIndex = mod(state.differenceIndex + delta, D.differenceDrills.length);
    }
    saveState();
    render();
  }

  function mod(value, total) {
    return ((value % total) + total) % total;
  }

  document.addEventListener("click", (event) => {
    const routeButton = event.target.closest("[data-route]");
    if (routeButton) {
      setRoute(routeButton.dataset.route);
      return;
    }

    const target = event.target.closest("[data-action]");
    if (!target) return;
    const action = target.dataset.action;

    if (action === "select-module" || action === "select-module-route") {
      state.selectedModule = target.dataset.module;
      if (action === "select-module-route") state.route = "ruta";
      saveState();
      render();
      return;
    }

    if (action === "toggle-phase") {
      const key = routeKey(target.dataset.module, target.dataset.phase);
      state.routeProgress[key] = !state.routeProgress[key];
      saveState();
      render();
      return;
    }

    if (action === "select-codex") {
      state.selectedCodex = target.dataset.concept;
      saveState();
      render();
      return;
    }

    if (action === "open-codex") {
      state.selectedCodex = target.dataset.concept;
      state.route = "codex";
      saveState();
      render();
      return;
    }

    if (action === "confidence") {
      state.confidence[target.dataset.key] = Number(target.dataset.level);
      saveState();
      render();
      return;
    }

    if (action === "mode-route" || action === "select-mode") {
      selectPracticeMode(target.dataset.mode);
      return;
    }

    if (action === "answer-exact") {
      answerArticle("exact", Number(target.dataset.index), target.dataset.answer);
      return;
    }

    if (action === "answer-inverse") {
      answerArticle("inverse", Number(target.dataset.index), target.dataset.answer);
      return;
    }

    if (action === "answer-diagnosis") {
      answerDiagnosis(Number(target.dataset.index), target.dataset.answer);
      return;
    }

    if (action === "practice-next" || action === "practice-prev") {
      movePractice(target.dataset.kind, action === "practice-prev" ? "prev" : "next");
      return;
    }

    if (action === "reveal-difference") {
      state.answers[`difference-${target.dataset.index}`] = "revealed";
      saveState();
      render();
      return;
    }

    if (action === "log-difference") {
      const item = D.differenceDrills[Number(target.dataset.index)];
      logError("Diferencia fina", item.pair, item.memoryPhrase, item.examTrap);
      saveState();
      showToast("Diferencia enviada a repaso. El neón recuerda lo que tú confundiste.");
      render();
      return;
    }

    if (action === "oral-prev" || action === "oral-next") {
      state.oralIndex = mod(state.oralIndex + (action === "oral-prev" ? -1 : 1), D.oralPrompts.length);
      state.oralRevealed = false;
      saveState();
      render();
      return;
    }

    if (action === "reveal-oral") {
      state.oralRevealed = true;
      saveState();
      render();
      return;
    }

    if (action === "mark-oral") {
      const prompt = D.oralPrompts[state.oralIndex % D.oralPrompts.length];
      if (!state.practicedOral.includes(prompt.id)) state.practicedOral.push(prompt.id);
      saveState();
      showToast("Oral practicado. Respuesta archivada en el circuito de dominio.");
      render();
      return;
    }

    if (action === "resolve-error") {
      const item = state.errors.find((error) => error.id === target.dataset.error);
      if (item) item.resolved = true;
      saveState();
      render();
      return;
    }

    if (action === "clear-resolved") {
      state.errors = state.errors.filter((error) => !error.resolved);
      saveState();
      render();
    }
  });

  document.addEventListener("input", (event) => {
    const target = event.target;
    if (target?.dataset?.action === "codex-search") {
      state.codexQuery = target.value;
      saveState();
      render();
      const search = document.querySelector('[data-action="codex-search"]');
      if (search) {
        search.focus({ preventScroll: true });
        search.setSelectionRange(search.value.length, search.value.length);
      }
    }
  });

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    const installButton = document.getElementById("installApp");
    if (installButton) installButton.hidden = false;
  });

  document.addEventListener("click", async (event) => {
    const install = event.target.closest("#installApp");
    if (!install || !deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
  });

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("service-worker.js").catch(() => {});
    });
  }

  render();
})();
