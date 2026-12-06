/* ============================================================================
   UZMED · FDA matnini avtomatik o'zbekchalashtirish v1  (uzmed-fda-translate-v1)
   ----------------------------------------------------------------------------
   Dori oynasidagi FDA/openFDA bloklari (Ko'rsatmalar, Dozalash, Ogohlantirish)
   inglizcha keladi. Bu modul ular ekranda paydo bo'lishi bilan, tugmasiz,
   server orqali (/api/ai/fda-translate → OpenRouter, arzon model) o'zbekchaga
   o'giradi. Natija serverda va brauzerda keshlanadi — bir matn bir marta
   tarjima qilinadi. Asl inglizcha matnni "Asl matn" tugmasi bilan ko'rish mumkin.
   Xato bo'lsa inglizcha matn o'z holicha qoladi. Additive.
   ========================================================================== */
(function (W, D) {
  'use strict';
  if (W.__UZMED_FDA_TR_V1__) return;
  W.__UZMED_FDA_TR_V1__ = true;

  var API = '/api/ai/fda-translate';
  var SEL = '[data-uzmed-clinical="1"]';
  var LS = 'uzmed_fda_tr_v1';
  var EN = /\b(the|and|of|to|or|if|with|for|do|not|use|may|your|this|is|are|be|you|should|take|children|years|adults|daily|doctor|ask|when|before|after|dose|patients)\b/gi;

  var ENLBL = /^(?:[\s&\/,-]|INDICATIONS|USAGE|DOSAGE|ADMINISTRATION|WARNINGS?|CONTRAINDICATIONS|ADVERSE|REACTIONS|PRECAUTIONS|DRUG|INTERACTIONS|PREGNANCY|LACTATION|OVERDOSAGE|BOXED|USE|IN|SPECIFIC|POPULATIONS|PEDIATRIC|GERIATRIC|MECHANISM|OF|ACTION|CLINICAL|PHARMACOLOGY|DESCRIPTION|STORAGE|AND|HANDLING|HOW|SUPPLIED|ACTIVE|INACTIVE|INGREDIENTS?|PURPOSE|DIRECTIONS|OTHER|INFORMATION|QUESTIONS|STOP|ASK|DOCTOR|WHEN|USING|KEEP|OUT|REACH|DO|NOT|RECALLS?|ENFORCEMENT|REPORTS?)+$/i;
  var orig = new WeakMap();
  var store = {};
  try { store = JSON.parse(W.localStorage.getItem(LS) || '{}') || {}; } catch (e) { store = {}; }
  function save() {
    try {
      var keys = Object.keys(store);
      if (keys.length > 400) keys.slice(0, keys.length - 400).forEach(function (k) { delete store[k]; });
      W.localStorage.setItem(LS, JSON.stringify(store));
    } catch (e) {}
  }
  function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36) + '_' + s.length;
  }
  function looksEnglish(t) {
    var letters = (t.match(/[A-Za-z]/g) || []).length, non = (t.match(/[^\x00-\x7F]/g) || []).length;
    if (letters < 20 || non > letters * 0.1) return false;
    return (t.match(EN) || []).length >= 2;
  }
  function el(t, c, x) { var e = D.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }

  function section(b) { return b.closest('.uzmed-di-section') || b.parentElement; }
  function setChip(b, text, kind) {
    var s = section(b); if (!s) return;
    var c = s.querySelector('.uzft-chip');
    if (!text) { if (c) c.remove(); return; }
    if (!c) { c = el('div', 'uzft-chip'); b.after(c); }
    c.className = 'uzft-chip' + (kind ? ' is-' + kind : '');
    c.textContent = text;
  }
  function addToggle(b) {
    var s = section(b); if (!s || s.querySelector('.uzft-toggle')) return;
    var t = el('button', 'uzft-toggle', 'Asl matn (EN)'); t.type = 'button';
    t.addEventListener('click', function () {
      var o = orig.get(b); if (!o) return;
      var showEn = b.getAttribute('data-uz-tr') === 'done';
      b.textContent = showEn ? o.en : o.uz;
      b.setAttribute('data-uz-tr', showEn ? 'en' : 'done');
      t.textContent = showEn ? 'O‘zbekcha' : 'Asl matn (EN)';
    });
    var more = s.querySelector('.uzmed-di-more');
    (more || b).after(t);
  }
  function apply(b, en, uz) {
    orig.set(b, { en: en, uz: uz });
    b.textContent = uz;
    b.setAttribute('data-uz-tr', 'done');
    b.setAttribute('lang', 'uz');
    setChip(b, '');
    addToggle(b);
  }
  function labels(root) {
    Array.prototype.forEach.call((root || D).querySelectorAll('.uzmed-di-sec-lbl:not([data-uz-lbl])'), function (l) {
      l.setAttribute('data-uz-lbl', '1');
      var v = l.textContent || '';
      var m = v.split(/\s+·\s+/);
      if (m.length > 1 && ENLBL.test(m[m.length - 1])) l.textContent = m.slice(0, -1).join(' · ');
    });
    Array.prototype.forEach.call((root || D).querySelectorAll('.uzmed-di-fda .uzmed-di-note:not([data-uz-note])'), function (n) {
      n.setAttribute('data-uz-note', '1');
      n.textContent = 'Klinik matn FDA rasmiy yorlig‘idan sun’iy intellekt yordamida o‘zbekchaga avtomatik tarjima qilingan. Doza va cheklovlarni "Asl matn" bilan solishtiring.';
    });
  }

  var queue = [], timer = 0, busy = 0;
  function post(items, done) {
    try {
      var x = new XMLHttpRequest();
      x.open('POST', API, true);
      x.setRequestHeader('Content-Type', 'application/json');
      x.timeout = 60000;
      x.onload = function () {
        var j = null; try { j = JSON.parse(x.responseText); } catch (e) {}
        done(x.status === 200 && j && j.ok ? j.items : null, x.status);
      };
      x.onerror = x.ontimeout = function () { done(null, 0); };
      x.send(JSON.stringify({ items: items }));
    } catch (e) { done(null, 0); }
  }
  function flush() {
    timer = 0;
    var batch = queue.splice(0, 8);
    if (!batch.length) return;
    busy++;
    post(batch.map(function (q, i) { return { k: String(i), t: q.en }; }), function (items, status) {
      busy--;
      batch.forEach(function (q, i) {
        var r = items && items[i];
        if (r && typeof r.uz === 'string' && r.uz) {
          store[q.h] = r.uz;
          if (q.b.isConnected) apply(q.b, q.en, r.uz);
        } else if (q.b.isConnected) {
          q.b.setAttribute('data-uz-tr', 'fail');
          setChip(q.b, status === 429 ? 'Tarjima limiti — keyinroq qayta urinib ko‘ring' : 'Tarjima vaqtincha ishlamadi — asl matn ko‘rsatilmoqda', 'warn');
        }
      });
      save();
      if (queue.length) timer = W.setTimeout(flush, 50);
    });
  }
  function scan() {
    labels();
    var found = D.querySelectorAll(SEL + ':not([data-uz-tr])');
    Array.prototype.forEach.call(found, function (b) {
      var en = String(b.textContent || '').trim();
      if (!looksEnglish(en)) { b.setAttribute('data-uz-tr', 'skip'); return; }
      var h = hash(en);
      if (store[h]) { apply(b, en, store[h]); return; }
      b.setAttribute('data-uz-tr', 'pending');
      setChip(b, 'O‘zbekchaga tarjima qilinmoqda…', 'load');
      queue.push({ b: b, en: en, h: h });
    });
    if (queue.length && !timer) timer = W.setTimeout(flush, 120);
  }

  function css() {
    if (D.getElementById('uzft-css') || !D.head) return;
    var s = D.createElement('style'); s.id = 'uzft-css';
    s.textContent = [
      '.uzft-chip{margin-top:6px;font-size:11.5px;color:var(--muted,#6b7280);display:flex;align-items:center;gap:6px}',
      '.uzft-chip.is-load::before{content:"";width:10px;height:10px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:uzftSpin .8s linear infinite}',
      '.uzft-chip.is-warn{color:#d97706}',
      '@keyframes uzftSpin{to{transform:rotate(360deg)}}',
      '.uzft-toggle{margin-top:6px;margin-left:8px;min-height:32px;padding:0 10px;border:1px solid var(--border,rgba(128,128,128,.3));border-radius:999px;background:transparent;color:var(--muted,#6b7280);font:inherit;font-size:11.5px;font-weight:700;cursor:pointer}',
      '.uzmed-di-section [data-uz-tr="pending"]{opacity:.55}',
      '@media (prefers-reduced-motion:reduce){.uzft-chip.is-load::before{animation:none}}'
    ].join('\n');
    D.head.appendChild(s);
  }

  var raf = 0, obsRoot = null;
  function schedule() { if (raf) return; raf = W.requestAnimationFrame(function () { raf = 0; try { scan(); } catch (e) {} }); }
  function attach() {
    css();
    var root = D.body;
    if (!root || root === obsRoot || typeof MutationObserver !== 'function') return;
    obsRoot = root;
    new MutationObserver(schedule).observe(root, { childList: true, subtree: true });
    schedule();
  }
  W.UZMEDFdaTranslate = { scan: scan, version: '1.0' };
  /* Bundler DOM ni almashtirsa — qayta ulanadi */
  var n = 0;
  (function loop() { try { attach(); } catch (e) {} W.setTimeout(loop, ++n < 30 ? 1000 : 5000); })();
})(window, document);
