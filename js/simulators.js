/* ============================================================
   Angular Learn — simulators.js
   Simulateurs interactifs (vanilla JS, aucun backend) :
   1) Routing SPA   2) Validation Forms   3) Pipe Playground
   4) CRUD / JSON-server   5) Binding Playground
   Sécurité : toute donnée utilisateur passe par escapeHtml().
   ============================================================ */

(function () {
  'use strict';

  function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  /* =========================================================
     1) SIMULATEUR DE ROUTING SPA
     ========================================================= */
  function initRoutingSim() {
    const sim = document.getElementById('routingSim');
    if (!sim) return;

    const routes = {
      '/accueil':  { tag: 'AccueilComponent', html: '<h3>🏠 Accueil</h3><p>Bienvenue ! Ceci est le composant <code>AccueilComponent</code>, chargé dans le <code>&lt;router-outlet&gt;</code>.</p>' },
      '/produits': { tag: 'ProduitsComponent', html: '<h3>📦 Produits</h3><p>Voici la liste des produits. Angular a détruit l\'ancien composant et monté <code>ProduitsComponent</code> — <strong>sans recharger la page</strong>.</p><ul><li>Clavier — 120 DT</li><li>Souris — 45 DT</li><li>Écran — 600 DT</li></ul>' },
      '/contact':  { tag: 'ContactComponent', html: '<h3>✉️ Contact</h3><p>Composant <code>ContactComponent</code>. L\'URL a changé mais le navigateur n\'a fait <strong>aucune</strong> requête HTML au serveur.</p>' },
    };

    const urlBar = sim.querySelector('.url-bar .path');
    const outlet = sim.querySelector('.outlet .route-view');
    const outletTag = sim.querySelector('.outlet-tag');
    const links = sim.querySelectorAll('.rlink');
    const reqCounter = sim.querySelector('#routeReqCount');
    let count = 0;

    function setView(tag, htmlContent) {
      outlet.classList.remove('route-view'); void outlet.offsetWidth; outlet.classList.add('route-view');
      outlet.innerHTML = htmlContent;
      outletTag.textContent = '<router-outlet> → ' + tag;
      count++; if (reqCounter) reqCounter.textContent = String(count);
    }

    function navigate(path) {
      const r = routes[path]; if (!r) return;
      urlBar.textContent = path;
      links.forEach(l => l.classList.toggle('active', l.dataset.path === path));
      setView(r.tag, r.html);
    }
    links.forEach(l => l.addEventListener('click', () => navigate(l.dataset.path)));

    const paramInput = sim.querySelector('#routeParam');
    const goParam = sim.querySelector('#goParam');
    if (goParam) goParam.addEventListener('click', () => {
      const id = escapeHtml((paramInput.value || '1').trim());
      urlBar.textContent = '/produits/' + id;
      links.forEach(l => l.classList.remove('active'));
      setView('DetailProduitComponent',
        '<h3>🔎 Détail produit #' + id + '</h3>' +
        '<p>Angular lit le paramètre via <code>ActivatedRoute</code> :</p>' +
        '<pre class="mini">this.route.snapshot.paramMap.get(\'id\') → "' + id + '"</pre>' +
        '<p>Le même composant est réutilisé, seul l\'<code>id</code> change.</p>');
    });

    navigate('/accueil');
  }

  /* =========================================================
     2) SIMULATEUR DE VALIDATION (Forms)
     ========================================================= */
  function initFormsSim() {
    const sim = document.getElementById('formsSim');
    if (!sim) return;

    const nameInput = sim.querySelector('#fName');
    const emailInput = sim.querySelector('#fEmail');
    const submitBtn = sim.querySelector('#fSubmit');
    const out = sim.querySelector('#formOut');

    const fields = [
      { el: nameInput, key: 'name', validate: v => {
          if (!v) return 'Le nom est obligatoire (required).';
          if (v.length < 3) return 'Minimum 3 caractères (minLength).';
          return null; } },
      { el: emailInput, key: 'email', validate: v => {
          if (!v) return 'L\'email est obligatoire (required).';
          if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) return 'Format email invalide (email).';
          return null; } },
    ];
    const state = {};

    function chipHtml(name, on) { return '<span class="state-chip ' + (on ? 'on' : 'off') + '">' + name + ': ' + on + '</span>'; }

    function renderField(f) {
      const v = f.el.value;
      const s = state[f.key] = state[f.key] || { touched: false, dirty: false };
      const err = f.validate(v);
      const valid = !err;
      const wrap = f.el.closest('.field');
      const msg = wrap.querySelector('.field-msg');
      const chips = wrap.querySelector('.state-chips');

      f.el.classList.toggle('is-valid', valid && s.dirty);
      f.el.classList.toggle('is-invalid', !valid && (s.touched || s.dirty));

      if (!valid && (s.touched || s.dirty)) { msg.textContent = '✗ ' + err; msg.className = 'field-msg err'; }
      else if (valid && s.dirty) { msg.textContent = '✓ Champ valide'; msg.className = 'field-msg ok'; }
      else { msg.textContent = ''; msg.className = 'field-msg'; }

      chips.innerHTML = chipHtml('valid', valid) + chipHtml('invalid', !valid) +
        chipHtml('touched', s.touched) + chipHtml('untouched', !s.touched) +
        chipHtml('dirty', s.dirty) + chipHtml('pristine', !s.dirty);
      return valid;
    }

    function renderAll() {
      const allValid = fields.map(renderField).every(Boolean);
      submitBtn.disabled = !allValid;
      return allValid;
    }

    fields.forEach(f => {
      f.el.addEventListener('input', () => { state[f.key] = state[f.key] || {}; state[f.key].dirty = true; renderAll(); });
      f.el.addEventListener('blur', () => { state[f.key] = state[f.key] || {}; state[f.key].touched = true; renderAll(); });
    });

    submitBtn.addEventListener('click', () => {
      if (renderAll()) {
        const payload = escapeHtml(JSON.stringify({ name: nameInput.value, email: emailInput.value }, null, 2));
        out.classList.remove('hidden');
        out.innerHTML = '<div class="callout tip"><span class="ico">✅</span><div><strong>Formulaire soumis !</strong>' +
          '<pre class="mini" style="margin-top:6px">' + payload + '</pre></div></div>';
        if (window.NGL) window.NGL.toast('Formulaire valide envoyé 🎉');
      }
    });
    renderAll();
  }

  /* =========================================================
     3) PIPE PLAYGROUND
     ========================================================= */
  function initPipePlayground() {
    const pg = document.getElementById('pipePlayground');
    if (!pg) return;

    const valueInput = pg.querySelector('#pipeValue');
    const typeSelect = pg.querySelector('#pipeType');
    const pills = pg.querySelectorAll('.pipe-pill');
    const out = pg.querySelector('#pipeOut');
    const expr = pg.querySelector('#pipeExpr');
    const chosen = [];

    const PIPES = {
      uppercase: { label: 'uppercase', fn: v => String(v).toUpperCase() },
      lowercase: { label: 'lowercase', fn: v => String(v).toLowerCase() },
      titlecase: { label: 'titlecase', fn: v => String(v).replace(/\w\S*/g, t => t[0].toUpperCase() + t.slice(1).toLowerCase()) },
      date:      { label: "date:'mediumDate'", fn: v => { const d = new Date(v); return isNaN(d) ? '⚠️ date invalide' : d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }); } },
      currency:  { label: "currency:'TND'", fn: v => { const n = parseFloat(v); return isNaN(n) ? '⚠️ nombre attendu' : new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'TND' }).format(n); } },
      number:    { label: "number:'1.2-2'", fn: v => { const n = parseFloat(v); return isNaN(n) ? '⚠️ nombre attendu' : new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n); } },
      percent:   { label: 'percent', fn: v => { const n = parseFloat(v); return isNaN(n) ? '⚠️ nombre attendu' : new Intl.NumberFormat('fr-FR', { style: 'percent', maximumFractionDigits: 1 }).format(n); } },
      slice:     { label: 'slice:0:5', fn: v => String(v).slice(0, 5) },
    };

    function compute() {
      let result = valueInput.value;
      chosen.forEach(p => { try { result = PIPES[p].fn(result); } catch { result = '⚠️ erreur'; } });
      out.textContent = result === '' ? '(vide)' : result;
      const chain = chosen.map(p => PIPES[p].label).join(' | ');
      expr.textContent = '{{ value' + (chain ? ' | ' + chain : '') + ' }}';
    }

    pills.forEach(p => p.addEventListener('click', () => {
      const name = p.dataset.pipe;
      const idx = chosen.indexOf(name);
      if (idx >= 0) { chosen.splice(idx, 1); p.classList.remove('active'); }
      else { chosen.push(name); p.classList.add('active'); }
      compute();
    }));

    if (typeSelect) typeSelect.addEventListener('change', () => {
      const presets = { texte: 'angular est génial', nombre: '1234.5678', date: '1988-04-15', pct: '0.256' };
      if (presets[typeSelect.value] != null) valueInput.value = presets[typeSelect.value];
      compute();
    });
    valueInput.addEventListener('input', compute);
    compute();
  }

  /* =========================================================
     4) SIMULATION CRUD / JSON-SERVER
     ========================================================= */
  function initCrudSim() {
    const sim = document.getElementById('crudSim');
    if (!sim) return;

    let db = [
      { id: 1, name: 'Clavier mécanique', price: 120 },
      { id: 2, name: 'Souris sans fil', price: 45 },
      { id: 3, name: 'Écran 27"', price: 600 },
    ];
    let nextId = 4;

    const listEl = sim.querySelector('#crudList');
    const logEl = sim.querySelector('#reqLog');
    const nameIn = sim.querySelector('#crudName');
    const priceIn = sim.querySelector('#crudPrice');
    const flow = sim.querySelector('#crudFlow');

    function log(method, path, status, extra) {
      const cls = { GET: 'm-get', POST: 'm-post', PUT: 'm-put', DELETE: 'm-delete' }[method];
      const line = document.createElement('div');
      line.className = 'l';
      line.innerHTML = '<span class="http-method ' + cls + '">' + method + '</span> ' +
        '<span>' + escapeHtml(path) + '</span> <span class="arrow">→</span> <span class="ok">' + escapeHtml(status) + '</span>' +
        (extra ? ' <span class="muted">' + escapeHtml(extra) + '</span>' : '');
      logEl.prepend(line);
    }

    function animateFlow() {
      if (!flow) return;
      const wires = flow.querySelectorAll('.wire');
      wires.forEach(w => w.classList.remove('go'));
      void flow.offsetWidth;
      if (wires[0]) wires[0].classList.add('go');
      setTimeout(() => { if (wires[1]) wires[1].classList.add('go'); }, 700);
    }

    function render() {
      if (!db.length) { listEl.innerHTML = '<p class="muted center">Aucun produit. Ajoutez-en un !</p>'; return; }
      listEl.innerHTML = db.map(p =>
        '<div class="crud-row" data-id="' + p.id + '">' +
        '<span class="id">#' + p.id + '</span>' +
        '<span class="nm">' + escapeHtml(p.name) + '</span>' +
        '<span class="px">' + escapeHtml(p.price) + ' DT</span>' +
        '<button class="btn btn-ghost btn-sm" data-act="put" data-id="' + p.id + '">✏️</button>' +
        '<button class="btn btn-ghost btn-sm" data-act="del" data-id="' + p.id + '">🗑️</button>' +
        '</div>').join('');
    }

    sim.querySelector('#crudGet').addEventListener('click', () => {
      animateFlow(); log('GET', '/produits', '200 OK', db.length + ' éléments'); render();
    });
    sim.querySelector('#crudAdd').addEventListener('click', () => {
      const name = (nameIn.value || '').trim();
      const price = parseFloat(priceIn.value);
      if (!name || isNaN(price)) { if (window.NGL) window.NGL.toast('Nom et prix requis'); return; }
      db.push({ id: nextId++, name, price }); animateFlow();
      log('POST', '/produits', '201 Created', name); render();
      nameIn.value = ''; priceIn.value = '';
    });
    listEl.addEventListener('click', e => {
      const btn = e.target.closest('button[data-act]'); if (!btn) return;
      const id = +btn.dataset.id;
      if (btn.dataset.act === 'del') {
        const row = listEl.querySelector('.crud-row[data-id="' + id + '"]');
        if (row) row.classList.add('removing');
        animateFlow(); log('DELETE', '/produits/' + id, '200 OK');
        setTimeout(() => { db = db.filter(p => p.id !== id); render(); }, 320);
      } else if (btn.dataset.act === 'put') {
        const item = db.find(p => p.id === id); if (!item) return;
        const np = prompt('Nouveau prix pour "' + item.name + '" :', item.price);
        if (np !== null && !isNaN(parseFloat(np))) {
          item.price = parseFloat(np); animateFlow();
          log('PUT', '/produits/' + id, '200 OK', 'prix=' + item.price); render();
        }
      }
    });

    log('GET', '/produits', '200 OK', 'chargement initial');
    render();
  }

  /* =========================================================
     5) BINDING PLAYGROUND
     ========================================================= */
  function initBindingPlayground() {
    const pg = document.getElementById('bindingPlayground');
    if (!pg) return;

    const twIn = pg.querySelector('#twInput');
    const twOut = pg.querySelector('#twOut');
    if (twIn && twOut) { const sync = () => twOut.textContent = twIn.value || '(vide)'; twIn.addEventListener('input', sync); sync(); }

    const colorIn = pg.querySelector('#propColor');
    const propBox = pg.querySelector('#propBox');
    if (colorIn && propBox) { const sync = () => { propBox.style.background = colorIn.value; propBox.textContent = '[style.background]="' + colorIn.value + '"'; }; colorIn.addEventListener('input', sync); sync(); }

    const evtBtn = pg.querySelector('#evtBtn');
    const evtOut = pg.querySelector('#evtOut');
    if (evtBtn && evtOut) { let c = 0; evtBtn.addEventListener('click', () => { c++; evtOut.textContent = String(c); }); }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initRoutingSim(); initFormsSim(); initPipePlayground(); initCrudSim(); initBindingPlayground();
  });
})();
