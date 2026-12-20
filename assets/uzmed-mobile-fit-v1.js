/* UZMED mobile fit v1 (2026-12-20).
 * Tor telefonlarda (<=380px, ko'p Android 360px) so'z bo'linishini tuzatadi:
 *  - Sozlamalar: "Bildirishnomalar" so'zi "Bildirishnomal | ar" bo'lib bo'linardi.
 *  - Hisoblash: "Immunologiya va Allergologiya" kartasi sarlavhasi so'z o'rtasidan bo'linardi.
 * Hisoblash ochilganda dori qidiruvi fokusi sahifani karta o'rtasida qoldirardi —
 * endi "Tez tanlash" bloki boshidan ko'rinadi (qidiruv maydoni ko'rinishda qoladi).
 * Faqat qo'shimcha: mavjud kod, ma'lumot, API va funksiyalar o'zgarmaydi. */
(function (W, D) {
  'use strict';
  if (W.__UZMED_MOBILE_FIT_V1__) return;
  W.__UZMED_MOBILE_FIT_V1__ = true;

  var CSS =
    '@media (max-width:380px){' +
    'html body .settings-item{gap:10px!important;padding-left:14px!important;padding-right:14px!important}' +
    'html body .settings-item .settings-label{overflow-wrap:break-word!important;word-break:normal!important}' +
    'html body .settings-item .settings-value-text{white-space:nowrap!important}' +
    /* almashtirgich (toggle) holatni o'zi ko'rsatadi — tor ekranda takror matnni yashiramiz */
    'html body .settings-item:has(.soz-toggle) .settings-value-text{display:none!important}' +
    /* vosita kartalari: matn qatorni to'liq egallaydi, "Ochish" tugmasi pastki qatorga tushadi */
    'html body .uhp-card .uhp-txt{flex:1 1 calc(100% - 80px)!important;min-width:0!important}' +
    'html body .uhp-card .uhp-txt h4,html body .uhp-card .uhp-txt p{overflow-wrap:break-word!important;word-break:normal!important}' +
    'html body .uhp-card .uhp-open{flex:1 1 100%!important;justify-content:center!important}' +
    '}';

  function addCss() {
    if (D.getElementById('uzmed-mobile-fit-v1-css')) return;
    var st = D.createElement('style');
    st.id = 'uzmed-mobile-fit-v1-css';
    st.textContent = CSS;
    (D.head || D.documentElement).appendChild(st);
  }

  /* Hisoblash: fokus aylantirgandan keyin yarim kesilgan karta qolmasin */
  function quickBlock(panel) {
    var all = panel.querySelectorAll('div,section,h3,h4,p,span,label');
    for (var i = 0; i < all.length; i++) {
      var e = all[i];
      if (e.children.length < 3 && /^\s*TEZ TANLASH\s*$/i.test(e.textContent || '')) return e;
    }
    return null;
  }
  function alignDose() {
    try {
      var panel = D.getElementById('doseCalcPanel');
      var inp = D.getElementById('dcDrugSearch');
      if (!panel || !inp || panel.scrollTop < 40) return;
      var q = quickBlock(panel);
      if (!q) return;
      var pr = panel.getBoundingClientRect();
      var topEdge = pr.top; /* panel sarlavha ostidan boshlanadi */
      var target = panel.scrollTop + (q.getBoundingClientRect().top - topEdge) - 12;
      if (target < 0 || Math.abs(target - panel.scrollTop) < 4) return;
      var old = panel.scrollTop;
      panel.scrollTop = target;
      if (Math.abs(panel.scrollTop - target) > 4) {
        /* pastga yetib bo'lmaydi (sahifa oxiri): yarim kesilgan kartani to'liq ko'rsatamiz */
        var cards = panel.querySelectorAll('.uhp-card');
        for (var c = 0; c < cards.length; c++) {
          var cr = cards[c].getBoundingClientRect();
          if (cr.top < topEdge && cr.bottom > topEdge) { panel.scrollTop -= (topEdge - cr.top) + 8; break; }
        }
      }
      /* qidiruv maydoni ekranda qolishi shart; aks holda eski holatga qaytamiz */
      var ir = inp.getBoundingClientRect();
      var vh = W.innerHeight || D.documentElement.clientHeight;
      if (ir.bottom > vh - 8 || ir.top < topEdge) panel.scrollTop = old;
    } catch (e) {}
  }
  function wrapDose() {
    var f = W.menuGoDoseCalc;
    if (typeof f !== 'function' || f.__uzFitV1) return !!f;
    var w = function () {
      var r = f.apply(this, arguments);
      W.setTimeout(alignDose, 420);
      return r;
    };
    w.__uzFitV1 = true;
    w.__old = f;
    W.menuGoDoseCalc = w;
    return true;
  }

  addCss();
  var n = 0;
  /* bundler hujjatni almashtirishi mumkin: CSS'ni bir necha marta tekshiramiz (idempotent) */
  (function retry() {
    addCss();
    wrapDose();
    if (++n < 60) W.setTimeout(retry, 500);
  })();
})(window, document);
