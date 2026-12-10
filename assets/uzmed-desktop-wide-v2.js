/* ============================================================================
   UZMED · Kompyuter masshtabi v1 (uzmed-desktop-wide-v1)
   Muammo: >=1100px ekranda bo'limlar 760-1100px ustunga qulflangan, ikki yon bo'sh.
   Faqat o'lcham (CSS). Telefon va planshet o'zgarmaydi. Funksiya, DOM, ma'lumot,
   rang va API ga tegilmaydi. O'chirish: index.html dagi bitta qatorni olib tashlang.
   ========================================================================== */
(function (W, D) {
  'use strict';
  if (W.__UZMED_DESKTOP_WIDE_V2__) return;
  W.__UZMED_DESKTOP_WIDE_V2__ = true;
  var ID = 'uzmed-desktop-wide-v2-css';
  var B = 'html body#uzmedMobile:not(#_a):not(#_b)';
  var CSS = '@media (min-width:1100px){' + [
    /* Hisoblash, Tahlil, Mutaxassislar */
    B + ' #doktor-screen:not(#_c){padding-inline:clamp(24px,2.5vw,48px)!important}',
    B + '.ug-chat #doktor-screen:not(#_c){padding-inline:max(32px,calc((100% - 1040px)/2))!important}',
    B + ' #sozlamalar-screen:not(#_c){padding-inline:max(32px,calc((100% - 1040px)/2))!important}',
    B + ' :is(#doseCalcPanel,#uia-sp-panel,#uia-mx-panel,#tahlilPanel){width:100%!important;max-width:1600px!important;margin-inline:auto!important}',
    B + ' #uzmed-doc-v2{width:100%!important;max-width:1360px!important;margin-inline:auto!important}',
    B + ' #uia-sp-panel .uia-sp-grid{grid-template-columns:repeat(auto-fill,minmax(260px,1fr))!important}',
    B + ' #uzw-root:not(#_c) .uzw-shell{max-width:1360px!important;width:100%!important}',
    /* Chat */
    B + '.ug-chat #aiMessages{max-width:1040px!important;width:100%!important;margin-inline:auto!important}',
    /* Dorilar */
    B + ' :is(#dorilar-screen .um-page-title,#uzDrugWorkspace,#uzDrugAdvanced,#uzDrugForm){max-width:1600px!important;width:100%!important}',
    /* Suhbatlar tarixi */
    B + ' #uzmedConversations:not(#_c){max-width:1500px!important;width:100%!important}',
    /* Shifokor qabuli */
    B + ' :is(#uzQabulEntry,#uzQabulRegistry):not(#_c){max-width:1600px!important;width:100%!important}',
    B + ' .qp-passport:not(#_c){max-width:1280px!important}',
    /* Bo\'lim manbalari */
    B + ' :is(.usv-bar,.usv-main):not(#_c){max-width:1600px!important}',
    /* Yon oynalar */
    B + ' :is(.ucs-modal,.ugr-modal){max-width:1040px!important;width:min(1040px,94vw)!important}',
    B + ' #uzdp-panel{max-width:1100px!important;width:min(1100px,94vw)!important}'
  ].join('') + '}';

  /* Tibbiy huquq alohida (same-origin) iframe ichida ochiladi. */
  var FRAME = '@media (min-width:1100px){html body main.container{max-width:1560px!important;width:calc(100% - 64px)!important}}';

  /* Tahlil kartasi shadow DOM ichida (.w max-width:850px). */
  var CARD = '@media (min-width:1100px){.w{max-width:1360px!important}}';
  function card() {
    var h = D.getElementById('uzmed-doc-v2'), r = h && h.shadowRoot;
    if (!r || r.getElementById(ID)) return;
    var st = D.createElement('style'); st.id = ID; st.textContent = CARD; r.appendChild(st);
  }

  function put(doc, id, css) {
    var head = doc.head; if (!head) return;
    var st = doc.getElementById(id);
    if (!st) { st = doc.createElement('style'); st.id = id; st.textContent = css; }
    if (head.lastElementChild !== st) head.appendChild(st);
  }
  function frame(f) {
    try {
      if (f && f.tagName === 'IFRAME' && f.contentDocument &&
          f.contentDocument.location.pathname.indexOf('/uzmed-tibbiy-huquq/') !== -1) put(f.contentDocument, ID, FRAME);
    } catch (e) { /* boshqa manba */ }
  }
  var bound = null, watched = null;
  /* Karta bo'lim ochilganda yaratiladi: kadrda bir marta, arzon tekshiruv. */
  function watch() {
    if (!D.body || watched === D.body) return;
    watched = D.body;
    var wait = false;
    new MutationObserver(function () {
      if (wait) return; wait = true;
      W.requestAnimationFrame(function () { wait = false; try { card(); } catch (e) {} });
    }).observe(D.body, { childList: true, subtree: true });
  }
  function ensure() {
    try {
      put(D, ID, CSS);
      if (bound !== D.documentElement) { bound = D.documentElement; D.addEventListener('load', function (e) { frame(e.target); }, true); }
      D.querySelectorAll('iframe').forEach(frame);
      card(); watch();
    } catch (e) { /* jim */ }
  }
  ensure();
  D.addEventListener('DOMContentLoaded', ensure);
  W.addEventListener('load', ensure);
  W.addEventListener('pageshow', ensure);
  var n = 0, t = W.setInterval(function () { ensure(); if (++n >= 60) W.clearInterval(t); }, 2000);
})(window, document);
