(() => {
  // Combine all 394 verified questions
  const ALL_QUESTIONS = [
    ...(window.UNIT1_QUESTIONS || []),
    ...(window.UNIT2_QUESTIONS || []),
    ...(window.UNIT3_QUESTIONS || []),
    ...(window.UNIT4_QUESTIONS || []),
    ...(window.UNIT5_QUESTIONS || [])
  ].map((q, idx) => ({
    ...q,
    id: `${q.unit}-${q.set}-${q.num}-${idx}`
  }));

  const SUBJECTS = [
    { unit: "UNIT 1", kanji: "壱", title: "Web Fundamentals", diff: "L1–L4", desc: "Internet, DNS, HTTP/HTTPS, Client-Server & Lifecycle" },
    { unit: "UNIT 2", kanji: "弐", title: "HTML5 Architecture", diff: "Core", desc: "Semantic Elements, Forms, Media, Meta & Accessibility" },
    { unit: "UNIT 3", kanji: "参", title: "UI/UX & Design", diff: "Applied", desc: "User-Centered Design, Constraints, Flexbox & SEO" },
    { unit: "UNIT 4", kanji: "肆", title: "CSS3 & Web Systems", diff: "Mastery", desc: "Specificity, Box Model, Gradients, Keyframes & HTTP" },
    { unit: "UNIT 5", kanji: "伍", title: "Bootstrap 5 & Deploy", diff: "Pro", desc: "Grid, Utilities, DevTools, DNS, Git & Performance" }
  ];

  let state = {
    view: "home", // home | quiz | exam | revision | results
    unit: "ALL",
    displayMode: "single", // single | list
    search: "",
    currentIndex: 0,
    shuffledOrder: null,
    answers: {},      // practice answers: id -> "A"|"B"|"C"|"D"
    examAnswers: {},  // exam answers: id -> "A"|"B"|"C"|"D"
    examQuestions: [],
    examSeconds: 25 * 60,
    examTimerId: null,
    bookmarks: new Set(),
    theme: "midnight"
  };

  // Load persisted state
  try {
    const saved = JSON.parse(localStorage.getItem("katana_sakura_v1") || "{}");
    if (saved.answers) state.answers = saved.answers;
    if (Array.isArray(saved.bookmarks)) state.bookmarks = new Set(saved.bookmarks);
    if (saved.theme === "ivory" || saved.theme === "midnight") state.theme = saved.theme;
  } catch (_) {}

  function saveState() {
    try {
      localStorage.setItem("katana_sakura_v1", JSON.stringify({
        answers: state.answers,
        bookmarks: Array.from(state.bookmarks),
        theme: state.theme
      }));
    } catch (_) {}
  }

  // Apply theme
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.innerHTML = theme === "midnight"
        ? '<svg class="theme-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
        : '<svg class="theme-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
    }
    saveState();
  }
  applyTheme(state.theme);

  // DOM Refs
  const inkOverlay = document.getElementById("ink-transition");
  const views = {
    home: document.getElementById("view-home"),
    quiz: document.getElementById("view-quiz"),
    results: document.getElementById("view-results")
  };
  const quizStage = document.getElementById("quiz-stage");
  const focusNav = document.getElementById("focus-nav");
  const dojoControls = document.getElementById("dojo-controls");
  const examBar = document.getElementById("exam-bar");
  const dojoModeLabel = document.getElementById("dojo-mode-label");
  const dojoTimer = document.getElementById("dojo-timer");
  const dojoProgressText = document.getElementById("dojo-progress-text");
  const katanaFill = document.getElementById("katana-fill");
  const jumpInput = document.getElementById("jump-input");
  const jumpTotal = document.getElementById("jump-total");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const searchInput = document.getElementById("search-input");
  const bookmarkCountEl = document.getElementById("bookmark-count");

  // Liquid Ink View Transition
  function switchView(targetView) {
    if (inkOverlay) {
      inkOverlay.classList.remove("active");
      void inkOverlay.offsetWidth;
      inkOverlay.classList.add("active");
    }
    setTimeout(() => {
      Object.values(views).forEach(v => v.classList.remove("active"));
      if (targetView === "results") {
        views.results.classList.add("active");
      } else if (targetView === "home") {
        views.home.classList.add("active");
        renderHome();
      } else {
        views.quiz.classList.add("active");
        renderQuiz();
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 180);

    document.querySelectorAll(".nav-link").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === targetView);
    });
  }

  function updateGlobalStats() {
    const total = ALL_QUESTIONS.length;
    const answered = Object.keys(state.answers).length;
    let correct = 0;
    for (const q of ALL_QUESTIONS) {
      if (state.answers[q.id] === q.ans) correct++;
    }
    const acc = answered ? Math.round((correct / answered) * 100) : 0;

    const homeTotal = document.getElementById("home-total");
    const homeAns = document.getElementById("home-answered");
    const homeAcc = document.getElementById("home-accuracy");
    if (homeTotal) homeTotal.textContent = total;
    if (homeAns) homeAns.textContent = answered;
    if (homeAcc) homeAcc.textContent = `${acc}%`;
    if (bookmarkCountEl) bookmarkCountEl.textContent = state.bookmarks.size;
  }

  function renderHome() {
    updateGlobalStats();
    const grid = document.getElementById("subject-grid");
    if (!grid) return;
    grid.innerHTML = "";

    SUBJECTS.forEach((sub, idx) => {
      const unitQs = ALL_QUESTIONS.filter(q => q.unit === sub.unit);
      const done = unitQs.filter(q => state.answers[q.id]).length;
      const pct = unitQs.length ? Math.round((done / unitQs.length) * 100) : 0;

      const card = document.createElement("article");
      card.className = "subject-card";
      card.style.animationDelay = `${idx * 0.08}s`;
      card.innerHTML = `
        <div class="sc-top">
          <span class="sc-kanji">${sub.kanji}</span>
          <span class="sc-diff">${sub.diff}</span>
        </div>
        <h3 class="sc-title">${sub.title}</h3>
        <p class="sc-meta">${sub.desc} • <strong>${unitQs.length}</strong> Questions</p>
        <div class="sc-bar-bg"><div class="sc-bar-fill" style="width:${pct}%"></div></div>
        <div class="sc-pct">${done} / ${unitQs.length} Mastered (${pct}%)</div>
      `;
      card.addEventListener("click", () => {
        state.view = "quiz";
        state.unit = sub.unit;
        state.currentIndex = 0;
        document.querySelectorAll(".pill").forEach(p => p.classList.toggle("active", p.dataset.unit === sub.unit));
        switchView("quiz");
      });
      grid.appendChild(card);
    });
  }

  function startExamMode() {
    clearInterval(state.examTimerId);
    const pool = [...ALL_QUESTIONS];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    state.examQuestions = pool.slice(0, 25);
    state.examAnswers = {};
    state.examSeconds = 25 * 60;
    state.view = "exam";
    state.displayMode = "single";
    state.currentIndex = 0;

    state.examTimerId = setInterval(() => {
      if (state.view !== "exam") return;
      state.examSeconds--;
      const m = String(Math.floor(state.examSeconds / 60)).padStart(2, "0");
      const s = String(state.examSeconds % 60).padStart(2, "0");
      if (dojoTimer) dojoTimer.textContent = `${m}:${s}`;
      if (state.examSeconds <= 0) {
        clearInterval(state.examTimerId);
        submitExam();
      }
    }, 1000);

    switchView("exam");
  }

  function submitExam() {
    clearInterval(state.examTimerId);
    state.view = "results";
    let correct = 0;
    const incorrectList = [];
    state.examQuestions.forEach((q, idx) => {
      const picked = state.examAnswers[q.id];
      if (picked === q.ans) {
        correct++;
      } else {
        incorrectList.push({ q, picked: picked || "Unanswered", index: idx + 1 });
      }
    });
    const total = state.examQuestions.length;
    const pct = total ? Math.round((correct / total) * 100) : 0;

    const shell = document.getElementById("ceremony-shell");
    shell.innerHTML = `
      <p class="hero-eyebrow" style="justify-content:center">
        <span class="jp-sub">免許皆伝</span>
        <span>MASTERY CEREMONY</span>
      </p>
      <div class="ceremony-ring">
        <div class="ceremony-score">${pct}%</div>
      </div>
      <h2 class="section-title">${correct} / ${total} Correct</h2>
      <p class="sc-meta">Earned ${correct * 20} XP • ${pct >= 80 ? "Mastery Achieved" : "Continue Your Discipline"}</p>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:20px;">
        <button class="cta-ivory" id="btn-retry-exam" type="button">Retake 25-Q Exam</button>
        <button class="cta-ghost" id="btn-back-dojo" type="button" style="color:var(--midnight);border-color:var(--midnight);">Return to Practice</button>
      </div>
      <div class="review-list">
        <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.5rem;">Review (${incorrectList.length} Incorrect)</h3>
        ${incorrectList.length === 0 ? "<p>Flawless execution. Every scroll answered with precision.</p>" : incorrectList.map(item => `
          <div class="review-item">
            <div style="font-family:'JetBrains Mono',monospace;font-size:0.78rem;color:var(--crimson);margin-bottom:6px;">
              Q${item.index} • ${item.q.unit} • You: ${item.picked} | Correct: ${item.q.ans}
            </div>
            <div style="font-weight:600;margin-bottom:6px;">${item.q.q}</div>
            <div style="color:var(--success);font-weight:600;">✓ ${item.q.ans}: ${item.q.options[item.q.ans]}</div>
          </div>
        `).join("")}
      </div>
    `;

    document.getElementById("btn-retry-exam").addEventListener("click", startExamMode);
    document.getElementById("btn-back-dojo").addEventListener("click", () => {
      state.view = "quiz";
      switchView("quiz");
    });

    switchView("results");
  }

  function getActiveList() {
    if (state.view === "exam") return state.examQuestions;
    let list = ALL_QUESTIONS;
    if (state.view === "revision") {
      list = list.filter(q => state.bookmarks.has(q.id) || (state.answers[q.id] && state.answers[q.id] !== q.ans));
    } else if (state.unit !== "ALL") {
      list = list.filter(q => q.unit === state.unit);
    }
    if (state.search.trim()) {
      const term = state.search.trim().toLowerCase();
      list = list.filter(q =>
        q.q.toLowerCase().includes(term) ||
        (q.topic && q.topic.toLowerCase().includes(term)) ||
        Object.values(q.options).some(o => o.toLowerCase().includes(term))
      );
    }
    if (state.shuffledOrder && state.view === "quiz" && state.unit === "ALL" && !state.search.trim()) {
      return state.shuffledOrder.map(i => ALL_QUESTIONS[i]);
    }
    return list;
  }

  function renderQuiz() {
    const isExam = state.view === "exam";
    dojoControls.classList.toggle("hidden", isExam);
    examBar.classList.toggle("hidden", !isExam);
    dojoTimer.classList.toggle("hidden", !isExam);
    dojoModeLabel.textContent = isExam ? "25-QUESTION EXAM" : state.view === "revision" ? "REVISION SCROLLS" : "PRACTICE DOJO";

    const list = getActiveList();
    const ansMap = isExam ? state.examAnswers : state.answers;

    // Progress bar
    const doneCount = isExam
      ? Object.keys(state.examAnswers).length
      : list.filter(q => state.answers[q.id]).length;
    const pct = list.length ? Math.round((doneCount / list.length) * 100) : 0;
    katanaFill.style.width = `${pct}%`;
    dojoProgressText.textContent = `${doneCount} / ${list.length} (${pct}%)`;

    if (isExam) {
      document.getElementById("exam-answered-count").textContent = `${doneCount} / 25 Answered`;
    }

    document.querySelectorAll("#katana-milestones .milestone").forEach((m, i) => {
      m.classList.toggle("lit", pct >= (i + 1) * 25);
    });

    quizStage.innerHTML = "";
    if (list.length === 0) {
      quizStage.innerHTML = `<div class="q-card" style="text-align:center;">No scrolls found. Try clearing your filter or bookmarking questions for revision.</div>`;
      focusNav.style.display = "none";
      return;
    }

    if (state.currentIndex >= list.length) state.currentIndex = list.length - 1;
    if (state.currentIndex < 0) state.currentIndex = 0;

    if (state.displayMode === "single") {
      focusNav.style.display = "flex";
      quizStage.appendChild(buildQuestionCard(list[state.currentIndex], state.currentIndex, list.length, isExam, ansMap));
      jumpInput.max = list.length;
      jumpInput.value = state.currentIndex + 1;
      jumpTotal.textContent = `/ ${list.length}`;
      btnPrev.disabled = state.currentIndex === 0;
      btnNext.disabled = state.currentIndex === list.length - 1;
    } else {
      focusNav.style.display = "none";
      const frag = document.createDocumentFragment();
      list.forEach((q, idx) => frag.appendChild(buildQuestionCard(q, idx, list.length, isExam, ansMap)));
      quizStage.appendChild(frag);
    }
  }

  function buildQuestionCard(q, idx, total, isExam, ansMap) {
    const card = document.createElement("article");
    card.className = "q-card";
    const chosen = ansMap[q.id];
    const isAnswered = Boolean(chosen);
    const isSaved = state.bookmarks.has(q.id);

    const header = document.createElement("div");
    header.className = "q-header";
    header.innerHTML = `
      <div class="q-tags">
        <span class="q-tag crimson">${q.unit}</span>
        <span class="q-tag">${q.set} • Q${q.num}</span>
        ${q.topic ? `<span class="q-tag">${q.topic}</span>` : ""}
      </div>
      <div style="display:flex;gap:8px;align-items:center;">
        <button class="bookmark-btn ${isSaved ? "saved" : ""}" type="button">${isSaved ? "★ Saved" : "☆ Save"}</button>
        <span class="q-tag">#${idx + 1} / ${total}</span>
      </div>
    `;
    header.querySelector(".bookmark-btn").addEventListener("click", () => {
      if (state.bookmarks.has(q.id)) state.bookmarks.delete(q.id);
      else state.bookmarks.add(q.id);
      saveState();
      updateGlobalStats();
      renderQuiz();
    });
    card.appendChild(header);

    const qText = document.createElement("div");
    qText.className = "q-text";
    qText.textContent = q.q;
    card.appendChild(qText);

    const optGrid = document.createElement("div");
    optGrid.className = "options-grid";

    ["A", "B", "C", "D"].forEach(key => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "opt-btn";

      if (isExam) {
        if (chosen === key) btn.classList.add("selected");
      } else if (isAnswered) {
        btn.disabled = true;
        if (key === q.ans) btn.classList.add("correct");
        else if (key === chosen) btn.classList.add("wrong");
      }

      btn.innerHTML = `<span class="opt-key">${key}</span><span></span>`;
      btn.querySelector("span:last-child").textContent = q.options[key];

      btn.addEventListener("click", () => {
        if (isExam) {
          state.examAnswers[q.id] = key;
        } else if (!state.answers[q.id]) {
          state.answers[q.id] = key;
          saveState();
          updateGlobalStats();
        }
        renderQuiz();
      });

      optGrid.appendChild(btn);
    });
    card.appendChild(optGrid);

    if (!isExam && isAnswered) {
      const isRight = chosen === q.ans;
      const fb = document.createElement("div");
      fb.className = `q-feedback ${isRight ? "" : "is-wrong"}`;
      fb.innerHTML = isRight
        ? `<span>✓ <strong>Correct</strong> — Option ${q.ans}</span><span class="mastery-seal">印 MASTERED</span>`
        : `<span>✕ <strong>Review</strong> — You selected ${chosen}. Correct: <strong>${q.ans}</strong> (${q.options[q.ans]})</span>`;
      card.appendChild(fb);
    }

    return card;
  }

  // Event Wiring
  document.getElementById("theme-toggle").addEventListener("click", () => {
    applyTheme(state.theme === "midnight" ? "ivory" : "midnight");
  });

  document.getElementById("nav-home-btn").addEventListener("click", () => {
    state.view = "home";
    switchView("home");
  });

  document.querySelectorAll(".nav-link").forEach(btn => {
    btn.addEventListener("click", () => {
      const v = btn.dataset.view;
      if (v === "exam") {
        startExamMode();
      } else {
        state.view = v;
        state.currentIndex = 0;
        switchView(v);
      }
    });
  });

  document.getElementById("cta-begin").addEventListener("click", () => {
    state.view = "quiz";
    state.unit = "ALL";
    state.currentIndex = 0;
    switchView("quiz");
  });

  document.getElementById("cta-exam").addEventListener("click", startExamMode);
  document.getElementById("btn-submit-exam").addEventListener("click", submitExam);

  document.getElementById("unit-pills").addEventListener("click", (e) => {
    const pill = e.target.closest(".pill");
    if (!pill) return;
    document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
    state.unit = pill.dataset.unit;
    state.currentIndex = 0;
    renderQuiz();
  });

  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    state.currentIndex = 0;
    renderQuiz();
  });

  document.getElementById("btn-focus-mode").addEventListener("click", (e) => {
    state.displayMode = "single";
    e.target.classList.add("active");
    document.getElementById("btn-all-mode").classList.remove("active");
    renderQuiz();
  });

  document.getElementById("btn-all-mode").addEventListener("click", (e) => {
    state.displayMode = "list";
    e.target.classList.add("active");
    document.getElementById("btn-focus-mode").classList.remove("active");
    renderQuiz();
  });

  document.getElementById("btn-shuffle").addEventListener("click", () => {
    const indices = ALL_QUESTIONS.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    state.shuffledOrder = indices;
    state.unit = "ALL";
    state.currentIndex = 0;
    document.querySelectorAll(".pill").forEach(p => p.classList.toggle("active", p.dataset.unit === "ALL"));
    renderQuiz();
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    state.answers = {};
    state.shuffledOrder = null;
    state.currentIndex = 0;
    saveState();
    updateGlobalStats();
    renderQuiz();
  });

  btnPrev.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex--;
      renderQuiz();
    }
  });

  btnNext.addEventListener("click", () => {
    const list = getActiveList();
    if (state.currentIndex < list.length - 1) {
      state.currentIndex++;
      renderQuiz();
    }
  });

  jumpInput.addEventListener("change", (e) => {
    const list = getActiveList();
    let val = parseInt(e.target.value, 10) || 1;
    val = Math.max(1, Math.min(list.length, val));
    state.currentIndex = val - 1;
    renderQuiz();
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (document.activeElement === searchInput || document.activeElement === jumpInput) return;
    if (state.view === "home" || state.view === "results" || state.displayMode !== "single") return;
    const list = getActiveList();
    if (!list.length) return;
    const q = list[state.currentIndex];
    const keyMap = { "1": "A", "2": "B", "3": "C", "4": "D", "a": "A", "b": "B", "c": "C", "d": "D" };
    const mapped = keyMap[e.key.toLowerCase()];
    if (mapped) {
      if (state.view === "exam") {
        state.examAnswers[q.id] = mapped;
        renderQuiz();
      } else if (!state.answers[q.id]) {
        state.answers[q.id] = mapped;
        saveState();
        updateGlobalStats();
        renderQuiz();
      }
    } else if (e.key === "ArrowRight") btnNext.click();
    else if (e.key === "ArrowLeft") btnPrev.click();
  });

  // Init
  renderHome();
})();
