/* UZMED UI tuzatishlari v2 — BARCHA foydalanuvchilar uchun (faqat CSS, funksiyalarga tegmaydi). Additive, v1 ustidan.
 * 1) "Protokol AI ga savol bering" maydoni (iPhone): kursor matndan chapda/yuqorida chiqardi.
 *    Sabab: karta ichida -webkit-backdrop-filter bor — iOS WebKit shunday qatlam ichidagi textarea
 *    kursorini noto'g'ri joyda chizadi (qidiruv maydonida bu filtr yo'q, u yerda to'g'ri edi).
 *    Yechim: kartadan backdrop-filter olinadi (fon biroz quyuqroq — ko'rinish deyarli bir xil),
 *    yashirin eski maydon (#v784q) umuman fokus/kursor ololmaydigan qilinadi.
 * 2) Badge, matn va yuborish tugmasi bir chiziqda (markazda); ko'p qatorli matnda pastga tekislanadi.
 */
(function (W, D) {
  'use strict';
  if (W.__UZMED_UI_FIXES_V2__) return;
  W.__UZMED_UI_FIXES_V2__ = true;

  var P = ':root:not(#uzf1):not(#uzf2):not(#uzf3)';
  var DARK = ':is(body.dark-mode,[data-uzmed-ux-theme=dark] body)';
  var CSS = '' +
    // 1) iOS kursor: karta qatlami ichida backdrop-filter bo'lmasin
    P + ' #upaCard.upa-card{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;background-color:rgba(255,255,255,.82)}' +
    P + ' ' + DARK + ' #upaCard.upa-card{background-color:rgba(44,44,46,.84)}' +
    // yashirin asl maydon: fokus va kursor umuman yo'q (dastur .value va .click() bilan ishlatadi — bu ishlayveradi)
    P + ' .uzmed-protocol-ai-details.upa-hidden-orig{visibility:hidden!important;caret-color:transparent!important}' +
    // 2) bir chiziqda markazlash
    P + ' #upaCard .upa-bar{align-items:center!important}' +
    P + ' #upaCard .upa-bar:has(.upa-input.uzf-multi){align-items:flex-end!important}' +
    P + ' #upaCard .upa-input{-webkit-appearance:none;appearance:none;min-height:40px!important;padding:8px 2px!important;line-height:24px!important;text-indent:0!important;' +
      'caret-color:var(--um-accent,#0071e3)!important;align-self:center}' +
    P + ' #upaCard .upa-bar:has(.upa-input.uzf-multi) .upa-input{align-self:auto}';

  var st = null;
  function ensure() {
    if (!D.head && !D.documentElement) return;
    if (!st || !st.isConnected) {
      st = D.getElementById('uzmed-ui-fixes-v2-style') || D.createElement('style');
      st.id = 'uzmed-ui-fixes-v2-style';
      st.textContent = CSS;
      (D.head || D.documentElement).appendChild(st);
    }
    var o = D.querySelector('.uzmed-protocol-ai-details.upa-hidden-orig');
    if (o && !o.hasAttribute('inert')) { o.setAttribute('inert', ''); o.setAttribute('aria-hidden', 'true'); }
  }
  // ko'p qatorli holatni belgilash (passiv tinglovchi; faqat class)
  D.addEventListener('input', function (e) {
    var t = e.target;
    if (!t || !t.classList || !t.classList.contains('upa-input')) return;
    t.classList.toggle('uzf-multi', t.scrollHeight > 48);
  }, { passive: true, capture: true });
  ensure();
  var n = 0;
  (function loop() { ensure(); setTimeout(loop, ++n < 40 ? 1000 : 5000); })();
})(window, document);
