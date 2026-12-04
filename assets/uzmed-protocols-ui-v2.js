/* ============================================================================
   UZMED · Protokollar — qidiruv, oyna va tartib v2  (uzmed-protocols-ui-v2)
   ----------------------------------------------------------------------------
   • Qidiruv maydoni: shaffof "glass" uslub, ekran tepasida yopishib turadi.
     2 ta harf yoki MKB kodi yozilishi bilan ostida tayyor takliflar chiqadi;
     bosilsa protokol ochiladi (strelkalar + Enter ham ishlaydi).
   • "Oxirgi ko'rilganlar" bloki protokollar bo'limida ko'rsatilmaydi.
   • Protokol oynasi ilova sarlavhasi ostida qolmaydi: oyna sarlavha
     pastidan boshlanadi (telefon ekrani balandligi JS bilan aniqlanadi).
   • Oyna bo'limlari (Qisqacha / Tashxis / Davolash / Kuzatuv) — segment.
   Faqat ko'rinish; ma'lumot o'zgarmaydi. Additive.
   ========================================================================== */
(function (W, D) {
  'use strict';
  if (W.__UZMED_PROTO_UI_V2__) return;
  W.__UZMED_PROTO_UI_V2__ = true;

  var MAX = 8, MIN = 2;
  function el(t, c, x) { var e = D.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function norm(s) {
    return String(s || '').toLocaleLowerCase()
      .replace(/[‘’`ʻʼ'ʹ]/g, '')
      .replace(/ё/g, 'е')
      .replace(/\s+/g, ' ').trim();
  }
  function clean(s) { return String(s || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim(); }

  /* ── Indeks (faqat nom, MKB kodi, sinonimlar) ── */
  var idx = null, idxSig = '';
  function index() {
    var db = W.PROTOCOL_DB || {}, keys = Object.keys(db), sig = keys.length + '|' + keys[keys.length - 1];
    if (idx && sig === idxSig) return idx;
    idxSig = sig;
    var NS = W.UZMEDProtocolsPro || {};
    idx = keys.map(function (id) {
      var d = db[id] || {};
      var alt = [d.ru, d.nameRu, d.aliases, d.synonyms, d.alt].filter(Boolean).map(function (x) { return Array.isArray(x) ? x.join(' ') : String(x); }).join(' ');
      var g = '';
      try { g = NS.groupLabel ? NS.groupLabel(d) : ''; } catch (e) {}
      return {
        id: id, d: d, name: clean(d.name), icd: clean(d.icd), g: g,
        n: norm(clean(d.name)), c: norm(d.icd).replace(/\s/g, ''), a: norm(clean(alt)) + ' ' + norm(g),
        em: !!d._emerg || /anafilak|status|shok|o.tkir og.ir|hayotga xavf|stivens|toksik epidermal|dress/i.test(String(d.name || ''))
      };
    });
    return idx;
  }
  function find(q) {
    q = norm(q);
    if (q.length < MIN) return [];
    var code = /^[a-z]\d/i.test(q), qc = q.replace(/\s/g, ''), words = q.split(' ');
    var out = [];
    index().forEach(function (r, i) {
      var s = -1;
      if (code && r.c && r.c.indexOf(qc) === 0) s = 0;
      else if (r.n.indexOf(q) === 0) s = 1;
      else if ((' ' + r.n).indexOf(' ' + q) >= 0) s = 2;
      else if (r.c && r.c.indexOf(qc) >= 0 && qc.length >= 2 && /\d/.test(qc)) s = 3;
      else if (r.n.indexOf(q) >= 0) s = 4;
      else if (words.length > 1 && words.every(function (w) { return (r.n + ' ' + r.a).indexOf(w) >= 0; })) s = 5;
      else if (q.length >= 3 && r.a.indexOf(q) >= 0) s = 6;
      if (s >= 0 && (q.length >= 3 || s <= 3)) out.push({ r: r, s: s, i: i });
    });
    out.sort(function (a, b) { return a.s - b.s || a.r.n.length - b.r.n.length || a.i - b.i; });
    return out.map(function (x) { return x.r; });
  }

  /* Mos qismni ajratib ko'rsatish (textContent bilan, xavfsiz) */
  function hl(text, q) {
    var f = D.createDocumentFragment(), t = String(text || '');
    var nq = norm(q), lo = t.toLocaleLowerCase(), at = nq ? lo.indexOf(nq) : -1;
    if (at < 0) { f.appendChild(D.createTextNode(t)); return f; }
    f.appendChild(D.createTextNode(t.slice(0, at)));
    f.appendChild(el('mark', '', t.slice(at, at + nq.length)));
    f.appendChild(D.createTextNode(t.slice(at + nq.length)));
    return f;
  }

  /* ── Qidiruv maydoni va takliflar ── */
  var pop = null, active = -1, items = [], lastQ = '';
  function box() { var i = D.getElementById('protoSearchInput'); return i ? i.closest('.proto-search-box') : null; }
  function closePop() { if (pop) { pop.hidden = true; pop.replaceChildren(); } active = -1; items = []; setExp(false); }
  function setExp(v) { var i = D.getElementById('protoSearchInput'); if (i) i.setAttribute('aria-expanded', String(!!v)); }
  function openProto(id) {
    closePop();
    var i = D.getElementById('protoSearchInput'); if (i) i.blur();
    try { if (typeof W.openProtoModal === 'function') W.openProtoModal(id); } catch (e) {}
  }
  function mark(n) {
    if (!pop) return;
    var bs = pop.querySelectorAll('.uzs-item');
    active = Math.max(-1, Math.min(n, bs.length - 1));
    Array.prototype.forEach.call(bs, function (b, k) {
      b.classList.toggle('on', k === active);
      b.setAttribute('aria-selected', String(k === active));
      if (k === active) { try { b.scrollIntoView({ block: 'nearest' }); } catch (e) {} }
    });
  }
  function showAll() {
    closePop();
    var i = D.getElementById('protoSearchInput'); if (i) i.blur();
    var list = D.getElementById('protoResultList');
    if (list) { try { list.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) {} }
  }
  function suggest() {
    var inp = D.getElementById('protoSearchInput'), bx = box();
    if (!inp || !bx || !pop) return;
    var q = inp.value || '';
    syncClear();
    if (norm(q).length < MIN) { closePop(); return; }
    var res = find(q); lastQ = q;
    pop.replaceChildren(); active = -1; items = res.slice(0, MAX);
    if (!res.length) {
      pop.appendChild(el('div', 'uzs-none', 'Topilmadi. Boshqa nom yoki MKB kodini yozing.'));
    } else {
      items.forEach(function (r, k) {
        var b = el('button', 'uzs-item'); b.type = 'button'; b.setAttribute('role', 'option'); b.id = 'uzsOpt' + k;
        var tx = el('span', 'uzs-tx');
        var nm = el('span', 'uzs-name'); nm.appendChild(hl(r.name, q));
        tx.appendChild(nm);
        var meta = el('span', 'uzs-meta');
        if (r.icd) { var c = el('span', 'uzs-code'); c.appendChild(hl(r.icd, q)); meta.appendChild(c); }
        if (r.g) meta.appendChild(el('span', '', (r.icd ? ' · ' : '') + r.g));
        tx.appendChild(meta);
        b.appendChild(tx);
        if (r.em) b.appendChild(el('span', 'uzs-em', 'Shoshilinch'));
        b.addEventListener('mousedown', function (e) { e.preventDefault(); });
        b.addEventListener('click', function () { openProto(r.id); });
        pop.appendChild(b);
      });
      if (res.length > MAX) {
        var all = el('button', 'uzs-all', 'Barcha natijalar · ' + res.length + ' ta'); all.type = 'button';
        all.addEventListener('mousedown', function (e) { e.preventDefault(); });
        all.addEventListener('click', showAll);
        pop.appendChild(all);
      }
    }
    pop.hidden = false; setExp(true);
  }
  function syncClear() {
    var inp = D.getElementById('protoSearchInput'), bx = box();
    if (!inp || !bx) return;
    var c = bx.querySelector('.uzs-clear'); if (c) c.hidden = !inp.value;
  }

  function setupSearch() {
    var inp = D.getElementById('protoSearchInput'), bx = box();
    if (!inp || !bx) return;
    var wrap = D.getElementById('protoSearchWrap'), h2 = wrap && wrap.querySelector(':scope > .um-protocol-title');
    /* Qidiruv sarlavhadan keyin, AI dan oldin */
    if (h2 && h2.nextElementSibling !== bx) h2.after(bx);
    bx.classList.add('uzs-box');
    if (!bx.querySelector('.uzs-clear')) {
      var c = el('button', 'uzs-clear'); c.type = 'button'; c.hidden = true;
      c.setAttribute('aria-label', 'Qidiruvni tozalash');
      c.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>';
      c.addEventListener('mousedown', function (e) { e.preventDefault(); });
      c.addEventListener('click', function () {
        inp.value = '';
        try { inp.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {}
        closePop(); syncClear(); inp.focus();
      });
      bx.appendChild(c);
    }
    pop = bx.querySelector('.uzs-pop');
    if (!pop) {
      pop = el('div', 'uzs-pop'); pop.id = 'uzsPop'; pop.hidden = true; pop.setAttribute('role', 'listbox');
      pop.setAttribute('aria-label', 'Protokol takliflari');
      bx.appendChild(pop);
    }
    if (inp.getAttribute('placeholder') !== 'Kasallik nomi yoki MKB kodi') inp.setAttribute('placeholder', 'Kasallik nomi yoki MKB kodi');
    if (inp.__uzs) return;
    inp.__uzs = true;
    inp.setAttribute('role', 'combobox'); inp.setAttribute('aria-controls', 'uzsPop');
    inp.setAttribute('aria-autocomplete', 'list'); setExp(false);
    inp.addEventListener('input', suggest);
    inp.addEventListener('focus', function () { if (norm(inp.value).length >= MIN) suggest(); });
    inp.addEventListener('blur', function () { W.setTimeout(closePop, 120); });
    inp.addEventListener('keydown', function (e) {
      if (!pop || pop.hidden) { if (e.key === 'ArrowDown' && norm(inp.value).length >= MIN) { suggest(); e.preventDefault(); } return; }
      var n = pop.querySelectorAll('.uzs-item').length;
      if (e.key === 'ArrowDown') { e.preventDefault(); mark(active + 1 >= n ? 0 : active + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); mark(active <= 0 ? n - 1 : active - 1); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        if (active >= 0 && items[active]) openProto(items[active].id);
        else if (items.length === 1) openProto(items[0].id);
        else showAll();
      } else if (e.key === 'Escape') { closePop(); }
    });
  }

  /* ── Protokol oynasi: sarlavha ostidan boshlanadi ── */
  function measure() {
    var m = D.getElementById('protoModal'); if (!m) return;
    var top = 0, h = D.getElementById('uzmedWorkspaceHeader');
    if (h) {
      var r = h.getBoundingClientRect();
      if (r.height > 0 && r.bottom > 0 && r.bottom < 200 && r.width > W.innerWidth * 0.5) top = Math.round(r.bottom);
    }
    var left = 0, sb = D.getElementById('uzmedSidebar');
    if (sb && W.innerWidth >= 900) {
      var sr = sb.getBoundingClientRect(), cs = W.getComputedStyle(sb);
      if (sr.width > 0 && sr.width < 420 && sr.left >= -1 && sr.right > 0 && cs.visibility !== 'hidden' && cs.display !== 'none') left = Math.round(sr.right);
    }
    m.style.setProperty('--uzp-left', left + 'px');
    var vh = (W.visualViewport && W.visualViewport.height) || W.innerHeight;
    if (top) m.style.setProperty('--uzp-top', top + 'px');
    if (vh) m.style.setProperty('--uzp-vh', Math.round(vh) + 'px');
  }
  function watchModal() {
    var m = D.getElementById('protoModal');
    if (!m || m.__uzsObs || typeof MutationObserver !== 'function') return;
    m.__uzsObs = true;
    new MutationObserver(function () { if (m.classList.contains('open') || m.style.display === 'flex') measure(); })
      .observe(m, { attributes: true, attributeFilter: ['class', 'style'] });
    measure();
  }

  var CSS = [
    /* Oxirgi ko'rilganlar — protokollarda kerak emas */
    '#assosi-screen #umRecentSection{display:none!important}',
    /* Glass qidiruv */
    '#protoSearchWrap .proto-search-box.uzs-box{position:sticky;top:10px;z-index:40;display:flex;align-items:center;gap:10px;height:52px;margin:0 0 14px;padding:0 6px 0 16px;',
    ' border-radius:18px;border:1px solid rgba(255,255,255,.75);background:rgba(255,255,255,.58);',
    ' -webkit-backdrop-filter:blur(24px) saturate(180%);backdrop-filter:blur(24px) saturate(180%);',
    ' box-shadow:0 10px 30px rgba(15,23,42,.08),0 1px 2px rgba(15,23,42,.06),inset 0 1px 0 rgba(255,255,255,.9);color:var(--um-muted,#6c6c70);box-sizing:border-box;transition:box-shadow .2s ease,border-color .2s ease}',
    '#protoSearchWrap .proto-search-box.uzs-box:focus-within{border-color:rgba(0,113,227,.45);box-shadow:0 10px 30px rgba(15,23,42,.10),0 0 0 4px rgba(0,113,227,.12),inset 0 1px 0 rgba(255,255,255,.9)}',
    '#protoSearchWrap .proto-search-box.uzs-box > svg{flex:none;width:18px;height:18px;color:var(--um-muted,#8e8e93)}',
    '#protoSearchWrap .proto-search-box.uzs-box #protoSearchInput{flex:1;min-width:0;height:100%;margin:0;padding:0;border:0!important;outline:0!important;box-shadow:none!important;background:transparent!important;',
    ' color:var(--um-ink,#111);font:inherit;font-size:16px;font-weight:500;-webkit-appearance:none;appearance:none}',
    '#protoSearchWrap .proto-search-box.uzs-box #protoSearchInput::placeholder{color:var(--um-muted,#8e8e93);opacity:1;font-weight:400}',
    '#protoSearchInput::-webkit-search-cancel-button,#protoSearchInput::-webkit-search-decoration{-webkit-appearance:none;appearance:none;display:none}',
    '.uzs-clear{display:grid;place-items:center;flex:none;width:40px;height:40px;border:0;border-radius:50%;background:transparent;color:var(--um-muted,#8e8e93);cursor:pointer}',
    '.uzs-clear[hidden]{display:none}.uzs-clear svg{width:16px;height:16px;padding:3px;border-radius:50%;background:rgba(120,120,128,.2)}',
    /* Takliflar */
    '.uzs-pop{position:absolute;left:0;right:0;top:calc(100% + 8px);max-height:min(60vh,430px);overflow-y:auto;overscroll-behavior:contain;padding:6px;border-radius:18px;',
    ' border:1px solid rgba(255,255,255,.75);background:rgba(255,255,255,.82);-webkit-backdrop-filter:blur(28px) saturate(180%);backdrop-filter:blur(28px) saturate(180%);',
    ' box-shadow:0 18px 50px rgba(15,23,42,.16),0 2px 6px rgba(15,23,42,.06);animation:uzsIn .16s ease-out}',
    '.uzs-pop[hidden]{display:none}',
    '@keyframes uzsIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}',
    '.uzs-item{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;padding:9px 12px;border:0;border-radius:12px;background:transparent;color:var(--um-ink,#111);font:inherit;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '.uzs-item:hover,.uzs-item.on,.uzs-item:active{background:rgba(0,113,227,.09)}',
    '.uzs-tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}',
    '.uzs-name{font-size:15px;line-height:1.3;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.uzs-meta{font-size:12.5px;line-height:1.3;color:var(--um-muted,#6c6c70);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.uzs-code{font-variant-numeric:tabular-nums;font-weight:600}',
    '.uzs-item mark{background:transparent;color:var(--um-accent,#0071e3);font-weight:700}',
    '.uzs-em{flex:none;padding:3px 8px;border-radius:999px;background:rgba(229,57,53,.12);color:#d93025;font-size:11px;font-weight:700}',
    '.uzs-all{display:block;width:100%;min-height:44px;margin-top:2px;border:0;border-top:1px solid rgba(120,120,128,.16);border-radius:0 0 12px 12px;background:transparent;color:var(--um-accent,#0071e3);font:inherit;font-size:14px;font-weight:650;cursor:pointer}',
    '.uzs-none{padding:16px 12px;font-size:14px;color:var(--um-muted,#6c6c70);text-align:center}',
    'body.dark-mode #protoSearchWrap .proto-search-box.uzs-box{border-color:rgba(255,255,255,.12);background:rgba(44,44,46,.55);box-shadow:0 10px 30px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.06)}',
    'body.dark-mode #protoSearchWrap .proto-search-box.uzs-box:focus-within{border-color:rgba(10,132,255,.6);box-shadow:0 10px 30px rgba(0,0,0,.35),0 0 0 4px rgba(10,132,255,.18)}',
    'body.dark-mode .uzs-pop{border-color:rgba(255,255,255,.12);background:rgba(36,36,38,.86);box-shadow:0 18px 50px rgba(0,0,0,.5)}',
    'body.dark-mode .uzs-item:hover,body.dark-mode .uzs-item.on,body.dark-mode .uzs-item:active{background:rgba(10,132,255,.18)}',
    'body.dark-mode .uzs-item mark{color:#4ea1ff}',
    '@supports not ((-webkit-backdrop-filter:blur(1px)) or (backdrop-filter:blur(1px))){#protoSearchWrap .proto-search-box.uzs-box{background:var(--um-surface,#fff)}.uzs-pop{background:var(--um-surface,#fff)}}',
    /* Protokol oynasi — sarlavha ostidan, pastki varaq */
    '#protoModal{--uzp-top:calc(env(safe-area-inset-top,0px) + 60px);--uzp-vh:100vh;--uzp-left:0px}',
    '@supports (height:100dvh){#protoModal{--uzp-vh:100dvh}}',
    /* Eski qatlamlar body#uzmedMobile #protoModal bilan yozgan — 3 ta id bilan ustun turadi */
    '@media (max-width:899px){',
    ' #protoModal#protoModal#protoModal{top:0!important;bottom:0!important;left:0!important;right:0!important;height:var(--uzp-vh)!important;padding:0!important;align-items:flex-end!important;justify-content:center!important;box-sizing:border-box!important}',
    ' #protoModal#protoModal #protoSheet{width:100%!important;max-width:720px!important;margin:0 auto!important;height:calc(var(--uzp-vh) - var(--uzp-top) - 6px)!important;max-height:calc(var(--uzp-vh) - var(--uzp-top) - 6px)!important;border-radius:22px 22px 0 0!important;box-sizing:border-box!important}',
    '}',
    '@media (min-width:900px){',
    ' #protoModal#protoModal#protoModal{padding:calc(var(--uzp-top) + 12px) 24px 16px calc(var(--uzp-left,0px) + 24px)!important;align-items:flex-start!important;justify-content:center!important}',
    ' #protoModal#protoModal #protoSheet{width:100%!important;max-width:820px!important;margin:0 auto!important;max-height:calc(var(--uzp-vh) - var(--uzp-top) - 28px)!important;border-radius:20px!important}',
    '}',
    /* Bo'limlar — segment */
    '#protoTabs#protoTabs#protoTabs{display:flex!important;gap:4px!important;margin:4px 16px 10px!important;padding:4px!important;border:0!important;border-radius:14px!important;background:var(--um-soft,#f2f2f7)!important;box-shadow:none!important;overflow-x:auto;scrollbar-width:none}',
    '#protoTabs::-webkit-scrollbar{display:none}',
    '#protoTabs#protoTabs#protoTabs .proto-tab{flex:1 0 auto!important;min-height:36px!important;margin:0!important;padding:0 12px!important;border:0!important;border-radius:10px!important;background:transparent!important;',
    ' color:var(--um-muted,#6c6c70)!important;font:inherit;font-size:13.5px!important;font-weight:650!important;box-shadow:none!important;outline:0;cursor:pointer;white-space:nowrap}',
    '#protoTabs#protoTabs#protoTabs .proto-tab.active{background:var(--um-surface,#fff)!important;color:var(--um-ink,#111)!important;box-shadow:0 1px 3px rgba(0,0,0,.12),0 1px 1px rgba(0,0,0,.04)!important}',
    '#protoTabs#protoTabs#protoTabs .proto-tab:focus-visible{outline:2px solid var(--um-accent,#0071e3)!important;outline-offset:1px}',
    'body.dark-mode #protoTabs#protoTabs#protoTabs{background:rgba(118,118,128,.24)!important}',
    'body.dark-mode #protoTabs#protoTabs#protoTabs .proto-tab.active{background:#636366!important;color:#fff!important}',
    '#protoModal#protoModal .proto-close:focus:not(:focus-visible){outline:0!important;box-shadow:none!important}',
    '@media (prefers-reduced-motion:reduce){.uzs-pop{animation:none}}'
  ].join('\n');
  function css() {
    if (D.getElementById('uzs-css') || !D.head) return;
    var s = D.createElement('style'); s.id = 'uzs-css'; s.textContent = CSS; D.head.appendChild(s);
  }

  W.addEventListener('resize', measure);
  if (W.visualViewport) W.visualViewport.addEventListener('resize', measure);
  D.addEventListener('click', function (e) {
    if (!pop || pop.hidden) return;
    var bx = box(); if (bx && bx.contains(e.target)) return;
    closePop();
  }, true);

  W.UZMEDProtoSearch = { find: find, version: '2.0' };

  /* Bundler DOM ni almashtirsa ham qayta ulanadi */
  var n = 0;
  (function loop() {
    try { css(); setupSearch(); watchModal(); } catch (e) { try { console.warn('[UZMED Protokol UI v2]', e); } catch (_) {} }
    W.setTimeout(loop, ++n < 40 ? 500 : 3000);
  })();
})(window, document);
