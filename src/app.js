/**
 * CA Recall v3 — Colorful Multi-Page Paper Studio & 3D Square Flashcard App
 * Zero-build, offline-first ES module application for GitHub Pages.
 */

import { loadAllContent } from "./data/loader.js";
import {
  RATING,
  createInitialProgress,
  getMasteryLabel,
  isDue,
  previewIntervals,
  scheduleReview,
} from "./sm2.js";
import {
  exportBackupPayload,
  hasSeenGuide,
  importBackupPayload,
  loadBookmarks,
  loadCustomCards,
  loadProgressMap,
  loadTheme,
  markGuideSeen,
  saveBookmarks,
  saveCustomCards,
  saveProgressMap,
  saveTheme,
} from "./storage.js";

const PAPER_META = [
  {
    id: "as",
    code: "P1",
    group: "g1",
    groupLabel: "Group I",
    title: "P1 · Advanced Accounting",
    short: "P1 · AS",
    icon: "📊",
    desc: "Accounting Standards (AS 1–29), Schedule III, Consolidation, Buy-Back & Branch",
    c1: "#4f46e5",
    c2: "#818cf8",
    soft: "rgba(79, 70, 229, 0.14)",
    glow: "rgba(79, 70, 229, 0.35)",
  },
  {
    id: "law",
    code: "P2",
    group: "g1",
    groupLabel: "Group I",
    title: "P2 · Corporate & Other Laws",
    short: "P2 · Law",
    icon: "⚖️",
    desc: "Companies Act 2013, LLP Act 2008, FEMA 1999, General Clauses & Interpretation",
    c1: "#e11d48",
    c2: "#fb7185",
    soft: "rgba(225, 29, 72, 0.14)",
    glow: "rgba(225, 29, 72, 0.35)",
  },
  {
    id: "it",
    code: "P3A",
    group: "g1",
    groupLabel: "Group I",
    title: "P3A · Income-tax Law",
    short: "P3A · IT",
    icon: "🧾",
    desc: "FY 2025–26 / 2026–27 Slabs, 5 Heads, Clubbing, Set-Off, Deductions & TDS/TCS",
    c1: "#d97706",
    c2: "#fbbf24",
    soft: "rgba(217, 119, 6, 0.15)",
    glow: "rgba(217, 119, 6, 0.35)",
  },
  {
    id: "gst",
    code: "P3B",
    group: "g1",
    groupLabel: "Group I",
    title: "P3B · Goods & Services Tax",
    short: "P3B · GST",
    icon: "🏛️",
    desc: "Supply, RCM, Composition, Time/Place/Value of Supply, ITC, E-Invoice & Returns",
    c1: "#059669",
    c2: "#34d399",
    soft: "rgba(5, 150, 105, 0.15)",
    glow: "rgba(5, 150, 105, 0.35)",
  },
  {
    id: "cost",
    code: "P4",
    group: "g2",
    groupLabel: "Group II",
    title: "P4 · Cost & Management Accounting",
    short: "P4 · Cost",
    icon: "⚙️",
    desc: "Material, Employee, Overheads, ABC, Process, Joint, Marginal, Standard & Budgets",
    c1: "#0284c7",
    c2: "#38bdf8",
    soft: "rgba(2, 132, 199, 0.15)",
    glow: "rgba(2, 132, 199, 0.35)",
  },
  {
    id: "audit",
    code: "P5",
    group: "g2",
    groupLabel: "Group II",
    title: "P5 · Auditing & Ethics",
    short: "P5 · Audit",
    icon: "🔍",
    desc: "Standards on Auditing (SA 200–706), CARO 2020, Bank Audit, Special Audits & Ethics",
    c1: "#7c3aed",
    c2: "#a78bfa",
    soft: "rgba(124, 58, 237, 0.15)",
    glow: "rgba(124, 58, 237, 0.35)",
  },
  {
    id: "fmsm",
    code: "P6",
    group: "g2",
    groupLabel: "Group II",
    title: "P6 · Financial & Strategic Mgmt",
    short: "P6 · FM/SM",
    icon: "🚀",
    desc: "Cost of Capital, Capital Budgeting, Leverage, Dividends, WC & Strategic Frameworks",
    c1: "#ea580c",
    c2: "#fb923c",
    soft: "rgba(234, 88, 12, 0.15)",
    glow: "rgba(234, 88, 12, 0.35)",
  },
];

const PAPER_BY_ID = Object.fromEntries(PAPER_META.map((p) => [p.id, p]));

const state = {
  cards: [],
  questions: [],
  progressMap: loadProgressMap(),
  bookmarks: loadBookmarks(),
  customCards: loadCustomCards(),
  theme: loadTheme(),
  view: "hub", // "hub" | "paper"
  hubGroup: "all",
  activePaper: "as",
  activeSubtab: "flashcards", // "flashcards" | "gallery" | "mock" | "drill"
  dueOnly: true,
  deck: [],
  deckIndex: 0,
  isFlipped: false,
  // Drill
  drillTarget: null,
  drillAnswered: false,
  drillStreak: 0,
  drillCorrect: 0,
  drillTotal: 0,
  // Timed Mock
  mockQuestions: [],
  mockIndex: 0,
  mockAnswers: {},
  mockTimerId: null,
  mockSecondsLeft: 600,
};

const el = {
  brandHomeBtn: document.getElementById("brand-home-btn"),
  globalTotal: document.getElementById("global-total"),
  globalDue: document.getElementById("global-due"),
  globalMastered: document.getElementById("global-mastered"),
  openMockGlobalBtn: document.getElementById("open-mock-global-btn"),
  openAddBtn: document.getElementById("open-add-btn"),
  openGuideBtn: document.getElementById("open-guide-btn"),
  backupExportBtn: document.getElementById("backup-export-btn"),
  backupImportInput: document.getElementById("backup-import-input"),
  themeToggleBtn: document.getElementById("theme-toggle-btn"),
  themeIcon: document.getElementById("theme-icon"),

  // Hub
  viewHub: document.getElementById("view-hub"),
  hubLaunchMockBtn: document.getElementById("hub-launch-mock-btn"),
  hubMasteryPct: document.getElementById("hub-mastery-pct"),
  hubMasteryBar: document.getElementById("hub-mastery-bar"),
  hubKpiTotal: document.getElementById("hub-kpi-total"),
  hubKpiDue: document.getElementById("hub-kpi-due"),
  hubKpiMastered: document.getElementById("hub-kpi-mastered"),
  hubKpiQb: document.getElementById("hub-kpi-qb"),
  paperPortalGrid: document.getElementById("paper-portal-grid"),

  // Paper Page
  viewPaper: document.getElementById("view-paper"),
  backToHubBtn: document.getElementById("back-to-hub-btn"),
  paperSwitcher: document.getElementById("paper-switcher"),
  paperGroupBadge: document.getElementById("paper-group-badge"),
  paperCountBadge: document.getElementById("paper-count-badge"),
  paperTitle: document.getElementById("paper-title"),
  paperSubtitle: document.getElementById("paper-subtitle"),
  paperStatDue: document.getElementById("paper-stat-due"),
  paperStatMastered: document.getElementById("paper-stat-mastered"),
  paperStatPct: document.getElementById("paper-stat-pct"),
  paperProgressBar: document.getElementById("paper-progress-bar"),

  // Subtabs
  subtabFlashcards: document.getElementById("subtab-flashcards"),
  subtabGallery: document.getElementById("subtab-gallery"),
  subtabMock: document.getElementById("subtab-mock"),
  subtabDrill: document.getElementById("subtab-drill"),

  // Square Flashcard
  dueOnlyToggle: document.getElementById("due-only-toggle"),
  shuffleDeckBtn: document.getElementById("shuffle-deck-btn"),
  deckCounter: document.getElementById("deck-counter"),
  flashcardStage: document.getElementById("flashcard-stage"),
  squareCardScene: document.getElementById("square-card-scene"),
  squareCard: document.getElementById("square-card"),
  cardCode: document.getElementById("card-code"),
  cardMastery: document.getElementById("card-mastery"),
  cardTopic: document.getElementById("card-topic"),
  cardFront: document.getElementById("card-front"),
  cardBackCode: document.getElementById("card-back-code"),
  flipBackBtn: document.getElementById("flip-back-btn"),
  cardProvision: document.getElementById("card-provision"),
  cardDeepWrap: document.getElementById("card-deep-wrap"),
  cardDeep: document.getElementById("card-deep"),
  cardTrapWrap: document.getElementById("card-trap-wrap"),
  cardTrap: document.getElementById("card-trap"),
  cardCueWrap: document.getElementById("card-cue-wrap"),
  cardCue: document.getElementById("card-cue"),
  prevCardBtn: document.getElementById("prev-card-btn"),
  flipCardBtn: document.getElementById("flip-card-btn"),
  nextCardBtn: document.getElementById("next-card-btn"),
  ratingBar: document.getElementById("rating-bar"),
  intAgain: document.getElementById("int-again"),
  intHard: document.getElementById("int-hard"),
  intGood: document.getElementById("int-good"),
  intEasy: document.getElementById("int-easy"),
  emptyDeckState: document.getElementById("empty-deck-state"),
  studyAllBtn: document.getElementById("study-all-btn"),

  // Gallery
  gallerySearch: document.getElementById("gallery-search"),
  galleryFilter: document.getElementById("gallery-filter"),
  galleryCount: document.getElementById("gallery-count"),
  galleryGrid: document.getElementById("gallery-grid"),

  // Mock & QB
  mockIntroDesc: document.getElementById("mock-intro-desc"),
  startPaperMockBtn: document.getElementById("start-paper-mock-btn"),
  startAllMockBtn: document.getElementById("start-all-mock-btn"),
  mockSession: document.getElementById("mock-session"),
  mockQCounter: document.getElementById("mock-q-counter"),
  mockTimer: document.getElementById("mock-timer"),
  mockSubmitBtn: document.getElementById("mock-submit-btn"),
  mockQuestionContainer: document.getElementById("mock-question-container"),
  mockPrevBtn: document.getElementById("mock-prev-btn"),
  mockNextBtn: document.getElementById("mock-next-btn"),
  mockResults: document.getElementById("mock-results"),
  mockScoreHeading: document.getElementById("mock-score-heading"),
  mockScoreSub: document.getElementById("mock-score-sub"),
  mockRetryBtn: document.getElementById("mock-retry-btn"),
  mockReviewList: document.getElementById("mock-review-list"),
  qbScopeSelect: document.getElementById("qb-scope-select"),
  qbTypeSelect: document.getElementById("qb-type-select"),
  qbList: document.getElementById("qb-list"),

  // Drill
  drillStreak: document.getElementById("drill-streak"),
  drillScore: document.getElementById("drill-score"),
  drillPrompt: document.getElementById("drill-prompt"),
  drillOptions: document.getElementById("drill-options"),
  drillFeedback: document.getElementById("drill-feedback"),
  drillNextBtn: document.getElementById("drill-next-btn"),

  // Modals
  addModal: document.getElementById("add-modal"),
  closeAddBtn: document.getElementById("close-add-btn"),
  addCardForm: document.getElementById("add-card-form"),
  addPaperSelect: document.getElementById("add-paper-select"),
  addStatus: document.getElementById("add-status"),
  guideModal: document.getElementById("guide-modal"),
  closeGuideBtn: document.getElementById("close-guide-btn"),
  guideGotItBtn: document.getElementById("guide-got-it-btn"),
};

function getProgress(cardId) {
  return state.progressMap[cardId] || createInitialProgress(cardId);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ==================== THEME ==================== */
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  el.themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  saveTheme(theme);
}

/* ==================== ROUTING ==================== */
function navigateToHub() {
  stopMockTimer();
  state.view = "hub";
  document.body.setAttribute("data-paper", "home");
  if (location.hash !== "#home") history.replaceState(null, "", "#home");
  renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function navigateToPaper(paperId, subtab = "flashcards", jumpCardId = null) {
  if (!PAPER_BY_ID[paperId]) paperId = "as";
  stopMockTimer();
  state.view = "paper";
  state.activePaper = paperId;
  state.activeSubtab = subtab;
  document.body.setAttribute("data-paper", paperId);
  const targetHash = `#paper/${paperId}/${subtab}`;
  if (location.hash !== targetHash) history.replaceState(null, "", targetHash);

  rebuildPaperDeck(jumpCardId);
  renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function syncFromHash() {
  const hash = location.hash.replace(/^#/, "");
  if (hash.startsWith("paper/")) {
    const [, paperId, subtab] = hash.split("/");
    const validTab = ["flashcards", "gallery", "mock", "drill"].includes(subtab) ? subtab : "flashcards";
    if (PAPER_BY_ID[paperId]) {
      state.view = "paper";
      state.activePaper = paperId;
      state.activeSubtab = validTab;
      document.body.setAttribute("data-paper", paperId);
      rebuildPaperDeck();
      return;
    }
  }
  state.view = "hub";
  document.body.setAttribute("data-paper", "home");
}

/* ==================== GLOBAL & PAPER STATS ==================== */
function computePaperStats(paperId) {
  const list = state.cards.filter((c) => c.paper === paperId);
  let due = 0;
  let mastered = 0;
  for (const c of list) {
    const p = getProgress(c.id);
    if (isDue(p)) due++;
    if (getMasteryLabel(p) === "Mastered") mastered++;
  }
  const pct = list.length ? Math.round((mastered / list.length) * 100) : 0;
  return { total: list.length, due, mastered, pct };
}

function renderGlobalStats() {
  let due = 0;
  let mastered = 0;
  for (const c of state.cards) {
    const p = getProgress(c.id);
    if (isDue(p)) due++;
    if (getMasteryLabel(p) === "Mastered") mastered++;
  }
  const total = state.cards.length;
  const pct = total ? Math.round((mastered / total) * 100) : 0;

  el.globalTotal.textContent = total.toLocaleString();
  el.globalDue.textContent = due.toLocaleString();
  el.globalMastered.textContent = mastered.toLocaleString();

  el.hubMasteryPct.textContent = `${pct}%`;
  el.hubMasteryBar.style.width = `${pct}%`;
  el.hubKpiTotal.textContent = total.toLocaleString();
  el.hubKpiDue.textContent = due.toLocaleString();
  el.hubKpiMastered.textContent = mastered.toLocaleString();
  el.hubKpiQb.textContent = state.questions.length.toLocaleString();
}

/* ==================== VIEW 1: PAPER HUB ==================== */
function renderHub() {
  const papers = PAPER_META.filter((p) => state.hubGroup === "all" || p.group === state.hubGroup);
  el.paperPortalGrid.innerHTML = papers
    .map((meta) => {
      const s = computePaperStats(meta.id);
      return `
        <article class="portal-card" data-open-paper="${meta.id}" tabindex="0" role="button"
          style="--card-c1:${meta.c1}; --card-c2:${meta.c2}; --card-soft:${meta.soft}; --card-glow:${meta.glow};">
          <div class="portal-top">
            <div class="portal-icon" aria-hidden="true">${meta.icon}</div>
            <span class="portal-group-tag">${meta.groupLabel}</span>
          </div>
          <div>
            <h2 class="portal-title">${escapeHtml(meta.title)}</h2>
            <p class="portal-desc">${escapeHtml(meta.desc)}</p>
          </div>
          <div>
            <div class="portal-stats-row">
              <span><strong>${s.total}</strong> cards</span>
              <span><strong>${s.due}</strong> due</span>
              <span><strong>${s.pct}%</strong> mastered</span>
            </div>
            <div class="portal-bar" style="margin-top:0.45rem;">
              <div class="portal-bar-fill" style="width:${s.pct}%"></div>
            </div>
          </div>
          <div class="portal-footer">
            <span>Enter ${meta.code} Flashcard Studio</span>
            <span aria-hidden="true">→</span>
          </div>
        </article>
      `;
    })
    .join("");
}

/* ==================== VIEW 2: DEDICATED PAPER STUDIO ==================== */
function rebuildPaperDeck(jumpCardId = null) {
  const paperCards = state.cards.filter((c) => c.paper === state.activePaper);
  if (jumpCardId) {
    state.dueOnly = false;
    el.dueOnlyToggle.checked = false;
  }
  state.deck = state.dueOnly ? paperCards.filter((c) => isDue(getProgress(c.id))) : [...paperCards];
  state.deckIndex = 0;
  if (jumpCardId) {
    const idx = state.deck.findIndex((c) => c.id === jumpCardId);
    if (idx >= 0) state.deckIndex = idx;
  }
  state.isFlipped = false;
}

function renderPaperPage() {
  const meta = PAPER_BY_ID[state.activePaper];
  const stats = computePaperStats(state.activePaper);

  el.paperGroupBadge.textContent = meta.groupLabel;
  el.paperCountBadge.textContent = `${stats.total} Cards`;
  el.paperTitle.textContent = `${meta.icon} ${meta.title}`;
  el.paperSubtitle.textContent = meta.desc;
  el.paperStatDue.textContent = stats.due;
  el.paperStatMastered.textContent = stats.mastered;
  el.paperStatPct.textContent = `${stats.pct}%`;
  el.paperProgressBar.style.width = `${stats.pct}%`;

  // Quick paper switcher pills
  el.paperSwitcher.innerHTML = PAPER_META.map(
    (p) =>
      `<button class="switch-pill ${p.id === state.activePaper ? "active" : ""}" data-switch-paper="${p.id}" type="button">${p.short}</button>`
  ).join("");

  // Subtab activation
  document.querySelectorAll(".paper-tab").forEach((btn) => {
    const active = btn.dataset.subtab === state.activeSubtab;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  el.subtabFlashcards.hidden = state.activeSubtab !== "flashcards";
  el.subtabGallery.hidden = state.activeSubtab !== "gallery";
  el.subtabMock.hidden = state.activeSubtab !== "mock";
  el.subtabDrill.hidden = state.activeSubtab !== "drill";

  if (state.activeSubtab === "flashcards") renderFlashcard();
  if (state.activeSubtab === "gallery") renderGallery();
  if (state.activeSubtab === "mock") renderQuestionBank();
  if (state.activeSubtab === "drill") renderDrill();
}

/* ==================== SQUARE 3D FLIP FLASHCARD ==================== */
function renderFlashcard() {
  el.dueOnlyToggle.checked = state.dueOnly;
  if (!state.deck.length) {
    el.flashcardStage.hidden = true;
    el.emptyDeckState.hidden = false;
    el.deckCounter.textContent = "0 cards due";
    return;
  }

  el.flashcardStage.hidden = false;
  el.emptyDeckState.hidden = true;
  if (state.deckIndex >= state.deck.length) state.deckIndex = 0;

  const current = state.deck[state.deckIndex];
  const progress = getProgress(current.id);
  const intervals = previewIntervals(progress);

  el.deckCounter.textContent = `Card ${state.deckIndex + 1} of ${state.deck.length}`;
  el.cardCode.textContent = current.code;
  el.cardBackCode.textContent = current.code;
  el.cardMastery.textContent = getMasteryLabel(progress);
  el.cardTopic.textContent = current.topic;
  el.cardFront.textContent = current.front;

  el.cardProvision.textContent = current.provision || "";
  el.cardDeepWrap.hidden = !current.deepDive;
  el.cardDeep.textContent = current.deepDive || "";
  el.cardTrapWrap.hidden = !current.examTrap;
  el.cardTrap.textContent = current.examTrap || "";
  el.cardCueWrap.hidden = !current.keyCue;
  el.cardCue.textContent = current.keyCue || "";

  el.intAgain.textContent = intervals[RATING.AGAIN];
  el.intHard.textContent = intervals[RATING.HARD];
  el.intGood.textContent = intervals[RATING.GOOD];
  el.intEasy.textContent = intervals[RATING.EASY];

  el.squareCard.classList.toggle("is-flipped", state.isFlipped);
  el.ratingBar.hidden = !state.isFlipped;
  el.flipCardBtn.textContent = state.isFlipped ? "Show Question (Space)" : "Flip Card (Space)";
}

function toggleFlip() {
  if (!state.deck.length) return;
  state.isFlipped = !state.isFlipped;
  el.squareCard.classList.toggle("is-flipped", state.isFlipped);
  el.ratingBar.hidden = !state.isFlipped;
  el.flipCardBtn.textContent = state.isFlipped ? "Show Question (Space)" : "Flip Card (Space)";
}

function handleRate(quality) {
  if (!state.deck.length || !state.isFlipped) return;
  const current = state.deck[state.deckIndex];
  const updated = scheduleReview(getProgress(current.id), quality);
  state.progressMap[current.id] = updated;
  saveProgressMap(state.progressMap);

  state.isFlipped = false;
  if (quality === RATING.AGAIN) {
    // Re-queue current card a few positions ahead
    const [requeue] = state.deck.splice(state.deckIndex, 1);
    const insertAt = Math.min(state.deck.length, state.deckIndex + 3);
    state.deck.splice(insertAt, 0, requeue);
  } else if (state.dueOnly) {
    state.deck.splice(state.deckIndex, 1);
  } else {
    state.deckIndex = (state.deckIndex + 1) % state.deck.length;
  }

  renderGlobalStats();
  renderPaperPage();
}

/* ==================== SQUARE CARD GALLERY ==================== */
function renderGallery() {
  const q = el.gallerySearch.value.trim().toLowerCase();
  const filter = el.galleryFilter.value;
  const paperCards = state.cards.filter((c) => c.paper === state.activePaper);

  const filtered = paperCards.filter((c) => {
    const p = getProgress(c.id);
    const label = getMasteryLabel(p).toLowerCase();
    if (filter === "due" && !isDue(p)) return false;
    if (filter === "new" && label !== "new") return false;
    if (filter === "mastered" && label !== "mastered") return false;
    if (q) {
      const hay = `${c.code} ${c.topic} ${c.front} ${c.provision} ${c.keyCue}`.toLowerCase();
      return hay.includes(q);
    }
    return true;
  });

  el.galleryCount.textContent = `${filtered.length} cards`;
  if (!filtered.length) {
    el.galleryGrid.innerHTML = `<div class="empty-state"><p>No matching flashcards found.</p></div>`;
    return;
  }

  el.galleryGrid.innerHTML = filtered
    .map((c) => {
      const status = getMasteryLabel(getProgress(c.id));
      return `
        <article class="mini-square-card" data-jump-card="${c.id}" tabindex="0" role="button">
          <div class="mini-card-head">
            <span class="mini-code">${escapeHtml(c.code)}</span>
            <span class="mini-status">${escapeHtml(status)}</span>
          </div>
          <p class="mini-front">${escapeHtml(c.front)}</p>
          <div class="mini-foot">Open &amp; Flip →</div>
        </article>
      `;
    })
    .join("");
}

/* ==================== TIMED MOCK TEST & QUESTION BANK ==================== */
function stopMockTimer() {
  if (state.mockTimerId) {
    clearInterval(state.mockTimerId);
    state.mockTimerId = null;
  }
}

function formatTimer(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function startMockTest(scope) {
  stopMockTimer();
  const allMcqs = state.questions.filter((q) => q.type === "mcq");
  const pool = scope === "paper" ? allMcqs.filter((q) => q.paper === state.activePaper) : allMcqs;
  state.mockQuestions = pool.length ? pool : allMcqs;
  state.mockIndex = 0;
  state.mockAnswers = {};
  state.mockSecondsLeft = Math.max(120, state.mockQuestions.length * 60);

  el.mockResults.hidden = true;
  el.mockSession.hidden = false;
  el.mockTimer.textContent = formatTimer(state.mockSecondsLeft);

  state.mockTimerId = setInterval(() => {
    state.mockSecondsLeft -= 1;
    el.mockTimer.textContent = formatTimer(Math.max(0, state.mockSecondsLeft));
    if (state.mockSecondsLeft <= 0) {
      finishMockTest();
    }
  }, 1000);

  renderMockQuestion();
}

function renderMockQuestion() {
  const q = state.mockQuestions[state.mockIndex];
  if (!q) return;
  el.mockQCounter.textContent = `Question ${state.mockIndex + 1} / ${state.mockQuestions.length}`;
  const picked = state.mockAnswers[q.id];

  el.mockQuestionContainer.innerHTML = `
    <div class="qb-badges" style="margin-bottom:0.5rem;">
      <span class="mini-code">${escapeHtml(q.code)}</span>
      <span class="mini-status">${escapeHtml(PAPER_BY_ID[q.paper]?.short || q.paper)}</span>
    </div>
    <p class="qb-stem">${escapeHtml(q.stem)}</p>
    <div>
      ${q.options
        .map(
          (opt, idx) =>
            `<button class="mock-option-btn ${picked === idx ? "selected" : ""}" data-mock-opt="${idx}" type="button">${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}</button>`
        )
        .join("")}
    </div>
  `;

  el.mockPrevBtn.disabled = state.mockIndex === 0;
  el.mockNextBtn.textContent =
    state.mockIndex === state.mockQuestions.length - 1 ? "Finish & Score →" : "Next →";
}

function finishMockTest() {
  stopMockTimer();
  el.mockSession.hidden = true;
  el.mockResults.hidden = false;

  let correct = 0;
  const rows = state.mockQuestions.map((q, idx) => {
    const picked = state.mockAnswers[q.id];
    const ok = picked === q.answerIndex;
    if (ok) correct++;
    return `
      <div class="mock-review-item ${ok ? "correct" : "wrong"}">
        <strong>Q${idx + 1} [${escapeHtml(q.code)}]:</strong> ${escapeHtml(q.stem)}<br/>
        <span>Your Answer: <strong>${picked !== undefined ? escapeHtml(q.options[picked]) : "Unanswered"}</strong> · Correct: <strong>${escapeHtml(q.options[q.answerIndex])}</strong></span><br/>
        <span style="color:var(--text-muted);">${escapeHtml(q.explanation || "")}</span>
      </div>
    `;
  });

  const pct = Math.round((correct / state.mockQuestions.length) * 100);
  el.mockScoreHeading.textContent = `Score: ${correct} / ${state.mockQuestions.length} (${pct}%)`;
  el.mockScoreSub.textContent =
    pct >= 70 ? "Exam-ready accuracy! Lock in any missed traps below." : "Review the statutory explanations below and retake to hit 80%+.";
  el.mockReviewList.innerHTML = rows.join("");
}

function renderQuestionBank() {
  const scope = el.qbScopeSelect.value;
  const type = el.qbTypeSelect.value;

  const list = state.questions.filter((q) => {
    if (scope === "paper" && q.paper !== state.activePaper) return false;
    if (type === "bookmarked") return state.bookmarks.has(q.id);
    if (type !== "all" && q.type !== type) return false;
    return true;
  });

  if (!list.length) {
    el.qbList.innerHTML = `<div class="empty-state"><p>No questions match this filter. Try switching scope to "All 7 Papers".</p></div>`;
    return;
  }

  el.qbList.innerHTML = list
    .map((q) => {
      const bm = state.bookmarks.has(q.id);
      if (q.type === "mcq") {
        return `
          <article class="qb-card" data-qb-id="${q.id}">
            <div class="qb-card-head">
              <div class="qb-badges">
                <span class="mini-code">${escapeHtml(q.code)}</span>
                <span class="mini-status">MCQ · ${escapeHtml(PAPER_BY_ID[q.paper]?.short || q.paper)}</span>
              </div>
              <button class="btn btn-ghost btn-sm" data-toggle-bm="${q.id}" type="button">${bm ? "★ Saved" : "☆ Save"}</button>
            </div>
            <p class="qb-stem">${escapeHtml(q.stem)}</p>
            <div class="qb-opts">
              ${q.options
                .map(
                  (opt, idx) =>
                    `<button class="qb-opt" data-qb-opt="${idx}" type="button">${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}</button>`
                )
                .join("")}
            </div>
            <div class="qb-answer-box" hidden>
              <div class="inside-block provision">
                <div class="inside-label">Explanation</div>
                <p>${escapeHtml(q.explanation || "")}</p>
              </div>
            </div>
          </article>
        `;
      }
      return `
        <article class="qb-card" data-qb-id="${q.id}">
          <div class="qb-card-head">
            <div class="qb-badges">
              <span class="mini-code">${escapeHtml(q.code)}</span>
              <span class="mini-status">Case Study · ${escapeHtml(PAPER_BY_ID[q.paper]?.short || q.paper)}</span>
            </div>
            <button class="btn btn-ghost btn-sm" data-toggle-bm="${q.id}" type="button">${bm ? "★ Saved" : "☆ Save"}</button>
          </div>
          <p class="qb-stem">${escapeHtml(q.stem)}</p>
          <button class="btn btn-ghost btn-sm" data-toggle-model="${q.id}" type="button">Reveal ICAI 3-Part Model Answer</button>
          <div class="qb-answer-box" hidden>
            <div class="inside-block provision"><div class="inside-label">1. Statutory Provision</div><p>${escapeHtml(q.modelAnswer.provision)}</p></div>
            <div class="inside-block deep"><div class="inside-label">2. Analysis &amp; Application</div><p>${escapeHtml(q.modelAnswer.analysis)}</p></div>
            <div class="inside-block cue"><div class="inside-label">3. Conclusion</div><p>${escapeHtml(q.modelAnswer.conclusion)}</p></div>
          </div>
        </article>
      `;
    })
    .join("");
}

/* ==================== RAPID SECTION / STANDARD DRILL ==================== */
function renderDrill() {
  const pool = state.cards.filter((c) => c.paper === state.activePaper);
  if (pool.length < 4) {
    el.drillPrompt.textContent = "Need at least 4 cards in this paper to run a drill.";
    el.drillOptions.innerHTML = "";
    return;
  }

  const target = pool[Math.floor(Math.random() * pool.length)];
  const distractors = [];
  const usedCodes = new Set([target.code]);
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  for (const c of shuffled) {
    if (!usedCodes.has(c.code)) {
      usedCodes.add(c.code);
      distractors.push(c);
      if (distractors.length === 3) break;
    }
  }
  const choices = [target, ...distractors].sort(() => Math.random() - 0.5);

  state.drillTarget = target;
  state.drillAnswered = false;
  el.drillStreak.textContent = state.drillStreak;
  el.drillScore.textContent = `${state.drillCorrect} / ${state.drillTotal}`;
  el.drillPrompt.textContent = `Which Section / Standard / Concept governs: "${target.topic}"?`;
  el.drillFeedback.textContent = "";

  el.drillOptions.innerHTML = choices
    .map(
      (opt) =>
        `<button class="drill-opt-btn" data-drill-code="${escapeHtml(opt.code)}" type="button">${escapeHtml(opt.code)}</button>`
    )
    .join("");
}

function handleDrillPick(btn, pickedCode) {
  if (state.drillAnswered || !state.drillTarget) return;
  state.drillAnswered = true;
  state.drillTotal += 1;
  const correct = pickedCode === state.drillTarget.code;

  if (correct) {
    state.drillCorrect += 1;
    state.drillStreak += 1;
    btn.classList.add("correct");
    el.drillFeedback.textContent = `Correct! ${state.drillTarget.code} — ${state.drillTarget.keyCue}`;
  } else {
    state.drillStreak = 0;
    btn.classList.add("wrong");
    el.drillOptions.querySelectorAll(".drill-opt-btn").forEach((b) => {
      if (b.dataset.drillCode === state.drillTarget.code) b.classList.add("correct");
    });
    el.drillFeedback.textContent = `Incorrect. Correct answer: ${state.drillTarget.code} (${state.drillTarget.topic}).`;
  }

  el.drillStreak.textContent = state.drillStreak;
  el.drillScore.textContent = `${state.drillCorrect} / ${state.drillTotal}`;
}

/* ==================== RENDER ORCHESTRATOR ==================== */
function renderAll() {
  renderGlobalStats();
  el.viewHub.hidden = state.view !== "hub";
  el.viewPaper.hidden = state.view !== "paper";
  if (state.view === "hub") {
    renderHub();
  } else {
    renderPaperPage();
  }
}

/* ==================== EVENT LISTENERS ==================== */
function bindEvents() {
  el.brandHomeBtn.addEventListener("click", navigateToHub);
  el.backToHubBtn.addEventListener("click", navigateToHub);

  el.themeToggleBtn.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  // Group filter on Hub
  document.querySelectorAll(".group-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".group-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.hubGroup = btn.dataset.group;
      renderHub();
    });
  });

  // Portal card click
  el.paperPortalGrid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-open-paper]");
    if (card) navigateToPaper(card.dataset.openPaper, "flashcards");
  });

  el.paperPortalGrid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest("[data-open-paper]");
      if (card) {
        e.preventDefault();
        navigateToPaper(card.dataset.openPaper, "flashcards");
      }
    }
  });

  // Quick paper switcher
  el.paperSwitcher.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-switch-paper]");
    if (btn) navigateToPaper(btn.dataset.switchPaper, state.activeSubtab);
  });

  // Paper subtabs
  document.querySelectorAll(".paper-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      navigateToPaper(state.activePaper, btn.dataset.subtab);
    });
  });

  // Global Mock Arena buttons
  const launchGlobalMock = () => {
    navigateToPaper(state.activePaper || "as", "mock");
    el.qbScopeSelect.value = "all";
    renderQuestionBank();
    startMockTest("all");
  };
  el.openMockGlobalBtn.addEventListener("click", launchGlobalMock);
  el.hubLaunchMockBtn.addEventListener("click", launchGlobalMock);

  // Flashcard interactions
  el.squareCard.addEventListener("click", (e) => {
    if (e.target.closest(".card-inside-scroll")) return;
    toggleFlip();
  });
  el.flipBackBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleFlip();
  });
  el.flipCardBtn.addEventListener("click", toggleFlip);

  el.prevCardBtn.addEventListener("click", () => {
    if (!state.deck.length) return;
    state.isFlipped = false;
    state.deckIndex = (state.deckIndex - 1 + state.deck.length) % state.deck.length;
    renderFlashcard();
  });
  el.nextCardBtn.addEventListener("click", () => {
    if (!state.deck.length) return;
    state.isFlipped = false;
    state.deckIndex = (state.deckIndex + 1) % state.deck.length;
    renderFlashcard();
  });

  el.ratingBar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-rating]");
    if (btn) handleRate(Number(btn.dataset.rating));
  });

  el.dueOnlyToggle.addEventListener("change", () => {
    state.dueOnly = el.dueOnlyToggle.checked;
    rebuildPaperDeck();
    renderFlashcard();
  });

  el.studyAllBtn.addEventListener("click", () => {
    state.dueOnly = false;
    el.dueOnlyToggle.checked = false;
    rebuildPaperDeck();
    renderFlashcard();
  });

  el.shuffleDeckBtn.addEventListener("click", () => {
    state.deck.sort(() => Math.random() - 0.5);
    state.deckIndex = 0;
    state.isFlipped = false;
    renderFlashcard();
  });

  // Gallery interactions
  el.gallerySearch.addEventListener("input", renderGallery);
  el.galleryFilter.addEventListener("change", renderGallery);
  el.galleryGrid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-jump-card]");
    if (card) navigateToPaper(state.activePaper, "flashcards", card.dataset.jumpCard);
  });

  // Mock Test interactions
  el.startPaperMockBtn.addEventListener("click", () => startMockTest("paper"));
  el.startAllMockBtn.addEventListener("click", () => startMockTest("all"));
  el.mockRetryBtn.addEventListener("click", () => startMockTest("all"));
  el.mockSubmitBtn.addEventListener("click", finishMockTest);

  el.mockQuestionContainer.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-mock-opt]");
    if (!btn) return;
    const q = state.mockQuestions[state.mockIndex];
    state.mockAnswers[q.id] = Number(btn.dataset.mockOpt);
    renderMockQuestion();
  });

  el.mockPrevBtn.addEventListener("click", () => {
    if (state.mockIndex > 0) {
      state.mockIndex -= 1;
      renderMockQuestion();
    }
  });

  el.mockNextBtn.addEventListener("click", () => {
    if (state.mockIndex < state.mockQuestions.length - 1) {
      state.mockIndex += 1;
      renderMockQuestion();
    } else {
      finishMockTest();
    }
  });

  // Question Bank interactions
  el.qbScopeSelect.addEventListener("change", renderQuestionBank);
  el.qbTypeSelect.addEventListener("change", renderQuestionBank);
  el.qbList.addEventListener("click", (e) => {
    const bmBtn = e.target.closest("[data-toggle-bm]");
    if (bmBtn) {
      const id = bmBtn.dataset.toggleBm;
      if (state.bookmarks.has(id)) state.bookmarks.delete(id);
      else state.bookmarks.add(id);
      saveBookmarks(state.bookmarks);
      renderQuestionBank();
      return;
    }

    const modelBtn = e.target.closest("[data-toggle-model]");
    if (modelBtn) {
      const card = modelBtn.closest(".qb-card");
      const box = card.querySelector(".qb-answer-box");
      box.hidden = !box.hidden;
      modelBtn.textContent = box.hidden ? "Reveal ICAI 3-Part Model Answer" : "Hide Model Answer";
      return;
    }

    const optBtn = e.target.closest("[data-qb-opt]");
    if (optBtn) {
      const card = optBtn.closest(".qb-card");
      const q = state.questions.find((x) => x.id === card.dataset.qbId);
      if (!q) return;
      const picked = Number(optBtn.dataset.qbOpt);
      card.querySelectorAll(".qb-opt").forEach((b, idx) => {
        b.classList.remove("correct", "wrong");
        if (idx === q.answerIndex) b.classList.add("correct");
        else if (idx === picked) b.classList.add("wrong");
      });
      card.querySelector(".qb-answer-box").hidden = false;
    }
  });

  // Drill interactions
  el.drillOptions.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-drill-code]");
    if (btn) handleDrillPick(btn, btn.dataset.drillCode);
  });
  el.drillNextBtn.addEventListener("click", renderDrill);

  // Add Custom Card modal
  el.openAddBtn.addEventListener("click", () => {
    el.addPaperSelect.value = state.activePaper || "as";
    el.addStatus.textContent = "";
    el.addModal.hidden = false;
  });
  el.closeAddBtn.addEventListener("click", () => (el.addModal.hidden = true));
  el.addModal.addEventListener("click", (e) => {
    if (e.target === el.addModal) el.addModal.hidden = true;
  });

  el.addCardForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(el.addCardForm);
    const newCard = {
      id: `custom-${Date.now()}`,
      paper: String(fd.get("paper")),
      code: String(fd.get("code")).trim(),
      topic: String(fd.get("topic")).trim(),
      front: String(fd.get("front")).trim(),
      provision: String(fd.get("provision")).trim(),
      deepDive: String(fd.get("deepDive") || "").trim(),
      examTrap: String(fd.get("examTrap") || "").trim(),
      keyCue: String(fd.get("keyCue") || "").trim(),
    };
    state.customCards.push(newCard);
    saveCustomCards(state.customCards);
    const loaded = await loadAllContent(state.customCards);
    state.cards = loaded.cards;
    el.addStatus.textContent = `Saved "${newCard.code} — ${newCard.topic}"!`;
    el.addCardForm.reset();
    if (state.view === "paper") rebuildPaperDeck(newCard.id);
    renderAll();
  });

  // Guide modal
  el.openGuideBtn.addEventListener("click", () => (el.guideModal.hidden = false));
  const closeGuide = () => {
    el.guideModal.hidden = true;
    markGuideSeen();
  };
  el.closeGuideBtn.addEventListener("click", closeGuide);
  el.guideGotItBtn.addEventListener("click", closeGuide);
  el.guideModal.addEventListener("click", (e) => {
    if (e.target === el.guideModal) closeGuide();
  });

  // Backup Export / Import
  el.backupExportBtn.addEventListener("click", () => {
    const blob = new Blob([exportBackupPayload()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ca-recall-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  el.backupImportInput.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      importBackupPayload(await file.text());
      state.progressMap = loadProgressMap();
      state.bookmarks = loadBookmarks();
      state.customCards = loadCustomCards();
      const loaded = await loadAllContent(state.customCards);
      state.cards = loaded.cards;
      if (state.view === "paper") rebuildPaperDeck();
      renderAll();
      alert("Backup restored successfully!");
    } catch (err) {
      alert(`Import failed: ${err.message}`);
    }
    e.target.value = "";
  });

  // Keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
    if (!el.addModal.hidden || !el.guideModal.hidden) {
      if (e.key === "Escape") {
        el.addModal.hidden = true;
        el.guideModal.hidden = true;
      }
      return;
    }
    if (state.view === "paper" && state.activeSubtab === "flashcards") {
      if (e.code === "Space") {
        e.preventDefault();
        toggleFlip();
      } else if (e.key === "ArrowRight") {
        el.nextCardBtn.click();
      } else if (e.key === "ArrowLeft") {
        el.prevCardBtn.click();
      } else if (state.isFlipped && ["1", "2", "3", "4"].includes(e.key)) {
        const map = { "1": RATING.AGAIN, "2": RATING.HARD, "3": RATING.GOOD, "4": RATING.EASY };
        handleRate(map[e.key]);
      }
    }
  });

  window.addEventListener("hashchange", () => {
    syncFromHash();
    renderAll();
  });
}

/* ==================== BOOTSTRAP ==================== */
async function init() {
  applyTheme(state.theme);
  const loaded = await loadAllContent(state.customCards);
  state.cards = loaded.cards;
  state.questions = loaded.questions;

  bindEvents();
  syncFromHash();
  renderAll();

  if (!hasSeenGuide()) {
    el.guideModal.hidden = false;
  }
}

init();
