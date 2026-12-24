/* GS7 Physics — JEE Main & Advanced Notes App
   Hash routing anchored at #/gs7 so every link contains gs7. */

(function () {
  'use strict';

  const chapters = [...(window.GS7_CHAPTERS_11 || []), ...(window.GS7_CHAPTERS_12 || [])];
  const diagrams = window.GS7_DIAGRAMS || {};
  const quizBank = window.GS7_QUIZ || [];
  const constants = window.GS7_CONSTANTS || [];
  const dimensions = window.GS7_DIMENSIONS || [];

  const allFormulas = chapters.flatMap(ch =>
    ch.formulas.map(f => ({ ...f, chapterId: ch.id, chapterTitle: ch.title, cls: ch.cls, unit: ch.unit }))
  );

  // Storage helpers
  const STORE_KEY = 'gs7_physics_state_v1';
  const loadState = () => {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        revised: Array.isArray(parsed.revised) ? parsed.revised : [],
        savedFormulas: Array.isArray(parsed.savedFormulas) ? parsed.savedFormulas : [],
        savedChapters: Array.isArray(parsed.savedChapters) ? parsed.savedChapters : [],
        quizAttempted: Number(parsed.quizAttempted) || 0,
        quizCorrect: Number(parsed.quizCorrect) || 0
      };
    } catch {
      return { revised: [], savedFormulas: [], savedChapters: [], quizAttempted: 0, quizCorrect: 0 };
    }
  };
  let state = loadState();
  const saveState = () => {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {}
  };

  // UI refs
  const mainEl = document.getElementById('mainContent');
  const sidebarEl = document.getElementById('sidebar');
  const sidebarContentEl = document.getElementById('sidebarContent');
  const sidebarProgressEl = document.getElementById('sidebarProgress');
  const sidebarBackdrop = document.getElementById('sidebarBackdrop');
  const routeDisplay = document.getElementById('routeDisplay');
  const searchModal = document.getElementById('searchModal');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const toastEl = document.getElementById('toast');

  // Filter state
  let homeClassFilter = 'all';
  let formulaFilter = 'all';
  let formulaQuery = '';
  let constQuery = '';

  // Quiz state
  let quizState = {
    unit: 'all',
    pool: [],
    idx: 0,
    score: 0,
    answered: null,
    done: false
  };

  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  function stripHtml(str) {
    const tmp = document.createElement('div');
    tmp.innerHTML = str;
    return tmp.textContent || tmp.innerText || '';
  }

  function escapeAttr(str) {
    return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch {
      showToast('Copy failed — please copy manually');
    }
    ta.remove();
  }

  // Router — always anchored under #/gs7
  function parseRoute() {
    let raw = window.location.hash || '';
    if (!raw || raw === '#' || raw === '#/' || !raw.startsWith('#/gs7')) {
      const normalized = '#/gs7';
      try { window.history.replaceState(null, '', normalized); } catch { window.location.hash = normalized; }
      raw = normalized;
    }
    const clean = raw.replace(/^#\/gs7\/?/, '').split('?')[0];
    const parts = clean ? clean.split('/').filter(Boolean) : [];
    if (parts.length === 0) return { view: 'home' };
    if (parts[0] === 'chapter' && parts[1]) return { view: 'chapter', id: parts[1] };
    if (['formulas', 'quiz', 'constants', 'bookmarks'].includes(parts[0])) return { view: parts[0] };
    return { view: 'home' };
  }

  function footerHtml() {
    return `
      <footer class="site-footer">
        <span><strong>GS7 Physics</strong> · Concise JEE Main &amp; Advanced Revision Notes</span>
        <span>Progress &amp; bookmarks auto-save locally in your browser · Route: <code>${escapeAttr(window.location.hash || '#/gs7')}</code></span>
      </footer>
    `;
  }

  function renderSidebar(route) {
    const isNavActive = (key) => route.view === key ? 'active' : '';
    const c11 = chapters.filter(c => c.cls === '11');
    const c12 = chapters.filter(c => c.cls === '12');

    sidebarContentEl.innerHTML = `
      <div class="nav-section">
        <div class="nav-section-title"><span>Study Hub</span></div>
        <a href="#/gs7" class="nav-item ${isNavActive('home')}">
          <span class="nav-num">GS</span>
          <span class="nav-label">Overview</span>
        </a>
        <a href="#/gs7/formulas" class="nav-item ${isNavActive('formulas')}">
          <span class="nav-num">fx</span>
          <span class="nav-label">Formula Sheet</span>
          <span class="nav-badge">${allFormulas.length}</span>
        </a>
        <a href="#/gs7/quiz" class="nav-item ${isNavActive('quiz')}">
          <span class="nav-num">Q</span>
          <span class="nav-label">Practice Quiz</span>
          <span class="nav-badge">${quizBank.length}</span>
        </a>
        <a href="#/gs7/constants" class="nav-item ${isNavActive('constants')}">
          <span class="nav-num">SI</span>
          <span class="nav-label">Constants &amp; Dims</span>
        </a>
        <a href="#/gs7/bookmarks" class="nav-item ${isNavActive('bookmarks')}">
          <span class="nav-num">★</span>
          <span class="nav-label">Bookmarks</span>
          <span class="nav-badge">${state.savedFormulas.length + state.savedChapters.length}</span>
        </a>
      </div>

      <div class="nav-section">
        <div class="nav-section-title"><span>Class 11</span><span>${c11.length}</span></div>
        ${c11.map(ch => `
          <a href="#/gs7/chapter/${ch.id}" class="nav-item ${route.view === 'chapter' && route.id === ch.id ? 'active' : ''}">
            <span class="nav-num">${ch.num}</span>
            <span class="nav-label">${ch.title}</span>
            ${state.revised.includes(ch.id) ? '<span class="check-dot" title="Revised"></span>' : ''}
          </a>
        `).join('')}
      </div>

      <div class="nav-section">
        <div class="nav-section-title"><span>Class 12</span><span>${c12.length}</span></div>
        ${c12.map(ch => `
          <a href="#/gs7/chapter/${ch.id}" class="nav-item ${route.view === 'chapter' && route.id === ch.id ? 'active' : ''}">
            <span class="nav-num">${ch.num}</span>
            <span class="nav-label">${ch.title}</span>
            ${state.revised.includes(ch.id) ? '<span class="check-dot" title="Revised"></span>' : ''}
          </a>
        `).join('')}
      </div>
    `;

    const pct = chapters.length ? Math.round((state.revised.length / chapters.length) * 100) : 0;
    sidebarProgressEl.innerHTML = `
      <div class="progress-row">
        <span>Syllabus Revised</span>
        <strong>${state.revised.length}/${chapters.length} (${pct}%)</strong>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>
    `;
    routeDisplay.textContent = window.location.hash || '#/gs7';
  }

  // Formula card HTML helper
  function formulaCardHtml(f, showChapter = false) {
    const saved = state.savedFormulas.includes(f.id);
    return `
      <div class="formula-box" data-fid="${escapeAttr(f.id)}">
        <div class="formula-box-head">
          <span class="formula-name">${f.name}${showChapter ? ` · <a href="#/gs7/chapter/${f.chapterId}" style="text-decoration:underline">${f.chapterTitle}</a>` : ''}</span>
          <div class="formula-btns">
            <button class="mini-btn js-copy-formula" data-expr="${escapeAttr(stripHtml(f.name + ': ' + f.expr))}" title="Copy formula" aria-label="Copy formula">⧉</button>
            <button class="mini-btn js-save-formula ${saved ? 'saved' : ''}" data-fid="${escapeAttr(f.id)}" title="${saved ? 'Remove bookmark' : 'Bookmark formula'}" aria-label="Bookmark formula">${saved ? '★' : '☆'}</button>
          </div>
        </div>
        <div class="formula-expr">${f.expr}</div>
        <div class="formula-note">${f.note}</div>
      </div>
    `;
  }

  // Views
  function renderHome() {
    const revisedCount = state.revised.length;
    const pct = chapters.length ? Math.round((revisedCount / chapters.length) * 100) : 0;
    const accuracy = state.quizAttempted ? Math.round((state.quizCorrect / state.quizAttempted) * 100) : 0;

    const units = ['all', '11', '12', ...new Set(chapters.map(c => c.unit))];
    const filtered = chapters.filter(ch => {
      if (homeClassFilter === 'all') return true;
      if (homeClassFilter === '11' || homeClassFilter === '12') return ch.cls === homeClassFilter;
      return ch.unit === homeClassFilter;
    });

    mainEl.innerHTML = `
      <div class="view-enter">
        <section class="hero">
          <div class="hero-eyebrow">⚡ GS7 Physics · JEE Main &amp; Advanced</div>
          <h1>Crisp Physics Notes Built for Fast Revision.</h1>
          <p>High-yield concepts, formula sheets, clean vector diagrams, solved examples, common exam traps, and instant MCQ checks — all in one distraction-free study hub.</p>
          <div class="hero-actions">
            <a href="#/gs7/chapter/kinematics" class="btn btn-primary">Start Revising →</a>
            <a href="#/gs7/formulas" class="btn btn-secondary">Master Formula Sheet</a>
            <a href="#/gs7/quiz" class="btn btn-secondary">Take Practice Quiz</a>
          </div>
        </section>

        <section class="stats-grid" aria-label="Study progress">
          <div class="stat-card">
            <div class="stat-label">Chapters Revised</div>
            <div class="stat-value">${revisedCount} / ${chapters.length}</div>
            <div class="stat-sub">${pct}% complete</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Key Formulas</div>
            <div class="stat-value">${allFormulas.length}</div>
            <div class="stat-sub">Searchable &amp; printable</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Bookmarks</div>
            <div class="stat-value">${state.savedFormulas.length + state.savedChapters.length}</div>
            <div class="stat-sub">${state.savedFormulas.length} formulas · ${state.savedChapters.length} chapters</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Quiz Accuracy</div>
            <div class="stat-value">${state.quizAttempted ? accuracy + '%' : '—'}</div>
            <div class="stat-sub">${state.quizCorrect}/${state.quizAttempted} correct</div>
          </div>
        </section>

        <div class="section-head">
          <h2>Explore Chapters</h2>
          <span class="tag tag-class">${filtered.length} shown</span>
        </div>

        <div class="filter-row" role="tablist" aria-label="Filter chapters">
          ${units.map(u => {
            const label = u === 'all' ? 'All Chapters' : (u === '11' || u === '12' ? 'Class ' + u : u);
            return `<button class="pill js-home-filter ${homeClassFilter === u ? 'active' : ''}" data-filter="${escapeAttr(u)}">${label}</button>`;
          }).join('')}
        </div>

        <div class="chapter-grid">
          ${filtered.map(ch => {
            const done = state.revised.includes(ch.id);
            return `
              <a href="#/gs7/chapter/${ch.id}" class="chapter-card">
                <div class="chapter-card-top">
                  <span class="tag tag-class">Class ${ch.cls} · ${ch.num}</span>
                  ${done ? '<span class="tag tag-done">✓ Revised</span>' : `<span class="tag tag-high">${ch.weightage}</span>`}
                </div>
                <h3>${ch.title}</h3>
                <p>${ch.subtitle}</p>
                <div class="chapter-card-meta">
                  <span>${ch.formulas.length} formulas · ${ch.readTime}</span>
                  <span>${ch.jeeQuestions}</span>
                </div>
              </a>
            `;
          }).join('')}
        </div>
        ${footerHtml()}
      </div>
    `;
  }

  function renderChapter(id) {
    const idx = chapters.findIndex(c => c.id === id);
    if (idx === -1) {
      mainEl.innerHTML = `<div class="empty-state"><h3>Chapter not found</h3><p>Let’s get you back to the notes hub.</p><a href="#/gs7" class="btn btn-primary">Go Home</a></div>`;
      return;
    }
    const ch = chapters[idx];
    const prev = idx > 0 ? chapters[idx - 1] : null;
    const next = idx < chapters.length - 1 ? chapters[idx + 1] : null;
    const isRevised = state.revised.includes(ch.id);
    const isBookmarked = state.savedChapters.includes(ch.id);
    const diagram = diagrams[ch.diagramId];

    mainEl.innerHTML = `
      <div class="view-enter">
        <header class="chapter-header">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="#/gs7">GS7 Home</a> <span>›</span>
            <span>Class ${ch.cls}</span> <span>›</span>
            <span>${ch.unit}</span> <span>›</span>
            <span>${ch.title}</span>
          </nav>
          <h1>${ch.num}. ${ch.title}</h1>
          <p class="chapter-subtitle">${ch.subtitle}</p>
          <div class="chapter-meta-row">
            <div class="chapter-tags">
              <span class="tag tag-class">Class ${ch.cls}</span>
              <span class="tag tag-high">${ch.weightage}</span>
              <span class="tag">${ch.jeeQuestions}</span>
              <span class="tag">⏱ ${ch.readTime}</span>
            </div>
            <div class="chapter-actions">
              <button class="btn btn-sm ${isRevised ? 'btn-primary' : 'btn-secondary'}" id="toggleRevisedBtn" data-id="${ch.id}">
                ${isRevised ? '✓ Marked Revised' : '○ Mark as Revised'}
              </button>
              <button class="btn btn-sm btn-secondary" id="toggleSaveChapterBtn" data-id="${ch.id}">
                ${isBookmarked ? '★ Saved' : '☆ Save'}
              </button>
              <button class="btn btn-sm btn-secondary" id="printChapterBtn">⎙ Print</button>
            </div>
          </div>
        </header>

        <section class="note-card">
          <h2>📌 Core Concepts &amp; Principles</h2>
          <ul class="note-list">
            ${ch.concepts.map(c => `<li>${c}</li>`).join('')}
          </ul>
        </section>

        ${diagram ? `
        <section class="note-card">
          <h2>📐 Visual Diagram</h2>
          <div class="diagram-wrap">
            ${diagram.svg}
            <div class="diagram-caption">${diagram.caption}</div>
          </div>
        </section>` : ''}

        <section class="note-card">
          <h2>∑ Essential Formulas (${ch.formulas.length})</h2>
          <div class="formula-grid">
            ${ch.formulas.map(f => formulaCardHtml(f, false)).join('')}
          </div>
        </section>

        <section class="note-card">
          <h2>✏️ Solved JEE Example</h2>
          <div class="example-box">
            <p class="example-q"><strong>Problem:</strong> ${ch.example.question}</p>
            <button class="example-toggle" id="toggleExampleBtn" aria-expanded="false">Show step-by-step solution ↓</button>
            <div class="example-sol" id="exampleSol" hidden>
              <ol>
                ${ch.example.steps.map(s => `<li>${s}</li>`).join('')}
              </ol>
              <div class="example-ans">Answer: ${ch.example.answer}</div>
            </div>
          </div>
        </section>

        <section class="callout-trap">
          <h3>⚠ Common JEE Traps &amp; Exam Tips</h3>
          <ul>
            ${ch.traps.map(t => `<li>${t}</li>`).join('')}
          </ul>
        </section>

        <nav class="chapter-pager" aria-label="Chapter navigation">
          ${prev ? `<a href="#/gs7/chapter/${prev.id}" class="pager-card"><small>← Previous</small><strong>${prev.num}. ${prev.title}</strong></a>` : '<div></div>'}
          ${next ? `<a href="#/gs7/chapter/${next.id}" class="pager-card next"><small>Next →</small><strong>${next.num}. ${next.title}</strong></a>` : `<a href="#/gs7/quiz" class="pager-card next"><small>Ready to test?</small><strong>Practice Quiz →</strong></a>`}
        </nav>

        ${footerHtml()}
      </div>
    `;
  }

  function renderFormulas() {
    const filters = ['all', '11', '12', ...new Set(chapters.map(c => c.unit))];
    const q = formulaQuery.trim().toLowerCase();
    const list = allFormulas.filter(f => {
      if (formulaFilter === '11' || formulaFilter === '12') {
        if (f.cls !== formulaFilter) return false;
      } else if (formulaFilter !== 'all' && f.unit !== formulaFilter) {
        return false;
      }
      if (!q) return true;
      const hay = stripHtml(f.name + ' ' + f.expr + ' ' + f.note + ' ' + f.chapterTitle).toLowerCase();
      return hay.includes(q);
    });

    mainEl.innerHTML = `
      <div class="view-enter">
        <div class="chapter-header">
          <div class="breadcrumb"><a href="#/gs7">GS7 Home</a> <span>›</span> <span>Master Formula Sheet</span></div>
          <h1>Master Formula Sheet</h1>
          <p class="chapter-subtitle">All ${allFormulas.length} essential JEE Physics formulas across Class 11 &amp; 12. Filter by unit, search instantly, bookmark favorites, or print to PDF.</p>
          <div class="chapter-meta-row">
            <input type="text" class="inline-search" id="formulaSearchInput" placeholder="Filter formulas (e.g., Carnot, Lorentz, YDSE)…" value="${escapeAttr(formulaQuery)}" />
            <button class="btn btn-sm btn-secondary" id="printFormulasBtn">⎙ Print / Save PDF</button>
          </div>
        </div>

        <div class="filter-row">
          ${filters.map(u => {
            const label = u === 'all' ? 'All' : (u === '11' || u === '12' ? 'Class ' + u : u);
            return `<button class="pill js-formula-filter ${formulaFilter === u ? 'active' : ''}" data-filter="${escapeAttr(u)}">${label}</button>`;
          }).join('')}
        </div>

        ${list.length ? `
          <div class="formula-grid">
            ${list.map(f => formulaCardHtml(f, true)).join('')}
          </div>
        ` : `<div class="empty-state"><h3>No matching formulas</h3><p>Try clearing your search or switching unit filters.</p></div>`}

        ${footerHtml()}
      </div>
    `;
  }

  function initQuizPool(unit) {
    quizState.unit = unit;
    quizState.pool = unit === 'all' ? [...quizBank] : quizBank.filter(q => q.unit === unit);
    quizState.idx = 0;
    quizState.score = 0;
    quizState.answered = null;
    quizState.done = false;
  }

  function renderQuiz() {
    if (!quizState.pool.length) initQuizPool(quizState.unit);
    const units = ['all', ...new Set(quizBank.map(q => q.unit))];

    let bodyHtml = '';
    if (quizState.done) {
      const total = quizState.pool.length;
      const pct = Math.round((quizState.score / total) * 100);
      bodyHtml = `
        <div class="quiz-card" style="text-align:center;">
          <div class="hero-eyebrow" style="margin-bottom:10px;">Session Complete</div>
          <h2 style="font-family:var(--font-display);font-size:2rem;margin:6px 0;">${quizState.score} / ${total} (${pct}%)</h2>
          <p style="color:var(--text-secondary);max-width:460px;margin:0 auto 20px;">
            ${pct >= 80 ? 'Sharp conceptual clarity! You are solidly prepared on this section.' : pct >= 50 ? 'Good foundation. Review the tricky formulas and traps before retrying.' : 'Great warm-up — head to the formula sheet and chapter traps, then take another pass.'}
          </p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button class="btn btn-primary" id="retryQuizBtn">Retry Quiz</button>
            <a href="#/gs7/formulas" class="btn btn-secondary">Review Formula Sheet</a>
          </div>
        </div>
      `;
    } else {
      const item = quizState.pool[quizState.idx];
      const keys = ['A', 'B', 'C', 'D'];
      const locked = quizState.answered !== null;
      const pct = Math.round(((quizState.idx) / quizState.pool.length) * 100);
      bodyHtml = `
        <div class="quiz-card">
          <div class="quiz-top">
            <span>Question <strong>${quizState.idx + 1}</strong> of ${quizState.pool.length} · <span class="tag tag-class">${item.unit}</span></span>
            <span>Session Score: <strong>${quizState.score}</strong></span>
          </div>
          <div class="progress-track" style="margin-bottom:18px;">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
          <div class="quiz-q">${item.q}</div>
          <div class="quiz-options">
            ${item.options.map((opt, i) => {
              let cls = 'quiz-opt';
              if (locked) {
                if (i === item.answer) cls += ' correct';
                else if (i === quizState.answered) cls += ' wrong';
              }
              return `
                <button class="${cls}" data-opt="${i}" ${locked ? 'disabled' : ''}>
                  <span class="opt-key">${keys[i]}</span>
                  <span>${opt}</span>
                </button>
              `;
            }).join('')}
          </div>
          ${locked ? `
            <div class="quiz-explain">
              <strong>${quizState.answered === item.answer ? '✓ Correct!' : '✕ Not quite.'}</strong> ${item.explain}
              <div style="margin-top:6px;font-size:0.8rem;"><a href="#/gs7/chapter/${item.chapter}" style="color:var(--primary);text-decoration:underline;">Open chapter notes →</a></div>
            </div>
          ` : ''}
          <div class="quiz-footer">
            <button class="btn btn-sm btn-secondary" id="shuffleQuizBtn">↻ Shuffle</button>
            ${locked ? `<button class="btn btn-primary" id="nextQuizBtn">${quizState.idx + 1 < quizState.pool.length ? 'Next Question →' : 'View Score →'}</button>` : '<span style="font-size:0.82rem;color:var(--text-muted);">Select an option to check</span>'}
          </div>
        </div>
      `;
    }

    mainEl.innerHTML = `
      <div class="view-enter">
        <div class="chapter-header">
          <div class="breadcrumb"><a href="#/gs7">GS7 Home</a> <span>›</span> <span>Practice Quiz</span></div>
          <h1>JEE Concept Check Quiz</h1>
          <p class="chapter-subtitle">High-yield JEE-style MCQs with instant step-by-step explanations. Lifetime accuracy: <strong>${state.quizCorrect}/${state.quizAttempted}</strong>.</p>
        </div>
        <div class="filter-row">
          ${units.map(u => `<button class="pill js-quiz-unit ${quizState.unit === u ? 'active' : ''}" data-unit="${escapeAttr(u)}">${u === 'all' ? 'All Units' : u}</button>`).join('')}
        </div>
        ${bodyHtml}
        ${footerHtml()}
      </div>
    `;
  }

  function renderConstants() {
    const q = constQuery.trim().toLowerCase();
    const cList = constants.filter(c => !q || (c.name + ' ' + c.value + ' ' + c.dim).toLowerCase().includes(q));
    const dList = dimensions.filter(d => !q || (d.qty + ' ' + d.dim + ' ' + d.unit).toLowerCase().includes(q));

    mainEl.innerHTML = `
      <div class="view-enter">
        <div class="chapter-header">
          <div class="breadcrumb"><a href="#/gs7">GS7 Home</a> <span>›</span> <span>Constants &amp; Dimensions</span></div>
          <h1>Physical Constants &amp; SI Dimensions</h1>
          <p class="chapter-subtitle">Quick numerical reference for JEE calculations and dimensional analysis questions.</p>
          <input type="text" class="inline-search" id="constSearchInput" placeholder="Search constant or quantity (e.g., Planck, μ₀, viscosity)…" value="${escapeAttr(constQuery)}" />
        </div>

        <div class="section-head"><h2>Universal Constants</h2></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Constant</th><th>Value</th><th>Dimensions</th></tr></thead>
            <tbody>
              ${cList.length ? cList.map(c => `<tr><td>${c.name}</td><td class="mono">${c.value}</td><td class="mono">${c.dim}</td></tr>`).join('') : '<tr><td colspan="3" style="text-align:center;color:var(--text-muted);">No matching constants</td></tr>'}
            </tbody>
          </table>
        </div>

        <div class="section-head"><h2>High-Yield Dimensional Formulas</h2></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Physical Quantity</th><th>Dimensional Formula</th><th>SI Unit</th></tr></thead>
            <tbody>
              ${dList.length ? dList.map(d => `<tr><td>${d.qty}</td><td class="mono">${d.dim}</td><td>${d.unit}</td></tr>`).join('') : '<tr><td colspan="3" style="text-align:center;color:var(--text-muted);">No matching quantities</td></tr>'}
            </tbody>
          </table>
        </div>
        ${footerHtml()}
      </div>
    `;
  }

  function renderBookmarks() {
    const savedCh = chapters.filter(c => state.savedChapters.includes(c.id));
    const savedFx = allFormulas.filter(f => state.savedFormulas.includes(f.id));

    mainEl.innerHTML = `
      <div class="view-enter">
        <div class="chapter-header">
          <div class="breadcrumb"><a href="#/gs7">GS7 Home</a> <span>›</span> <span>Bookmarks</span></div>
          <h1>Your Saved Revision List</h1>
          <p class="chapter-subtitle">Star any chapter or formula across GS7 Physics to collect it here for last-minute revision.</p>
        </div>

        <div class="section-head"><h2>Saved Chapters (${savedCh.length})</h2></div>
        ${savedCh.length ? `
          <div class="chapter-grid">
            ${savedCh.map(ch => `
              <a href="#/gs7/chapter/${ch.id}" class="chapter-card">
                <div class="chapter-card-top">
                  <span class="tag tag-class">Class ${ch.cls} · ${ch.num}</span>
                  <span class="tag tag-high">★ Saved</span>
                </div>
                <h3>${ch.title}</h3>
                <p>${ch.subtitle}</p>
              </a>
            `).join('')}
          </div>
        ` : `<div class="empty-state"><h3>No saved chapters yet</h3><p>Open any chapter and click <strong>☆ Save</strong> to pin it here.</p></div>`}

        <div class="section-head"><h2>Saved Formulas (${savedFx.length})</h2></div>
        ${savedFx.length ? `
          <div class="formula-grid">
            ${savedFx.map(f => formulaCardHtml(f, true)).join('')}
          </div>
        ` : `<div class="empty-state"><h3>No bookmarked formulas yet</h3><p>Tap the <strong>☆</strong> icon on any formula card to build your personal cheat sheet.</p></div>`}

        ${footerHtml()}
      </div>
    `;
  }

  // Render dispatcher
  function render() {
    const route = parseRoute();
    renderSidebar(route);

    if (route.view === 'home') renderHome();
    else if (route.view === 'chapter') renderChapter(route.id);
    else if (route.view === 'formulas') renderFormulas();
    else if (route.view === 'quiz') renderQuiz();
    else if (route.view === 'constants') renderConstants();
    else if (route.view === 'bookmarks') renderBookmarks();

    closeSidebar();
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  // Sidebar mobile toggle
  function openSidebar() {
    sidebarEl.classList.add('open');
    sidebarBackdrop.classList.add('show');
  }
  function closeSidebar() {
    sidebarEl.classList.remove('open');
    sidebarBackdrop.classList.remove('show');
  }
  document.getElementById('menuToggle').addEventListener('click', () => {
    sidebarEl.classList.contains('open') ? closeSidebar() : openSidebar();
  });
  sidebarBackdrop.addEventListener('click', closeSidebar);

  // Theme toggle
  document.getElementById('themeToggle').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('gs7_theme', next); } catch {}
    showToast(next === 'dark' ? 'Dark mode enabled' : 'Light mode enabled');
  });

  // Share link button
  document.getElementById('copyLinkBtn').addEventListener('click', () => {
    copyText(window.location.href, 'Copied GS7 link!');
  });

  // Search modal
  function openSearch() {
    searchModal.hidden = false;
    searchInput.value = '';
    renderSearchResults('');
    setTimeout(() => searchInput.focus(), 20);
  }
  function closeSearch() {
    searchModal.hidden = true;
  }
  function renderSearchResults(raw) {
    const q = raw.trim().toLowerCase();
    const hits = [];

    chapters.forEach(ch => {
      const hay = (ch.title + ' ' + ch.subtitle + ' ' + ch.unit + ' ' + stripHtml(ch.concepts.join(' '))).toLowerCase();
      if (!q || hay.includes(q)) {
        hits.push({
          title: `${ch.num}. ${ch.title}`,
          sub: `Class ${ch.cls} · ${ch.unit} · ${ch.formulas.length} formulas`,
          badge: 'Chapter',
          href: `#/gs7/chapter/${ch.id}`
        });
      }
    });

    if (q.length >= 1) {
      allFormulas.forEach(f => {
        const hay = stripHtml(f.name + ' ' + f.expr + ' ' + f.note).toLowerCase();
        if (hay.includes(q)) {
          hits.push({
            title: f.name,
            sub: stripHtml(f.expr),
            badge: 'Formula',
            href: `#/gs7/chapter/${f.chapterId}`
          });
        }
      });
    }

    const shown = hits.slice(0, 14);
    if (!shown.length) {
      searchResults.innerHTML = `<div style="padding:24px;text-align:center;color:var(--text-muted);font-size:0.9rem;">No results for “${escapeAttr(raw)}”.</div>`;
      return;
    }
    searchResults.innerHTML = shown.map(h => `
      <a class="search-hit" href="${h.href}">
        <div class="search-hit-top">
          <span class="search-hit-title">${h.title}</span>
          <span class="tag">${h.badge}</span>
        </div>
        <div class="search-hit-sub">${escapeAttr(h.sub)}</div>
      </a>
    `).join('');
  }

  document.getElementById('searchTrigger').addEventListener('click', openSearch);
  document.getElementById('closeSearchBtn').addEventListener('click', closeSearch);
  searchModal.addEventListener('click', e => {
    if (e.target === searchModal) closeSearch();
  });
  searchResults.addEventListener('click', e => {
    if (e.target.closest('.search-hit')) closeSearch();
  });
  searchInput.addEventListener('input', e => renderSearchResults(e.target.value));

  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      searchModal.hidden ? openSearch() : closeSearch();
    } else if (e.key === 'Escape' && !searchModal.hidden) {
      closeSearch();
    } else if (e.key === '/' && searchModal.hidden && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      openSearch();
    }
  });

  // Delegated events inside mainContent
  mainEl.addEventListener('click', e => {
    const homeFilterBtn = e.target.closest('.js-home-filter');
    if (homeFilterBtn) {
      homeClassFilter = homeFilterBtn.dataset.filter;
      renderHome();
      return;
    }

    const formulaFilterBtn = e.target.closest('.js-formula-filter');
    if (formulaFilterBtn) {
      formulaFilter = formulaFilterBtn.dataset.filter;
      renderFormulas();
      return;
    }

    const copyBtn = e.target.closest('.js-copy-formula');
    if (copyBtn) {
      copyText(copyBtn.dataset.expr, 'Formula copied');
      return;
    }

    const saveFormulaBtn = e.target.closest('.js-save-formula');
    if (saveFormulaBtn) {
      const fid = saveFormulaBtn.dataset.fid;
      const i = state.savedFormulas.indexOf(fid);
      if (i === -1) {
        state.savedFormulas.push(fid);
        saveFormulaBtn.classList.add('saved');
        saveFormulaBtn.textContent = '★';
        showToast('Formula bookmarked');
      } else {
        state.savedFormulas.splice(i, 1);
        saveFormulaBtn.classList.remove('saved');
        saveFormulaBtn.textContent = '☆';
        showToast('Removed from bookmarks');
      }
      saveState();
      renderSidebar(parseRoute());
      if (parseRoute().view === 'bookmarks') renderBookmarks();
      return;
    }

    if (e.target.closest('#toggleRevisedBtn')) {
      const id = e.target.closest('#toggleRevisedBtn').dataset.id;
      const i = state.revised.indexOf(id);
      if (i === -1) { state.revised.push(id); showToast('Chapter marked revised!'); }
      else { state.revised.splice(i, 1); showToast('Unmarked as revised'); }
      saveState();
      renderSidebar(parseRoute());
      renderChapter(id);
      return;
    }

    if (e.target.closest('#toggleSaveChapterBtn')) {
      const id = e.target.closest('#toggleSaveChapterBtn').dataset.id;
      const i = state.savedChapters.indexOf(id);
      if (i === -1) { state.savedChapters.push(id); showToast('Chapter saved'); }
      else { state.savedChapters.splice(i, 1); showToast('Chapter removed from saved'); }
      saveState();
      renderSidebar(parseRoute());
      renderChapter(id);
      return;
    }

    if (e.target.closest('#printChapterBtn') || e.target.closest('#printFormulasBtn')) {
      window.print();
      return;
    }

    const exBtn = e.target.closest('#toggleExampleBtn');
    if (exBtn) {
      const sol = document.getElementById('exampleSol');
      const hidden = sol.hidden;
      sol.hidden = !hidden;
      exBtn.setAttribute('aria-expanded', String(hidden));
      exBtn.textContent = hidden ? 'Hide solution ↑' : 'Show step-by-step solution ↓';
      return;
    }

    const quizUnitBtn = e.target.closest('.js-quiz-unit');
    if (quizUnitBtn) {
      initQuizPool(quizUnitBtn.dataset.unit);
      renderQuiz();
      return;
    }

    const quizOptBtn = e.target.closest('.quiz-opt');
    if (quizOptBtn && quizState.answered === null) {
      const choice = Number(quizOptBtn.dataset.opt);
      const item = quizState.pool[quizState.idx];
      quizState.answered = choice;
      state.quizAttempted += 1;
      if (choice === item.answer) {
        quizState.score += 1;
        state.quizCorrect += 1;
      }
      saveState();
      renderQuiz();
      return;
    }

    if (e.target.closest('#nextQuizBtn')) {
      if (quizState.idx + 1 < quizState.pool.length) {
        quizState.idx += 1;
        quizState.answered = null;
      } else {
        quizState.done = true;
      }
      renderQuiz();
      return;
    }

    if (e.target.closest('#retryQuizBtn')) {
      initQuizPool(quizState.unit);
      renderQuiz();
      return;
    }

    if (e.target.closest('#shuffleQuizBtn')) {
      const arr = [...quizState.pool];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      quizState.pool = arr;
      quizState.idx = 0;
      quizState.score = 0;
      quizState.answered = null;
      quizState.done = false;
      renderQuiz();
      showToast('Questions shuffled');
    }
  });

  // Live inline search inputs
  mainEl.addEventListener('input', e => {
    if (e.target.id === 'formulaSearchInput') {
      formulaQuery = e.target.value;
      const pos = e.target.selectionStart;
      renderFormulas();
      const input = document.getElementById('formulaSearchInput');
      if (input) { input.focus(); input.setSelectionRange(pos, pos); }
    } else if (e.target.id === 'constSearchInput') {
      constQuery = e.target.value;
      const pos = e.target.selectionStart;
      renderConstants();
      const input = document.getElementById('constSearchInput');
      if (input) { input.focus(); input.setSelectionRange(pos, pos); }
    }
  });

  window.addEventListener('hashchange', render);
  render();
})();
