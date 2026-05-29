/* ============================================================
   Angular Learn — quiz.js
   Moteur de QCM : sélection de chapitre, mode entraînement /
   mode examen (timer), score, correction détaillée, weak topics.
   Données : window.QUIZ_DATA (data.js).
   Sécurité : le contenu des questions est statique (data.js).
   Les réponses utilisateur sont des index numériques, jamais
   injectés en HTML. escapeHtml() couvre les champs texte.
   ============================================================ */

(function () {
  'use strict';

  const root = document.getElementById('quizApp');
  if (!root || !window.QUIZ_DATA) return;
  const LS = (window.NGL && window.NGL.LS) || { get: () => null, set: () => {} };
  const toast = (window.NGL && window.NGL.toast) || (() => {});

  function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  let session = null;
  let recorded = {};

  /* ---------- ÉCRAN D'ACCUEIL ---------- */
  function renderHome() {
    const chips = Object.entries(window.QUIZ_DATA).map(([key, d]) =>
      '<button class="card card-hover chap-card" data-quiz-chap="' + key + '" style="cursor:pointer;text-align:left">' +
      '<div class="chap-bar"></div>' +
      '<div class="chap-top"><div class="chap-icon">' + d.icon + '</div>' +
      '<span class="badge gray">' + d.questions.length + ' Q</span></div>' +
      '<h3>' + escapeHtml(d.title) + '</h3>' +
      '<div class="chap-meta">Entraînement & correction immédiate</div>' +
      '</button>'
    ).join('');
    const totalQ = Object.values(window.QUIZ_DATA).reduce((s, d) => s + d.questions.length, 0);

    root.innerHTML =
      '<div class="center reveal in" style="margin-bottom:34px">' +
        '<span class="eyebrow">🎯 Entraînement</span>' +
        '<h1 style="margin:14px 0">Teste tes connaissances</h1>' +
        '<p class="lead muted" style="max-width:620px;margin:0 auto">' + totalQ + ' questions sur 6 chapitres. Choisis un thème, ou lance un <strong>examen blanc</strong> chronométré mélangeant tout.</p>' +
        '<div style="display:flex;gap:12px;justify-content:center;margin-top:24px;flex-wrap:wrap">' +
          '<button class="btn btn-primary" id="examAll">⏱️ Examen blanc (20 Q chrono)</button>' +
          '<button class="btn btn-ghost" id="randomAll">🎲 20 questions aléatoires</button>' +
        '</div>' +
      '</div>' +
      '<div class="grid grid-3">' + chips + '</div>' +
      '<div id="weakBox" style="margin-top:40px"></div>';

    root.querySelectorAll('[data-quiz-chap]').forEach(b =>
      b.addEventListener('click', () => startSession(b.dataset.quizChap, false)));
    document.getElementById('examAll').addEventListener('click', () => startSession('__all__', true));
    document.getElementById('randomAll').addEventListener('click', () => startSession('__all__', false));
    renderWeakTopics();
  }

  /* ---------- WEAK TOPICS ---------- */
  function renderWeakTopics() {
    const box = document.getElementById('weakBox'); if (!box) return;
    const errors = LS.get('weakTopics', {}) || {};
    const entries = Object.entries(errors).filter(e => e[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 6);
    if (!entries.length) { box.innerHTML = ''; return; }
    box.innerHTML =
      '<div class="card"><h3 style="margin-bottom:6px">🔍 Tes points faibles</h3>' +
      '<p class="muted" style="font-size:.9rem">Thèmes où tu as fait le plus d\'erreurs — à revoir en priorité.</p>' +
      '<div class="weak-list">' +
      entries.map(e => '<div class="weak-item"><span>' + escapeHtml(e[0]) + '</span><span class="badge red">' + e[1] + ' erreur' + (e[1] > 1 ? 's' : '') + '</span></div>').join('') +
      '</div><button class="btn btn-ghost btn-sm" id="resetWeak">Réinitialiser l\'analyse</button></div>';
    document.getElementById('resetWeak').addEventListener('click', () => { LS.set('weakTopics', {}); renderWeakTopics(); toast('Analyse réinitialisée'); });
  }

  /* ---------- DÉMARRAGE ---------- */
  function startSession(chapKey, examMode) {
    let pool;
    if (chapKey === '__all__') {
      pool = [];
      Object.entries(window.QUIZ_DATA).forEach(kv => kv[1].questions.forEach(q => pool.push(Object.assign({ chap: kv[0] }, q))));
      pool = shuffle(pool).slice(0, 20);
    } else {
      pool = shuffle(window.QUIZ_DATA[chapKey].questions.map(q => Object.assign({ chap: chapKey }, q)));
    }
    session = { questions: pool, idx: 0, answers: new Array(pool.length).fill(null), examMode: examMode, chapKey: chapKey,
      timeLeft: examMode ? pool.length * 45 : 0, timerId: null };
    recorded = {};
    if (examMode) startTimer();
    renderQuestion();
  }

  function startTimer() {
    session.timerId = setInterval(() => {
      session.timeLeft--; updateTimer();
      if (session.timeLeft <= 0) { clearInterval(session.timerId); finish(); }
    }, 1000);
  }
  function updateTimer() {
    const el = document.getElementById('quizTimer'); if (!el) return;
    const m = Math.floor(session.timeLeft / 60), s = session.timeLeft % 60;
    el.textContent = '⏱️ ' + m + ':' + String(s).padStart(2, '0');
    el.classList.toggle('danger', session.timeLeft <= 20);
  }

  /* ---------- QUESTION ---------- */
  function renderQuestion() {
    const q = session.questions[session.idx];
    const answered = session.answers[session.idx];
    const progress = Math.round(session.idx / session.questions.length * 100);

    root.innerHTML =
      '<div class="quiz-shell">' +
        '<div class="quiz-top">' +
          '<button class="btn btn-ghost btn-sm" id="quitQuiz">← Quitter</button>' +
          (session.examMode ? '<span class="quiz-timer" id="quizTimer"></span>' : '<span class="badge violet">Mode entraînement</span>') +
          '<span class="muted mono">' + (session.idx + 1) + ' / ' + session.questions.length + '</span>' +
        '</div>' +
        '<div class="progress" style="margin-bottom:20px"><span style="width:' + progress + '%"></span></div>' +
        '<div class="q-card">' +
          '<div class="q-num">Question ' + (session.idx + 1) + ' · thème : ' + escapeHtml(q.topic) + '</div>' +
          '<div class="q-text">' + q.q + '</div>' +
          '<div class="opts" id="opts">' +
            q.opts.map((o, i) => '<div class="opt" data-i="' + i + '"><span class="mark">' + String.fromCharCode(65 + i) + '</span><span>' + o + '</span></div>').join('') +
          '</div>' +
          '<div class="q-explain" id="qExplain"></div>' +
          '<div class="q-foot">' +
            '<button class="btn btn-ghost" id="prevQ"' + (session.idx === 0 ? ' disabled' : '') + '>Précédent</button>' +
            '<button class="btn btn-primary" id="nextQ">' + (session.idx === session.questions.length - 1 ? 'Terminer ✓' : 'Suivant →') + '</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (session.examMode) updateTimer();
    const opts = root.querySelectorAll('.opt');
    if (answered !== null) {
      if (session.examMode) { opts[answered] && opts[answered].classList.add('selected'); }
      else showAnswer(opts, q, answered);
    }

    opts.forEach(opt => opt.addEventListener('click', () => {
      const i = +opt.dataset.i;
      if (session.examMode) {
        session.answers[session.idx] = i;
        opts.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
      } else {
        if (session.answers[session.idx] !== null) return;
        session.answers[session.idx] = i;
        showAnswer(opts, q, i);
        recordResult(q, i === q.correct);
      }
    }));

    document.getElementById('nextQ').addEventListener('click', next);
    document.getElementById('prevQ').addEventListener('click', prev);
    document.getElementById('quitQuiz').addEventListener('click', () => { if (session.timerId) clearInterval(session.timerId); renderHome(); });
  }

  function showAnswer(opts, q, chosen) {
    opts.forEach((o, i) => {
      o.classList.add('disabled');
      if (i === q.correct) o.classList.add('correct');
      else if (i === chosen) o.classList.add('wrong');
      if (i === chosen) o.classList.add('selected');
    });
    const ex = document.getElementById('qExplain');
    if (ex) {
      const ok = chosen === q.correct;
      ex.classList.add('show');
      ex.innerHTML = '<strong>' + (ok ? '✅ Correct !' : '❌ Pas tout à fait.') + '</strong> ' + q.explain;
    }
  }

  function recordResult(q, ok) {
    const key = session.idx + '_' + q.topic;
    if (recorded[key]) return; recorded[key] = true;
    if (!ok) { const w = LS.get('weakTopics', {}) || {}; w[q.topic] = (w[q.topic] || 0) + 1; LS.set('weakTopics', w); }
  }

  function next() { if (session.idx < session.questions.length - 1) { session.idx++; renderQuestion(); } else finish(); }
  function prev() { if (session.idx > 0) { session.idx--; renderQuestion(); } }

  /* ---------- RÉSULTAT ---------- */
  function finish() {
    if (session.timerId) clearInterval(session.timerId);
    let correct = 0; const wrongTopics = {};
    session.questions.forEach((q, i) => {
      const ok = session.answers[i] === q.correct;
      if (ok) correct++;
      else {
        wrongTopics[q.topic] = (wrongTopics[q.topic] || 0) + 1;
        if (session.examMode) { const w = LS.get('weakTopics', {}) || {}; w[q.topic] = (w[q.topic] || 0) + 1; LS.set('weakTopics', w); }
      }
    });
    const total = session.questions.length;
    const pct = Math.round(correct / total * 100);
    const cls = pct >= 70 ? 'score-good' : pct >= 50 ? 'score-mid' : 'score-bad';
    const msg = pct >= 90 ? 'Excellent ! Tu maîtrises 🏆' : pct >= 70 ? 'Très bien, continue ! 🔥' : pct >= 50 ? 'Pas mal, révise les points faibles 💪' : 'Courage, reprends le chapitre 📚';

    LS.set('quizDone', (LS.get('quizDone', 0) || 0) + 1);
    if (pct === 100) LS.set('perfectQuiz', (LS.get('perfectQuiz', 0) || 0) + 1);
    const best = LS.get('bestScore', 0) || 0; if (pct > best) LS.set('bestScore', pct);
    if (window.NGL && window.NGL.checkBadges) window.NGL.checkBadges();

    const weakList = Object.entries(wrongTopics).sort((a, b) => b[1] - a[1]);
    root.innerHTML =
      '<div class="quiz-shell"><div class="q-card result-card reveal in">' +
        '<div class="result-score ' + cls + '">' + pct + '%</div>' +
        '<p style="font-size:1.2rem;font-weight:700;margin:6px 0">' + correct + ' / ' + total + ' bonnes réponses</p>' +
        '<p class="muted">' + msg + '</p>' +
        (weakList.length ?
          '<div class="weak-list"><h4 style="margin:18px 0 8px">À revoir :</h4>' +
          weakList.map(e => '<div class="weak-item"><span>' + escapeHtml(e[0]) + '</span><span class="badge amber">' + e[1] + ' erreur' + (e[1] > 1 ? 's' : '') + '</span></div>').join('') +
          '</div>' : '<div class="callout tip" style="margin-top:18px"><span class="ico">🎉</span><div>Aucune erreur sur un thème — superbe !</div></div>') +
        '<div style="display:flex;gap:12px;justify-content:center;margin-top:24px;flex-wrap:wrap">' +
          '<button class="btn btn-primary" id="retry">↻ Recommencer</button>' +
          '<button class="btn btn-ghost" id="review">📖 Revoir les réponses</button>' +
          '<button class="btn btn-ghost" id="home">🏠 Accueil QCM</button>' +
        '</div>' +
      '</div></div>';

    document.getElementById('retry').addEventListener('click', () => startSession(session.chapKey, session.examMode));
    document.getElementById('home').addEventListener('click', renderHome);
    document.getElementById('review').addEventListener('click', () => { session.idx = 0; session.examMode = false; renderReview(); });
  }

  function renderReview() {
    renderQuestion();
    const q = session.questions[session.idx];
    const opts = root.querySelectorAll('.opt');
    if (session.answers[session.idx] !== null) showAnswer(opts, q, session.answers[session.idx]);
  }

  renderHome();
})();
