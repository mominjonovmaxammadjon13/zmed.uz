/* ============================================================================
   UZMED · Bosh sahifa sarlavhasi tor ekranlarga moslash v1 (uzmed-header-fit-v1)
   ----------------------------------------------------------------------------
   360 px va undan tor Android ekranlarda PRO (toj) tugmasi "UZMED · Tibbiy
   platforma" yozuvining ustiga chiqib qolardi. Endi brend matni siqiladi va
   kerak bo'lsa qisqaradi, tugmalar o'z joyida qoladi; juda tor ekranda
   ikkinchi qator va "Chat" yozuvi yashirinib, faqat belgilar qoladi.
   Faqat CSS. Additive.
   ========================================================================== */
(function (W, D) {
  'use strict';
  if (W.__UZMED_HEADER_FIT_V1__) return;
  W.__UZMED_HEADER_FIT_V1__ = true;
  var CSS = [
    '.unh-head{gap:8px!important;min-width:0}',
    '.unh-head>.unh-menu{flex:none}',
    '.unh-brand{flex:1 1 auto!important;min-width:0!important;overflow:hidden}',
    '.unh-brand-logo{flex:none}',
    '.unh-brand-text{min-width:0!important;overflow:hidden}',
    '.unh-brand-text strong,.unh-brand-text small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.unh-actions{flex:none!important;gap:6px!important;margin-left:auto}',
    '@media (max-width:430px){',
    ' .unh-brand-text small{display:none!important}',
    ' .unh-actions #uzmedProPill.uzpro-pill{width:44px;min-width:44px;padding:0!important;justify-content:center}',
    ' .unh-actions #uzmedProPill.uzpro-pill span{display:none!important}',
    ' .unh-actions .unh-voice{width:44px!important;min-width:44px!important;height:44px!important}',
    ' .unh-actions .unh-chat{padding:0 12px!important}',
    '}',
    '@media (max-width:400px){',
    ' .unh-head{gap:6px!important}',
    ' .unh-brand-text strong{font-size:18px!important}',
    ' .unh-actions{gap:4px!important}',
    ' .unh-actions .unh-chat{font-size:0!important;width:44px!important;min-width:44px!important;height:44px!important;padding:0!important;justify-content:center!important;border-radius:50%!important}',
    ' .unh-actions .unh-chat svg{width:20px!important;height:20px!important;margin:0!important}',
    '}',
    '@media (max-width:330px){',
    ' .unh-brand-logo{display:none!important}',
    '}'
  ].join('\n');
  function css() {
    if (D.getElementById('uzhf-css') || !D.head) return false;
    var s = D.createElement('style'); s.id = 'uzhf-css'; s.textContent = CSS; D.head.appendChild(s); return true;
  }
  var n = 0;
  (function loop() { try { css(); } catch (e) {} W.setTimeout(loop, ++n < 20 ? 1000 : 5000); })();
})(window, document);
