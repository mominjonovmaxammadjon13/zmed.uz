/* ============================================================================
   UZMED · Shablonlar katalogi v1  (uzmed-templates-catalog-v1)
   ----------------------------------------------------------------------------
   XATO: bosh sahifadagi "Shablonlar" tugmasi "Shifokor qabuli" bilan aynan
   bir xil sahifani ochardi (go('templates') → qabul()). Shifokor shablonlarni
   ko'ra olmasdi.
   YECHIM: "Shablonlar" endi o'z oynasini ochadi — 69 ta allergologik qabul
   andozasi (mavjud /assets/uzmed-qabul-pilot/allergy-templates-data.js dan,
   o'zgartirilmagan): qidiruv, bo'limlar, to'liq ko'rinish, nusxa olish va
   "Qabulda ishlatish" (Shifokor qabulini ochadi).
   Additive; o'chirish uchun index.html dagi bitta qatorni olib tashlang.
   ========================================================================== */
(function (W, D) {
  'use strict';
  if (W.__UZMED_TEMPLATES_CATALOG_V1__) return;
  W.__UZMED_TEMPLATES_CATALOG_V1__ = true;

  var DATA_URL = '/assets/uzmed-qabul-pilot/allergy-templates-data.js';
  var FIELDS = [
    ['field-complaints', 'Shikoyatlar'], ['field-history', 'Kasallik anamnezi'], ['life', 'Hayot anamnezi'],
    ['epidemiology', 'Epidemiologik anamnez'], ['field-medications', 'Qabul qilayotgan dorilari'],
    ['field-allergies', 'Allergologik anamnez'], ['field-exam', 'Obyektiv ko‘rik'], ['field-tests', 'Tekshiruvlar'],
    ['field-diagnosis', 'Asosiy tashxis'], ['field-icd', 'MKB-10 kodi'], ['complication', 'Asoratlar'],
    ['comorbid', 'Hamroh kasalliklar'], ['qc-differential', 'Differensial tashxis'],
    ['qc-diagnostic_plan', 'Aniqlashtirish rejasi'], ['field-treatment', 'Davolash'],
    ['field-advice', 'Tavsiyalar'], ['field-followup', 'Qayta ko‘rik']
  ];
  var P = {
    close: '<path d="M6 6l12 12M18 6 6 18"/>', back: '<path d="m15 6-6 6 6 6"/>', arrow: '<path d="m9 6 6 6-6 6"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    folder: '<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-9.5Z"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    steth: '<path d="M6 3v6a4 4 0 0 0 8 0V3M10 13v3a4 4 0 0 0 8 0v-2"/><circle cx="18" cy="12" r="2"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>'
  };
  function ic(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[n] + '</svg>'; }
  function el(tag, cls, txt) { var e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  var loading = null;
  function loadData() {
    if (W.UzmedAllergyTemplates && Array.isArray(W.UzmedAllergyTemplates.templates)) return Promise.resolve(W.UzmedAllergyTemplates);
    if (loading) return loading;
    loading = new Promise(function (resolve, reject) {
      var s = D.createElement('script'); s.src = DATA_URL + '?v=1'; s.async = true;
      s.onload = function () { W.UzmedAllergyTemplates ? resolve(W.UzmedAllergyTemplates) : reject(Error('empty')); };
      s.onerror = function () { loading = null; s.remove(); reject(Error('load')); };
      D.head.appendChild(s);
    });
    return loading;
  }

  var root = null, state = { q: '', cat: '', open: null };
  function close() {
    if (!root) return;
    root.classList.remove('on');
    D.documentElement.classList.remove('uzt-lock');
    var r = root; W.setTimeout(function () { if (r && !r.classList.contains('on')) r.hidden = true; }, 220);
  }
  function openCatalog() {
    css();
    if (!root) build();
    root.hidden = false;
    D.documentElement.classList.add('uzt-lock');
    W.requestAnimationFrame(function () { root.classList.add('on'); });
    state.open = null;
    paint();
    loadData().then(paint, function () { paint('Shablonlarni yuklab bo‘lmadi. Internetni tekshirib, qayta oching.'); });
  }
  W.UZMEDTemplatesCatalog = { open: openCatalog, close: close };

  function build() {
    root = el('div', 'uzt-root'); root.id = 'uzmedTemplatesCatalog';
    root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Shablonlar');
    root.hidden = true;
    root.innerHTML = '<div class="uzt-sheet"><header class="uzt-top"><button type="button" class="uzt-icon-btn" data-a="back" aria-label="Orqaga" hidden>' + ic('back') + '</button><div class="uzt-title"><b>Shablonlar</b><small></small></div><button type="button" class="uzt-icon-btn" data-a="close" aria-label="Yopish">' + ic('close') + '</button></header><div class="uzt-body"></div></div>';
    root.addEventListener('click', function (e) {
      if (e.target === root) return close();
      var a = e.target.closest('[data-a]'); if (!a) return;
      var k = a.getAttribute('data-a');
      if (k === 'close') close();
      else if (k === 'back') { state.open = null; paint(); }
    });
    D.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && root && root.classList.contains('on')) { if (state.open) { state.open = null; paint(); } else close(); }
    });
    D.body.appendChild(root);
  }

  function paint(err) {
    if (!root) return;
    var body = root.querySelector('.uzt-body'), sub = root.querySelector('.uzt-title small'),
      back = root.querySelector('[data-a="back"]');
    var data = W.UzmedAllergyTemplates, list = data && Array.isArray(data.templates) ? data.templates : null;
    body.replaceChildren();
    if (typeof err === 'string') { body.appendChild(el('div', 'uzt-empty', err)); return; }
    if (!list) { sub.textContent = ''; body.appendChild(el('div', 'uzt-empty', 'Yuklanmoqda…')); return; }
    if (state.open) { back.hidden = false; detail(body, state.open); sub.textContent = state.open.category || ''; body.scrollTop = 0; return; }
    back.hidden = true;
    sub.textContent = list.length + ' ta qabul andozasi · ' + (data.specialty || '');
    var intro = el('p', 'uzt-intro', 'Tayyor qabul matnlari: shikoyat, anamnez, ko‘rik, tashxis va davolash. Bemorga moslab tahrirlash shart.');
    body.appendChild(intro);
    var sb = el('label', 'uzt-search'); sb.innerHTML = ic('search');
    var inp = el('input'); inp.type = 'search'; inp.placeholder = 'Shablon yoki tashxis qidirish…'; inp.value = state.q;
    inp.setAttribute('aria-label', 'Shablon qidirish');
    sb.appendChild(inp); body.appendChild(sb);
    var cats = []; list.forEach(function (t) { if (cats.indexOf(t.category) < 0) cats.push(t.category); });
    var chips = el('div', 'uzt-chips');
    [''].concat(cats).forEach(function (c) {
      var n = c ? list.filter(function (t) { return t.category === c; }).length : list.length;
      var b = el('button', 'uzt-chip' + (state.cat === c ? ' on' : ''), (c || 'Barchasi') + ' · ' + n); b.type = 'button';
      b.setAttribute('aria-pressed', String(state.cat === c));
      b.addEventListener('click', function () { state.cat = c; paint(); });
      chips.appendChild(b);
    });
    body.appendChild(chips);
    var onChip = chips.querySelector('.uzt-chip.on'); if (onChip && state.cat) { try { onChip.scrollIntoView({ block: 'nearest', inline: 'center' }); } catch (e) {} }
    var box = el('div', 'uzt-list'); body.appendChild(box);
    function fill() {
      var q = state.q.trim().toLocaleLowerCase();
      var shown = list.filter(function (t) {
        if (state.cat && t.category !== state.cat) return false;
        if (!q) return true;
        return (t.title + ' ' + t.category + ' ' + (t.values && t.values['field-icd'] || '') + ' ' + (t.values && t.values['field-diagnosis'] || '')).toLocaleLowerCase().indexOf(q) >= 0;
      });
      box.replaceChildren();
      if (!shown.length) { box.appendChild(el('div', 'uzt-empty', 'Mos shablon topilmadi.')); return; }
      shown.forEach(function (t) {
        var b = el('button', 'uzt-row'); b.type = 'button';
        b.innerHTML = '<span class="uzt-badge">' + ic('folder') + '</span>';
        var tx = el('span', 'uzt-row-tx');
        tx.appendChild(el('span', 'uzt-row-name', t.title));
        var icd = t.values && t.values['field-icd'] ? 'MKB-10: ' + String(t.values['field-icd']).split(/[;,\n]/)[0].trim() + ' · ' : '';
        tx.appendChild(el('span', 'uzt-row-meta', icd + t.category));
        b.appendChild(tx);
        b.insertAdjacentHTML('beforeend', '<span class="uzt-arr">' + ic('arrow') + '</span>');
        b.addEventListener('click', function () { state.open = t; paint(); });
        box.appendChild(b);
      });
    }
    inp.addEventListener('input', function () { state.q = inp.value; fill(); });
    fill();
  }

  function asText(t) {
    var out = [t.title, ''];
    FIELDS.forEach(function (f) { var v = t.values && t.values[f[0]]; if (v) out.push(f[1] + ':', String(v), ''); });
    return out.join('\n').trim();
  }
  function copy(text, btn) {
    function done(ok) { var o = btn.textContent; btn.querySelector('span').textContent = ok ? 'Nusxa olindi' : 'Nusxa olinmadi'; W.setTimeout(function () { btn.querySelector('span').textContent = 'Nusxa olish'; }, 1600); }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); }); return; }
    } catch (e) {}
    try { var ta = el('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; D.body.appendChild(ta); ta.select(); var ok = D.execCommand('copy'); ta.remove(); done(ok); } catch (e) { done(false); }
  }
  function detail(body, t) {
    var head = el('div', 'uzt-dhead');
    head.appendChild(el('h3', '', t.title));
    if (t.note) head.appendChild(el('p', '', t.note));
    body.appendChild(head);
    var acts = el('div', 'uzt-acts');
    var c = el('button', 'uzt-act'); c.type = 'button'; c.innerHTML = ic('copy') + '<span>Nusxa olish</span>';
    c.addEventListener('click', function () { copy(asText(t), c); });
    var q = el('button', 'uzt-act uzt-act-pri'); q.type = 'button'; q.innerHTML = ic('steth') + '<span>Qabulda ishlatish</span>';
    q.addEventListener('click', function () {
      close();
      try {
        if (W.UZMEDQabulStart && typeof W.UZMEDQabulStart.open === 'function') W.UZMEDQabulStart.open('');
        else W.dispatchEvent(new Event('uzmed:qabul-open'));
      } catch (e) {}
    });
    acts.appendChild(c); acts.appendChild(q);
    body.appendChild(acts);
    body.appendChild(el('p', 'uzt-hint', 'Qabulda: bemorni tanlang yoki yangi qabul oching, so‘ng yuqoridagi «Shablonlar» tugmasidan shu shablonni tanlang.'));
    FIELDS.forEach(function (f) {
      var v = t.values && t.values[f[0]]; if (!v) return;
      var s = el('section', 'uzt-sec');
      s.appendChild(el('h4', '', f[1]));
      String(v).split(/\n+/).forEach(function (line) { if (line.trim()) s.appendChild(el('p', '', line.trim())); });
      body.appendChild(s);
    });
    if (Array.isArray(t.sources) && t.sources.length) {
      var s2 = el('section', 'uzt-sec');
      s2.appendChild(el('h4', '', 'Manbalar'));
      t.sources.forEach(function (x) {
        if (!x) return;
        if (x.url && /^https:\/\//.test(x.url)) { var a = el('a', '', x.title || x.url); a.href = x.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; var p = el('p'); p.appendChild(a); s2.appendChild(p); }
        else s2.appendChild(el('p', '', x.title || String(x)));
      });
      body.appendChild(s2);
    }
  }

  function css() {
    if (D.getElementById('uzt-css')) return;
    var st = D.createElement('style'); st.id = 'uzt-css';
    st.textContent = [
      'html.uzt-lock,html.uzt-lock body{overflow:hidden!important}',
      '.uzt-root{position:fixed;inset:0;z-index:2147482000;background:rgba(0,0,0,.38);opacity:0;transition:opacity .2s ease;display:flex;align-items:flex-end;justify-content:center}',
      '.uzt-root[hidden]{display:none!important}.uzt-root.on{opacity:1}',
      '.uzt-sheet{display:flex;flex-direction:column;width:100%;max-width:760px;height:calc(100% - 24px);max-height:100%;border-radius:20px 20px 0 0;overflow:hidden;',
      ' background:var(--um-bg,#f2f2f7);color:var(--um-ink,#111);transform:translateY(24px);transition:transform .22s cubic-bezier(.2,.8,.2,1);font-family:inherit}',
      '.uzt-root.on .uzt-sheet{transform:none}',
      '@media (min-width:900px){.uzt-root{align-items:center}.uzt-sheet{height:min(860px,92vh);border-radius:20px}}',
      '.uzt-top{display:flex;align-items:center;gap:8px;padding:10px 10px 10px 14px;border-bottom:1px solid var(--um-line,#e5e5ea);background:var(--um-surface,#fff)}',
      '.uzt-title{flex:1;min-width:0;display:flex;flex-direction:column}.uzt-title b{font-size:17px}.uzt-title small{font-size:12.5px;color:var(--um-muted,#6c6c70)}',
      '.uzt-icon-btn{display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:12px;background:var(--um-soft,#f2f2f7);color:var(--um-ink,#111);cursor:pointer}',
      '.uzt-icon-btn[hidden]{display:none}.uzt-icon-btn svg,.uzt-act svg{width:20px;height:20px}',
      '.uzt-body{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:14px 14px 40px}',
      '.uzt-intro{margin:0 2px 12px;font-size:13.5px;line-height:1.5;color:var(--um-muted,#6c6c70)}',
      '.uzt-search{display:flex;align-items:center;gap:10px;min-height:48px;padding:0 14px;border-radius:14px;border:1px solid var(--um-line,#e5e5ea);background:var(--um-surface,#fff);color:var(--um-muted,#6c6c70)}',
      '.uzt-search svg{width:20px;height:20px;flex:none}.uzt-search input{flex:1;min-width:0;border:0;outline:0;background:transparent;color:var(--um-ink,#111);font:inherit;font-size:16px}',
      '.uzt-chips{display:flex;gap:8px;overflow-x:auto;padding:12px 0;scrollbar-width:none}.uzt-chips::-webkit-scrollbar{display:none}',
      '.uzt-chip{flex:none;min-height:38px;padding:0 13px;border-radius:999px;border:1px solid var(--um-line,#e5e5ea);background:var(--um-surface,#fff);color:var(--um-ink,#111);font:inherit;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap}',
      '.uzt-chip.on{background:var(--um-accent,#0071e3);border-color:var(--um-accent,#0071e3);color:#fff}',
      '.uzt-list{border-radius:16px;overflow:hidden;border:1px solid var(--um-line,#e5e5ea);background:var(--um-surface,#fff)}',
      '.uzt-row{display:flex;align-items:center;gap:12px;width:100%;min-height:60px;padding:10px 14px;border:0;border-top:1px solid var(--um-line,#e5e5ea);background:transparent;color:var(--um-ink,#111);text-align:left;font:inherit;cursor:pointer}',
      '.uzt-list > .uzt-row:first-child{border-top:0}.uzt-row:active{background:var(--um-soft,#f2f2f7)}',
      '.uzt-badge{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;flex:none;background:var(--um-tint,#e5f0fd);color:var(--um-accent,#0071e3)}.uzt-badge svg{width:19px;height:19px}',
      '.uzt-row-tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.uzt-row-name{font-size:15px;font-weight:600;line-height:1.35}.uzt-row-meta{font-size:12.5px;color:var(--um-muted,#6c6c70)}',
      '.uzt-arr svg{width:18px;height:18px;color:var(--um-muted,#6c6c70)}',
      '.uzt-empty{padding:22px;border-radius:14px;background:var(--um-surface,#fff);color:var(--um-muted,#6c6c70);text-align:center;font-size:14px}',
      '.uzt-dhead h3{margin:2px 2px 6px;font-size:21px;line-height:1.25;letter-spacing:-.3px}.uzt-dhead p{margin:0 2px 12px;font-size:14px;line-height:1.5;color:var(--um-muted,#6c6c70)}',
      '.uzt-acts{display:flex;gap:10px;margin:0 0 8px}',
      '.uzt-act{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;border-radius:13px;border:1px solid var(--um-line,#e5e5ea);background:var(--um-surface,#fff);color:var(--um-ink,#111);font:inherit;font-size:14px;font-weight:650;cursor:pointer}',
      '.uzt-act-pri{background:var(--um-accent,#0071e3);border-color:var(--um-accent,#0071e3);color:#fff}',
      '.uzt-hint{margin:0 2px 14px;font-size:12.5px;line-height:1.5;color:var(--um-muted,#6c6c70)}',
      '.uzt-sec{margin:0 0 10px;padding:13px 15px;border-radius:16px;border:1px solid var(--um-line,#e5e5ea);background:var(--um-surface,#fff)}',
      '.uzt-sec h4{margin:0 0 6px;font-size:12px;font-weight:750;letter-spacing:.04em;text-transform:uppercase;color:var(--um-muted,#6c6c70)}',
      '.uzt-sec p{margin:4px 0;font-size:14.5px;line-height:1.55}.uzt-sec a{color:var(--um-accent,#0071e3)}',
      '.uzt-icon-btn:focus-visible,.uzt-row:focus-visible,.uzt-chip:focus-visible,.uzt-act:focus-visible{outline:2px solid var(--um-accent,#0071e3);outline-offset:2px}',
      '@media (prefers-reduced-motion:reduce){.uzt-root,.uzt-sheet{transition:none}}'
    ].join('\n');
    D.head.appendChild(st);
  }

  /* Bosh sahifa "Shablonlar" va boshqa joylardagi shablonlar tugmalari:
     window capture-fazada ushlanadi (eski "qabul" yo'naltirishidan oldin) */
  function authed() { try { var a = W.UZMEDAuth && W.UZMEDAuth.getState && W.UZMEDAuth.getState(); return !!(a && a.loggedIn); } catch (e) { return false; } }
  W.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('#uzmedNeonHome [data-unh-action="templates"], [data-uzmed-open="templates"]') : null;
    if (!t) return;
    if (!authed()) return;            /* kirmagan bo'lsa asl oqim (login oynasi) ishlaydi */
    e.stopImmediatePropagation(); e.preventDefault();
    openCatalog();
  }, true);
})(window, document);
