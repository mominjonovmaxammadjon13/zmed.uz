/* ============================================================================
   UZMED · Bo'limlar bir xil ochiladi v1
   Muammo: bo'limlar har xil ochilardi (yon panel, butun ekran, modal, kichik oyna)
   va ochiq oyna yon menyuni to'sib qo'yardi.
   Yechim: hammasi bitta joyda (yon menyu yonida, telefonda to'liq ekran), bitta
   sarlavha va bitta «Orqaga». Yopish har bo'limning O'Z tugmasi orqali bajariladi.
   Ma'lumot, API, kalit va bo'lim funksiyalariga tegilmaydi.
   O'chirish: index.html dagi bitta <script> qatorini olib tashlang.
   ========================================================================== */
(function (W, D) {
  'use strict';
  if (W.__UZMED_SECTIONS_UNIFY_V1__) return;
  W.__UZMED_SECTIONS_UNIFY_V1__ = true;

  var STYLE = 'uzmed-sections-unify-css', BAR = 'uzmedSectionBar';
  var $ = function (q) { return D.querySelector(q); };
  var click = function (q) { var b = $(q); if (b) b.click(); };

  var SECTIONS = [
    { q: '#uzdp-panel.on', title: 'Dorilarning o‘zaro ta’siri', close: function () { click('#uzdp-panel .uzdp-x'); } },
    { q: '.uzmed-sheet.open', title: 'Tibbiy huquq', close: closeSheet, own: true },
    { q: '#uzmedSourcesView:not([hidden])', title: 'Bo‘lim manbalari', own: true, close: function () { click('#uzmedSourcesView .usv-back'); } },
    { q: '.ucs-ov.open', title: 'Klinik shkalalar', close: function () { click('.ucs-ov.open .ucs-x'); } },
    { q: '.ugr-ov.open', title: 'Pediatriya · o‘sish', close: function () { click('.ugr-ov.open .ugr-x'); } },
    { q: '#uzPriceDialog[open]', title: 'Dorixona va narxlar', close: function () { click('#uzPriceClose'); } },
    { q: '#uzdx2Wrap.on', title: 'Differensial tashxis', close: function () { click('#uzdx2Wrap .uzdx2-x'); } },
    { q: '#uzmedV5Modal', title: 'AI modelni tanlash', close: function () { click('#uzmedV5Close'); } }
  ];

  /* history.back() keyingi bo'lim ochilishiga xalaqit bermasligi uchun belgi olinadi. */
  function closeSheet() {
    if (!W.UZMEDSheet) return;
    try {
      var s = W.history.state;
      if (s && s.uzmedSheet) { var c = Object.assign({}, s); delete c.uzmedSheet; W.history.replaceState(c, ''); }
    } catch (e) {}
    W.UZMEDSheet.close();
  }

  function visible(e) {
    if (!e) return false;
    var s = W.getComputedStyle(e);
    return s.display !== 'none' && s.visibility !== 'hidden';
  }
  function openList() {
    return SECTIONS.filter(function (s) { return visible($(s.q)); });
  }

  var P = 'html body:not(#_a):not(#_b):not(#_c) ';
  var AREA = 'position:fixed!important;left:var(--uzs-left,0px)!important;top:var(--uzs-top,56px)!important;right:0!important;bottom:0!important;' +
    'width:auto!important;height:auto!important;max-width:none!important;max-height:none!important;margin:0!important;' +
    'transform:none!important;border-radius:0!important;box-shadow:none!important;border:0!important;' +
    '-webkit-backdrop-filter:none!important;backdrop-filter:none!important;animation:none!important;transition:none!important;';
  var FILL = 'position:fixed!important;left:var(--uzs-left,0px)!important;top:var(--uzs-top,56px)!important;right:0!important;bottom:0!important;' +
    'width:auto!important;height:auto!important;max-width:none!important;max-height:none!important;margin:0!important;' +
    'transform:none!important;border-radius:0!important;box-shadow:none!important;border:0!important;animation:none!important;transition:none!important;';

  var CSS = [
    ':root{--uzs-bg:#f2f6f8;--uzs-card:#ffffff;--uzs-ink:#10222c;--uzs-line:#dbe5e9;--uzs-acc:#0f766e;--uzs-top:calc(56px + env(safe-area-inset-top,0px))}',
    'html[data-uzmed-ux-theme="dark"]{--uzs-bg:#07141c;--uzs-card:#0d212c;--uzs-ink:#eaf4f6;--uzs-line:#1f3a47;--uzs-acc:#5eead4}',
    /* Bitta ish maydoni */
    P + ':is(#uzdp-panel.on,#uzmedSourcesView,#uzdx2Wrap.on,.ucs-ov.open,.ugr-ov.open,#uzmedV5Modal,.uzmed-sheet.open){' + AREA + 'background:var(--uzs-bg)!important}',
    P + ':is(.ucs-modal.open,.ugr-modal.open){' + FILL + '}',
    P + '#uzPriceDialog[open]{' + FILL + 'background:var(--uzs-bg)!important;overflow:auto!important;z-index:2147482940!important}',
    P + '#uzPriceDialog[open]::backdrop{background:transparent!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}',
    P + '#uzPriceDialog[open]>*{max-width:720px!important;margin-inline:auto!important}',
    P + '#uzdx2Wrap.on{display:flex!important;flex-direction:column!important}',
    P + '#uzmedV5Modal{overflow:auto!important;padding:16px!important}',
    P + '#uzmedV5Panel{margin:0 auto!important;max-width:720px!important;width:100%!important}',
    /* Eski, har xil yopish tugmalari ko'rinmaydi. display:none EMAS: ilova navigatsiyasi
       bo'limni yopishda faqat «ko'rinadigan» tugmani bosadi. */
    P + ':is(#uzdp-panel .uzdp-x,.ucs-ov .ucs-x,.ugr-ov .ugr-x,#uzPriceClose,#uzdx2Wrap .uzdx2-x,#uzmedV5Close){opacity:0!important;pointer-events:none!important}',
    P + '#uzmedSourcesView .usv-top{display:none!important}',
    /* Bitta sarlavha */
    P + '#' + BAR + '{position:fixed;left:var(--uzs-left,0px);right:0;top:0;height:var(--uzs-top,56px);box-sizing:border-box;' +
      'display:flex;align-items:center;gap:12px;padding:env(safe-area-inset-top,0px) 14px 0;background:var(--uzs-card)!important;color:var(--uzs-ink)!important;opacity:1!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;' +
      'border-bottom:1px solid var(--uzs-line);font:700 16px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif}',
    P + '#' + BAR + '[hidden]{display:none}',
    P + '#' + BAR + ' button{flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;height:38px;padding:0 11px;margin:0;cursor:pointer;' +
      'border:1px solid var(--uzs-line);border-radius:12px;background:var(--uzs-card);color:var(--uzs-acc);font:700 14px/1 inherit;-webkit-tap-highlight-color:transparent}',
    P + '#' + BAR + ' button:focus:not(:focus-visible){outline:0}',
    P + '#' + BAR + ' span{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}'
  ].join('');

  /* Narx oynasi showModal() bilan ochilsa butun sahifa (yon menyu ham)
     bloklanadi. Faqat shu ikki oyna oddiy show() bilan ochiladi. */
  var DP = W.HTMLDialogElement && W.HTMLDialogElement.prototype;
  if (DP && DP.showModal) {
    var showModal = DP.showModal;
    DP.showModal = function () {
      if (this.id === 'uzPriceDialog') return this.show();
      return showModal.apply(this, arguments);
    };
  }

  var bar, label, current = null;
  function build() {
    if (!bar) {
      bar = D.createElement('div'); bar.id = BAR; bar.hidden = true; bar.setAttribute('role', 'banner'); bar.setAttribute('data-uzm-lg-skip', '');
      var b = D.createElement('button'); b.type = 'button';
      b.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
      b.setAttribute('aria-label', 'Menyu');
      /* «Orqaga» o'rniga menyu tugmasi: yon menyu ochiladi, bo'lim u yerdan tanlanadi. */
      b.addEventListener('click', function () { if (W.UZMEDNavigation && W.UZMEDNavigation.open) W.UZMEDNavigation.open(); schedule(); });
      label = D.createElement('span');
      bar.appendChild(b); bar.appendChild(label);
    }
    if (bar.parentNode !== D.body) D.body.appendChild(bar);
    var st = D.getElementById(STYLE);
    if (!st) { st = D.createElement('style'); st.id = STYLE; st.textContent = CSS; }
    if (!st.parentNode) D.head.appendChild(st);
  }

  /* Yon menyu ish maydonini qancha egallaydi (telefonda 0). */
  function leftEdge() {
    var side = D.getElementById('uzmedSidebar'), shell = $('.phone-shell');
    if (W.innerWidth < 900 || !side || !shell || !visible(side)) return 0;
    var s = side.getBoundingClientRect(), r = shell.getBoundingClientRect();
    return s.right > 40 && s.left > -2 && r.left >= s.right - 2 ? Math.round(r.left) : 0;
  }

  /* Tibbiy huquq iframe ichidagi alohida sarlavha ham yashiriladi. */
  function frame(f) {
    try {
      var d = f.contentDocument;
      if (!d || !d.head || d.location.pathname.indexOf('/uzmed-tibbiy-huquq/') === -1 || d.getElementById(STYLE)) return;
      var st = d.createElement('style'); st.id = STYLE; st.textContent = 'header.top{display:none!important}';
      d.head.appendChild(st);
    } catch (e) {}
  }

  function put(el, name, value) { if (el.style.getPropertyValue(name) !== value) el.style.setProperty(name, value); }
  function sync() {
    if (!D.body || !D.head) return;
    build();
    var list = openList(), top = null, z = -1;
    list.forEach(function (s) {
      var e = $(s.q), n = e.id === 'uzPriceDialog' ? 2147482940 : parseInt(W.getComputedStyle(e).zIndex, 10) || 0;
      if (n >= z) { z = n; top = s; }
    });
    var pro = $('#uzmedProSheet.open');
    current = top;
    if (!top || (pro && visible(pro))) { if (!bar.hidden) bar.hidden = true; return; }
    put(D.documentElement, '--uzs-left', leftEdge() + 'px');
    put(bar, 'z-index', String(Math.min(z + 1, 2147483647)));
    if (label.textContent !== top.title) label.textContent = top.title;
    if (bar.hidden) bar.hidden = false;
    var f = $('.uzmed-sheet.open iframe');
    if (f) { frame(f); if (!f.__uzs) { f.__uzs = true; f.addEventListener('load', function () { frame(f); }); } }
  }

  var queued = false;
  function schedule() {
    if (queued) return; queued = true;
    W.requestAnimationFrame(function () { queued = false; try { sync(); } catch (e) {} });
  }

  var watched = null;
  function watch() {
    if (!D.body || watched === D.body) return;
    watched = D.body;
    new MutationObserver(schedule).observe(D.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden', 'open'] });
  }

  /* Qolgan bo'limlarni ilova navigatsiyasi o'zi yopadi; u bilmaydigan ikkitasini
     (Tibbiy huquq, Bo'lim manbalari) yon menyudan boshqa bo'lim tanlanganda shu yerda yopamiz. */
  W.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest || !t.closest('#uzmedSidebar .uxn-nav-button, #uzmedSidebar .uxn-new-chat')) return;
    openList().forEach(function (s) { if (s.own) { try { s.close(); } catch (err) {} } });
    schedule();
  }, true);
  W.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && current && current.q.indexOf('#uzPriceDialog') === 0) current.close();
  });
  W.addEventListener('resize', schedule);

  function ensure() { try { build(); watch(); schedule(); } catch (e) {} }
  ensure();
  D.addEventListener('DOMContentLoaded', ensure);
  W.addEventListener('load', ensure);
  W.addEventListener('pageshow', ensure);
  var n = 0, t = W.setInterval(function () { ensure(); if (++n >= 60) W.clearInterval(t); }, 2000);
})(window, document);
