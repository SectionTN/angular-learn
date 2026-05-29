/* ============================================================
   Angular Learn — app.js
   Logique partagée : thème, navigation, progression, recherche,
   favoris, notes, raccourcis, mode focus, animations.
   NOTE: tout le HTML injecté via innerHTML est statique et contrôlé
   par l'application (aucune entrée utilisateur non échappée).
   ============================================================ */

(function () {
  'use strict';

  const LS = {
    get(k, def) { try { return JSON.parse(localStorage.getItem('ngl_' + k)) ?? def; } catch { return def; } },
    set(k, v) { try { localStorage.setItem('ngl_' + k, JSON.stringify(v)); } catch {} },
  };
  window.NGL = window.NGL || {};
  window.NGL.LS = LS;

  /* ---------- Liste des chapitres (référence globale) ---------- */
  const CHAPTERS = [
    { id: 'composants',   num: '01', file: 'chapters/01-composants.html',  title: 'Composants & Data Binding', icon: '🧩' },
    { id: 'routing',      num: '02', file: 'chapters/02-routing.html',     title: 'Routing & Navigation SPA', icon: '🧭' },
    { id: 'forms',        num: '03', file: 'chapters/03-forms.html',       title: 'Formulaires (Forms)', icon: '📝' },
    { id: 'pipes',        num: '04', file: 'chapters/04-pipes.html',       title: 'Pipes & Transformations', icon: '🔧' },
    { id: 'services',     num: '05', file: 'chapters/05-services-di.html', title: 'Services & Injection (DI)', icon: '💉' },
    { id: 'http',         num: '06', file: 'chapters/06-http-crud.html',   title: 'HTTP, JSON-server & CRUD', icon: '🌐' },
  ];
  window.NGL.CHAPTERS = CHAPTERS;

  /* ---------- THÈME ---------- */
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    LS.set('theme', t);
    const btn = document.getElementById('themeToggle');
    if (btn) btn.textContent = t === 'light' ? '🌙' : '☀️';
  }
  function initTheme() {
    const saved = LS.get('theme', 'dark');
    applyTheme(saved);
    const btn = document.getElementById('themeToggle');
    if (btn) btn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      applyTheme(cur === 'light' ? 'dark' : 'light');
    });
  }

  /* ---------- NAV MOBILE ---------- */
  function initNav() {
    const burger = document.getElementById('burger');
    const links = document.getElementById('navLinks');
    if (burger && links) burger.addEventListener('click', () => links.classList.toggle('open'));
    const path = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(a => {
      const href = a.getAttribute('href') || '';
      if (href.endsWith(path) && path !== '') a.classList.add('active');
      if ((path === 'index.html' || path === '') && href.includes('index')) a.classList.add('active');
    });
  }

  /* ---------- REVEAL au scroll ---------- */
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(e => io.observe(e));
  }

  /* ---------- COPIER LE CODE ---------- */
  function initCopy() {
    document.querySelectorAll('.code-block').forEach(block => {
      if (block.querySelector('.copy')) return;
      const pre = block.querySelector('pre');
      if (!pre) return;
      const btn = document.createElement('button');
      btn.className = 'copy'; btn.textContent = 'Copier';
      btn.addEventListener('click', () => {
        navigator.clipboard.writeText(pre.innerText).then(() => {
          btn.textContent = '✓ Copié'; setTimeout(() => btn.textContent = 'Copier', 1500);
        });
      });
      block.appendChild(btn);
    });
  }

  /* ---------- ACCORDÉONS / EXOS ---------- */
  function initAccordions() {
    document.querySelectorAll('.acc-head').forEach(h => {
      h.addEventListener('click', () => h.parentElement.classList.toggle('open'));
    });
    document.querySelectorAll('.exo-head').forEach(h => {
      h.addEventListener('click', (e) => {
        if (e.target.closest('.sol-toggle')) return;
        h.parentElement.classList.toggle('open');
      });
    });
    document.querySelectorAll('.sol-toggle').forEach(t => {
      t.addEventListener('click', (e) => {
        e.stopPropagation();
        const sol = document.getElementById(t.dataset.target);
        if (sol) {
          const hidden = sol.classList.toggle('hidden');
          t.textContent = hidden ? '👁️ Afficher la solution' : '🙈 Masquer la solution';
        }
      });
    });
  }

  /* ---------- TABS ---------- */
  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(group => {
      const tabs = group.querySelectorAll('.tab');
      const panels = group.querySelectorAll('.tab-panel');
      tabs.forEach((tab, i) => tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.dataset.tab;
        const panel = target ? group.querySelector('#' + target) : panels[i];
        if (panel) panel.classList.add('active');
      }));
    });
  }

  /* ---------- TOC actif (scroll spy) ---------- */
  function initTocSpy() {
    const toc = document.querySelector('.toc');
    if (!toc) return;
    const links = toc.querySelectorAll('a');
    const map = {};
    links.forEach(a => { const id = a.getAttribute('href').replace('#', ''); const t = document.getElementById(id); if (t) map[id] = a; });
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          links.forEach(a => a.classList.remove('active'));
          if (map[e.target.id]) map[e.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-90px 0px -70% 0px' });
    Object.keys(map).forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ---------- PROGRESSION ---------- */
  function getProgress() { return LS.get('progress', {}); }
  function markChapterRead(id) {
    const p = getProgress(); if (!p[id]) { p[id] = true; LS.set('progress', p); toast('Chapitre marqué comme lu ✓'); checkBadges(); }
  }
  window.NGL.markChapterRead = markChapterRead;
  window.NGL.getProgress = getProgress;

  function initChapterComplete() {
    const btn = document.getElementById('markRead');
    if (!btn) return;
    const id = btn.dataset.chapter;
    const refresh = () => {
      const done = getProgress()[id];
      btn.textContent = done ? '✓ Chapitre terminé' : '✅ Marquer comme lu';
      btn.classList.toggle('btn-ghost', !!done);
      btn.classList.toggle('btn-primary', !done);
    };
    btn.addEventListener('click', () => {
      const p = getProgress(); p[id] = !p[id]; LS.set('progress', p); refresh();
      if (p[id]) { toast('Bravo ! Chapitre terminé 🎉'); checkBadges(); }
    });
    refresh();
  }

  /* ---------- FAVORIS ---------- */
  function initFavorites() {
    const favs = LS.get('favs', {});
    document.querySelectorAll('.fav-btn').forEach(b => {
      const k = b.dataset.fav;
      if (favs[k]) b.classList.add('on');
      b.addEventListener('click', (e) => {
        e.preventDefault(); e.stopPropagation();
        const f = LS.get('favs', {});
        f[k] = !f[k]; LS.set('favs', f);
        b.classList.toggle('on', f[k]);
        toast(f[k] ? 'Ajouté aux favoris ⭐' : 'Retiré des favoris');
      });
    });
  }

  /* ---------- NOTES ---------- */
  function initNotes() {
    document.querySelectorAll('.notes-area').forEach(area => {
      const k = area.dataset.note || 'global';
      area.value = LS.get('note_' + k, '');
      let t;
      area.addEventListener('input', () => {
        clearTimeout(t);
        t = setTimeout(() => { LS.set('note_' + k, area.value); const h = area.parentElement.querySelector('.save-hint'); if (h) { h.textContent = '✓ Enregistré'; setTimeout(() => h.textContent = 'Sauvegarde automatique', 1200); } }, 500);
      });
    });
  }

  /* ---------- BADGES ---------- */
  const BADGES = [
    { id: 'first', em: '🚀', nm: 'Premier pas', test: p => Object.keys(p.progress || {}).filter(k => p.progress[k]).length >= 1 },
    { id: 'half', em: '🔥', nm: 'Mi-parcours', test: p => Object.keys(p.progress || {}).filter(k => p.progress[k]).length >= 3 },
    { id: 'all', em: '🏆', nm: 'Tout lu', test: p => Object.keys(p.progress || {}).filter(k => p.progress[k]).length >= 6 },
    { id: 'quiz', em: '🎯', nm: 'Quizzeur', test: p => (p.quizDone || 0) >= 1 },
    { id: 'ace', em: '💎', nm: 'Sans faute', test: p => (p.perfectQuiz || 0) >= 1 },
    { id: 'note', em: '✍️', nm: 'Studieux', test: () => Object.keys(localStorage).some(k => k.startsWith('ngl_note_') && (JSON.parse(localStorage.getItem(k) || '""') || '').length > 10) },
  ];
  window.NGL.BADGES = BADGES;
  function checkBadges() {
    const state = { progress: getProgress(), quizDone: LS.get('quizDone', 0), perfectQuiz: LS.get('perfectQuiz', 0) };
    const earned = LS.get('badges', {});
    BADGES.forEach(b => { if (b.test(state) && !earned[b.id]) { earned[b.id] = true; toast('Badge débloqué : ' + b.em + ' ' + b.nm); } });
    LS.set('badges', earned);
    renderBadges();
  }
  window.NGL.checkBadges = checkBadges;
  function renderBadges() {
    const wrap = document.getElementById('badgesRow'); if (!wrap) return;
    const earned = LS.get('badges', {});
    wrap.innerHTML = BADGES.map(b =>
      '<div class="achv ' + (earned[b.id] ? 'earned' : '') + '">' +
      '<span class="em">' + b.em + '</span>' +
      '<span class="nm ' + (earned[b.id] ? '' : 'locked') + '">' + (earned[b.id] ? b.nm : '🔒') + '</span>' +
      '</div>').join('');
  }
  window.NGL.renderBadges = renderBadges;

  /* ---------- RECHERCHE GLOBALE ---------- */
  const SEARCH_INDEX = [
    { cat: 'Chapitre', t: 'Composants & Data Binding', u: 'chapters/01-composants.html', kw: 'component selector template input output binding interpolation' },
    { cat: 'Chapitre', t: 'Routing & Navigation', u: 'chapters/02-routing.html', kw: 'route routerlink router-outlet activatedroute spa navigation params' },
    { cat: 'Chapitre', t: 'Formulaires', u: 'chapters/03-forms.html', kw: 'form template-driven reactive formgroup formcontrol validators ngmodel validation' },
    { cat: 'Chapitre', t: 'Pipes', u: 'chapters/04-pipes.html', kw: 'pipe date currency uppercase lowercase custom transform decimal percent' },
    { cat: 'Chapitre', t: 'Services & DI', u: 'chapters/05-services-di.html', kw: 'service injection dependency injectable singleton observable rxjs' },
    { cat: 'Chapitre', t: 'HTTP & CRUD & JSON-server', u: 'chapters/06-http-crud.html', kw: 'http json-server rest api get post put delete crud httpclient observable' },
    { cat: 'Outil', t: 'Simulateur de Routing', u: 'chapters/02-routing.html#sim', kw: 'simulateur routing spa router-outlet demo' },
    { cat: 'Outil', t: 'Simulateur de Validation', u: 'chapters/03-forms.html#sim', kw: 'simulateur validation forms touched dirty valid' },
    { cat: 'Outil', t: 'Pipe Playground', u: 'chapters/04-pipes.html#playground', kw: 'pipe playground transformation live' },
    { cat: 'Outil', t: 'Simulation CRUD', u: 'chapters/06-http-crud.html#sim', kw: 'crud simulation http json-server' },
    { cat: 'Révision', t: 'Fiches de révision + Dernière heure', u: 'revision/fiches.html', kw: 'fiche revision cli commande syntaxe examen derniere heure' },
    { cat: 'Révision', t: 'Mini-projets Angular', u: 'revision/projets.html', kw: 'projet todo crud dashboard gestion etudiants produits ecommerce blog' },
    { cat: 'Entraînement', t: 'QCM & Examens', u: 'qcm/qcm.html', kw: 'qcm quiz examen question score timer' },
    { cat: 'Entraînement', t: 'Exercices', u: 'exercices/exercices.html', kw: 'exercice tp facile moyen difficile solution' },
    { cat: 'Accueil', t: 'Tableau de bord', u: 'index.html', kw: 'accueil dashboard progression home' },
  ];
  function searchPrefix() { return (location.pathname.includes('/chapters/') || location.pathname.includes('/qcm/') || location.pathname.includes('/exercices/') || location.pathname.includes('/revision/')) ? '../' : ''; }
  function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function initSearch() {
    const modal = document.getElementById('searchModal');
    const input = document.getElementById('searchInput');
    const results = document.getElementById('searchResults');
    if (!modal) return;
    const open = () => { modal.classList.add('open'); input.value = ''; render(''); setTimeout(() => input.focus(), 50); };
    const close = () => modal.classList.remove('open');
    window.NGL.openSearch = open;
    const prefix = searchPrefix();
    function render(q) {
      const ql = q.toLowerCase().trim();
      const list = !ql ? SEARCH_INDEX : SEARCH_INDEX.filter(s => (s.t + ' ' + s.kw + ' ' + s.cat).toLowerCase().includes(ql));
      results.innerHTML = list.length
        ? list.map(s => '<a href="' + prefix + s.u + '"><div class="sr-cat">' + escapeHtml(s.cat) + '</div><div class="sr-title">' + escapeHtml(s.t) + '</div></a>').join('')
        : '<div style="padding:20px 24px;color:var(--text-dim)">Aucun résultat…</div>';
    }
    input.addEventListener('input', () => render(input.value));
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    const trigger = document.getElementById('searchTrigger');
    if (trigger) trigger.addEventListener('click', open);
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); open(); }
      if (e.key === 'Escape') close();
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') { e.preventDefault(); open(); }
    });
  }

  /* ---------- RACCOURCIS / MODE FOCUS ---------- */
  function initShortcuts() {
    document.addEventListener('keydown', e => {
      if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;
      if (e.key === 'f' && !e.ctrlKey && !e.metaKey) { document.body.classList.toggle('focus-mode'); toast(document.body.classList.contains('focus-mode') ? 'Mode focus activé 🎯' : 'Mode focus désactivé'); }
      if (e.key === 't' && !e.ctrlKey && !e.metaKey) { const cur = document.documentElement.getAttribute('data-theme'); applyTheme(cur === 'light' ? 'dark' : 'light'); }
    });
  }

  /* ---------- TOAST ---------- */
  let toastEl, toastT;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }
  window.NGL.toast = toast;

  /* ---------- INIT ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme(); initNav(); initReveal(); initCopy(); initAccordions(); initTabs();
    initTocSpy(); initChapterComplete(); initFavorites(); initNotes(); initSearch(); initShortcuts();
    renderBadges(); checkBadges();
    if (window.Prism) Prism.highlightAll();
  });
})();
