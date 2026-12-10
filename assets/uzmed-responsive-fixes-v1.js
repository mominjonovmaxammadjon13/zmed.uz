/* ============================================================================
   UZMED · Moslashuvchan ekran tuzatishlari v1  (uzmed-responsive-fixes-v1)
   ----------------------------------------------------------------------------
   Kompyuter (1440px), iPhone (390px) va Android (360px) da zmed.uz jonli
   saytini avtomatik tekshiruvda topilgan ko'rinish xatolari:
   1) MKB-10 ro'yxati: kasallik nomi qatorning ~60% ini egallab, o'ng tomoni
      bo'sh qolardi (nom ustuni flex:1 emas edi).
   2) Mutaxassis sahifasi: "< Mutaxassislar" tugmasi harfma-harf bo'linib
      3 qatorga tushardi; Oflayn/Onlayn tugmalarida brauzerning qora
      chegarasi chiqib turardi (asl uslub DOM almashtirishda yo'qolgan).
   Faqat CSS qatlami; funksiyalar, ma'lumotlar, animatsiyalarga tegilmaydi.
   O'chirish uchun index.html dagi bitta qatorni olib tashlang.
   ========================================================================== */
(function (W, D) {
  'use strict';
  if (W.__UZMED_RESPONSIVE_FIXES_V1__) return;
  W.__UZMED_RESPONSIVE_FIXES_V1__ = true;

  var ID = 'uzmed-responsive-fixes-v1-css';
  var CSS = "/* 1) MKB-10 ro'yxati: nom ustuni butun qatorni egallasin */\nhtml body .v19-mkb-row>span:nth-of-type(1){flex:1 1 auto!important;min-width:0!important}\nhtml body .v19-mkb-row>span:last-child{flex:none!important;margin-left:auto!important}\n/* 2) Mutaxassis sahifasi: orqaga tugmasi va Oflayn/Onlayn tugmalari */\nhtml body .uia-sp-back{white-space:nowrap!important;flex:none!important;overflow-wrap:normal!important;font-size:13px!important;font-weight:700!important;border:0!important;border-radius:12px!important;display:inline-flex!important;align-items:center!important;gap:5px!important}\nhtml body .uia-sp-back svg{width:16px;height:16px;flex:none}\nhtml body .uia-sp-title{min-width:0!important;overflow:hidden!important;text-overflow:ellipsis!important}\nhtml body .uia-mx-seg{display:flex!important;gap:4px!important;padding:4px!important}\nhtml body .uia-mx-seg button{flex:1 1 0!important;min-width:0!important;border:0!important;border-radius:10px!important;padding:8px 10px!important;font-weight:700!important;cursor:pointer;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;-webkit-appearance:none;appearance:none}\n";

  /* UZMED bundleri documentElement ni almashtiradi — style yo'qolsa qayta qo'yamiz. */
  function ensure() {
    try {
      var head = D.head || D.getElementsByTagName('head')[0];
      if (!head) return;
      var st = D.getElementById(ID);
      if (st && st.isConnected) {
        if (st.parentNode !== head || st !== head.lastElementChild) head.appendChild(st); /* oxirida tursin */
        return;
      }
      st = D.createElement('style');
      st.id = ID;
      st.textContent = CSS;
      head.appendChild(st);
    } catch (e) { /* jim */ }
  }

  ensure();
  D.addEventListener('DOMContentLoaded', ensure);
  W.addEventListener('load', ensure);
  W.addEventListener('pageshow', ensure);
  D.addEventListener('visibilitychange', function () { if (!D.hidden) ensure(); });
  /* Yuklanishning birinchi 2 daqiqasida yengil tekshiruv, keyin to'xtaydi. */
  var n = 0, t = W.setInterval(function () { ensure(); if (++n >= 60) W.clearInterval(t); }, 2000);
})(window, document);
