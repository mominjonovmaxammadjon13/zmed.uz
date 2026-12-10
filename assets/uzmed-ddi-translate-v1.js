/* ============================================================================
   UZMED · DDI Pro "Dori profili" — FDA matnini avtomatik o'zbekchalashtirish v1
   ----------------------------------------------------------------------------
   DDI Pro oynasidagi dori profili (Ko'rsatmalar, Ogohlantirishlar, Dozalash,
   Chiqarilish shakllari, boxed warning va h.k.) FDA yorlig'idan inglizcha keladi.
   Bu modul ular ekranda paydo bo'lishi bilan, tugmasiz, mavjud server yo'li
   /api/ai/fda-translate orqali (OpenRouter, arzon model: google/gemini-3.1-flash-lite,
   kalit faqat serverda) o'zbekchaga o'giradi. Natija serverda va brauzerda
   keshlanadi — bir matn bir marta tarjima qilinadi (xarajat minimal).
   Har profil tepasida "Asl matn (EN)" tugmasi — doza va cheklovlarni solishtirish uchun.
   Xato bo'lsa inglizcha matn o'z holicha qoladi. Additive: DDI Pro kodiga tegilmaydi.
   ========================================================================== */
(function (W, D) {
  'use strict';
  if (W.__UZMED_DDI_TR_V1__) return;
  W.__UZMED_DDI_TR_V1__ = true;

  var API = '/api/ai/fda-translate';
  var LS = 'uzmed_ddi_tr_v1';
  var TARGET = '.uzdp-p .uzdp-kv > p:not(.na), .uzdp-p .uzdp-sec > p:not(.na), .uzdp-p .uzdp-bbw > p';
  var MAX_ONE = 5800, MAX_BATCH = 10, MAX_BATCH_CHARS = 20000;
  var EN = /\b(the|and|of|to|or|if|with|for|do|not|use|may|your|this|is|are|be|you|should|take|children|years|adults|daily|doctor|ask|when|before|after|dose|patients|tablets?|capsules?|indicated|treatment|in|by|as|at|on|from|than|have|has|can)\b/gi;

  var orig = new WeakMap();
  var store = {};
  try { store = JSON.parse(W.localStorage.getItem(LS) || '{}') || {}; } catch (e) { store = {}; }
  function save() {
    try {
      var keys = Object.keys(store);
      if (keys.length > 600) keys.slice(0, keys.length - 600).forEach(function (k) { delete store[k]; });
      W.localStorage.setItem(LS, JSON.stringify(store));
    } catch (e) {}
  }
  function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36) + '_' + s.length;
  }
  // server bilan bir xil mezon: kamida 20 lotin harf va 2+ inglizcha so'z
  function looksEnglish(t) {
    var letters = (t.match(/[A-Za-z]/g) || []).length, non = (t.match(/[^\x00-\x7F]/g) || []).length;
    if (letters < 20 || non > letters * 0.1) return false;
    var words = t.toLowerCase().match(/[a-z]+/g) || [];
    var en = (t.match(EN) || []).length;
    return en >= 2 && en >= words.length * 0.06;
  }
  function el(t, c, x) { var e = D.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function card(p) { return p.closest('.uzdp-p'); }

  /* ---- profil darajasidagi holat qatori + "Asl matn" tugmasi ---- */
  function bar(c) {
    var body = c.querySelector('.uzdp-pb'); if (!body) return null;
    var b = body.querySelector(':scope > .uzdt-bar');
    if (!b) {
      b = el('div', 'uzdt-bar');
      var s = el('span', 'uzdt-st');
      var t = el('button', 'uzdt-tg', 'Asl matn (EN)'); t.type = 'button'; t.hidden = true;
      t.addEventListener('click', function (e) {
        e.stopPropagation();
        var showEn = c.getAttribute('data-uzdt-view') !== 'en';
        Array.prototype.forEach.call(c.querySelectorAll('[data-uz-tr="done"],[data-uz-tr="en"]'), function (p) {
          var o = orig.get(p); if (!o) return;
          p.textContent = showEn ? o.en : o.uz;
          p.setAttribute('data-uz-tr', showEn ? 'en' : 'done');
          if (showEn) p.setAttribute('lang', 'en'); else p.setAttribute('lang', 'uz');
        });
        c.setAttribute('data-uzdt-view', showEn ? 'en' : 'uz');
        t.textContent = showEn ? 'O‘zbekcha' : 'Asl matn (EN)';
      });
      b.appendChild(s); b.appendChild(t);
      body.insertBefore(b, body.firstChild);
    }
    return b;
  }
  function refreshBar(c) {
    if (!c || !c.isConnected) return;
    var pend = c.querySelectorAll('[data-uz-tr="pending"]').length;
    var done = c.querySelectorAll('[data-uz-tr="done"],[data-uz-tr="en"]').length;
    var fail = c.querySelectorAll('[data-uz-tr="fail"]').length;
    if (!pend && !done && !fail) return;
    var b = bar(c); if (!b) return;
    var s = b.querySelector('.uzdt-st'), t = b.querySelector('.uzdt-tg');
    b.className = 'uzdt-bar' + (pend ? ' is-load' : fail && !done ? ' is-warn' : '');
    s.textContent = pend ? 'FDA matni o‘zbekchaga tarjima qilinmoqda…'
      : fail && !done ? (c.__uzdtLimit ? 'Tarjima limiti — keyinroq qayta urinib ko‘ring. Asl matn ko‘rsatilmoqda.' : 'Tarjima vaqtincha ishlamadi — asl inglizcha matn ko‘rsatilmoqda.')
      : 'FDA matni sun’iy intellekt yordamida o‘zbekchaga tarjima qilingan. Doza va cheklovlarni asl matn bilan solishtiring.';
    t.hidden = !done;
  }
  function apply(p, en, uz) {
    orig.set(p, { en: en, uz: uz });
    var c = card(p);
    var showEn = c && c.getAttribute('data-uzdt-view') === 'en';
    p.textContent = showEn ? en : uz;
    p.setAttribute('data-uz-tr', showEn ? 'en' : 'done');
    p.setAttribute('lang', showEn ? 'en' : 'uz');
  }

  /* ---- server bilan ishlash (navbat, bo'laklab) ---- */
  var queue = [], timer = 0, inflight = 0;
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
    if (inflight >= 2 || !queue.length) return;
    var batch = [], chars = 0;
    while (queue.length && batch.length < MAX_BATCH && chars + queue[0].en.length <= MAX_BATCH_CHARS) { var q = queue.shift(); chars += q.en.length; batch.push(q); }
    if (!batch.length) batch.push(queue.shift());
    inflight++;
    post(batch.map(function (q, i) { return { k: String(i), t: q.en }; }), function (items, status) {
      inflight--;
      var cards = new Set();
      batch.forEach(function (q, i) {
        var r = items && items[i];
        var c = q.p.isConnected ? card(q.p) : null;
        if (r && typeof r.uz === 'string' && r.uz) {
          store[q.h] = r.uz;
          if (q.p.isConnected && q.p.textContent.trim() === q.en) apply(q.p, q.en, r.uz);
        } else if (q.p.isConnected) {
          q.p.setAttribute('data-uz-tr', r && r.skip ? 'skip' : 'fail');
          if (c && (status === 429 || (r && r.error === 'daily_limit'))) c.__uzdtLimit = true;
        }
        if (c) cards.add(c);
      });
      save();
      cards.forEach(refreshBar);
      if (queue.length && !timer) timer = W.setTimeout(flush, 60);
    });
    if (queue.length && inflight < 2 && !timer) timer = W.setTimeout(flush, 60);
  }
  function scan() {
    var found = D.querySelectorAll(TARGET);
    var touched = new Set();
    Array.prototype.forEach.call(found, function (p) {
      var st = p.getAttribute('data-uz-tr');
      var cur = String(p.textContent || '').trim();
      // DDI Pro profilni qayta chizgan bo'lsa (yangi matn) — qayta ko'rib chiqiladi
      if (st) {
        var o = orig.get(p);
        if (st === 'pending' || st === 'skip' || st === 'fail') return;
        if (o && (cur === o.uz || cur === o.en)) return;
      }
      if (!looksEnglish(cur) || cur.length > MAX_ONE) { p.setAttribute('data-uz-tr', 'skip'); return; }
      var h = hash(cur), c = card(p);
      if (store[h]) { apply(p, cur, store[h]); if (c) touched.add(c); return; }
      p.setAttribute('data-uz-tr', 'pending');
      queue.push({ p: p, en: cur, h: h });
      if (c) touched.add(c);
    });
    touched.forEach(refreshBar);
    if (queue.length && !timer) timer = W.setTimeout(flush, 120);
  }

  function css() {
    if (D.getElementById('uzdt-css') || !D.head) return;
    var s = D.createElement('style'); s.id = 'uzdt-css';
    s.textContent = [
      '.uzdt-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 9px;padding:8px 10px;border-radius:10px;',
      ' background:rgba(56,189,248,.1);border:1px solid rgba(56,189,248,.24);color:#7dd3fc;font-size:11px;line-height:1.45}',
      '.uzdt-st{flex:1;min-width:160px}',
      '.uzdt-bar.is-load .uzdt-st::before{content:"";display:inline-block;vertical-align:-1px;width:9px;height:9px;margin-right:6px;border-radius:50%;',
      ' border:2px solid currentColor;border-right-color:transparent;animation:uzdtSpin .8s linear infinite}',
      '.uzdt-bar.is-warn{background:rgba(245,158,11,.1);border-color:rgba(245,158,11,.26);color:#fcd34d}',
      '.uzdt-tg{flex:none;min-height:32px;padding:0 12px;border-radius:999px;border:1px solid rgba(125,211,252,.35);background:transparent;',
      ' color:#bae6fd;font:inherit;font-size:11.5px;font-weight:700;cursor:pointer;-webkit-tap-highlight-color:transparent}',
      '.uzdt-tg[hidden]{display:none}',
      '.uzdp-p [data-uz-tr="pending"]{opacity:.55}',
      '@keyframes uzdtSpin{to{transform:rotate(360deg)}}',
      '@media (prefers-reduced-motion:reduce){.uzdt-bar.is-load .uzdt-st::before{animation:none}}'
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
    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var t = list[i].target;
        if (t && t.nodeType === 1 && (t.closest ? t.closest('.uzdp-ov,#uzdp-panel,.uzdp-p') : null)) { schedule(); return; }
        var a = list[i].addedNodes;
        for (var j = 0; j < a.length; j++) if (a[j].nodeType === 1 && (a[j].matches('.uzdp-p,.uzdp-ov') || a[j].querySelector('.uzdp-p'))) { schedule(); return; }
      }
    }).observe(root, { childList: true, subtree: true, characterData: true });
    schedule();
  }
  W.UZMEDDdiTranslate = { scan: scan, version: '1.0' };
  var n = 0;
  (function loop() { try { attach(); } catch (e) {} W.setTimeout(loop, ++n < 30 ? 1000 : 5000); })();
})(window, document);
