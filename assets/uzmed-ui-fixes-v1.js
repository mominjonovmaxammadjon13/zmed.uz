/* UZMED UI tuzatishlari v1 — BARCHA foydalanuvchilar uchun (faqat CSS, funksiyalarga tegmaydi).
 * 1) Matn maydonlari (chat/AI/qidiruv) fokusida chiqadigan ko'k to'rtburchak ramka olib tashlandi.
 *    Saytda 7 ta global :focus-visible qoidasi bor edi; matn kiritish maydonida kursorning o'zi yetarli.
 * 2) iPhone bosish chaqnashi (tap highlight) o'chirildi; qidiruv qutisidagi "yopishib qolgan" ko'k ramka olib tashlandi.
 * 3) Dorilar ekrani: yangi ish muhiti chiqquncha eski sahifa chaqnamaydi (1,2 s xavfsizlik chegarasi).
 * 4) Shifokor portreti: toza HQ nusxa, karta ichida, chetlari yumshoq singadi, mavzuga mos soya.
 * 5) Yon menyudagi "UZMED PRO" yozuvi kun rejimida o'qiladigan rangda.
 */
(function (W, D) {
  'use strict';
  if (W.__UZMED_UI_FIXES_V1__) return;
  W.__UZMED_UI_FIXES_V1__ = true;

  var P = ':root:not(#uzf1):not(#uzf2):not(#uzf3)';
  var TEXT = 'textarea,input:not([type]),input[type=text],input[type=search],input[type=email],input[type=tel],input[type=url],input[type=number],input[type=password]';
  var NEUTRAL_L = 'rgba(60,60,67,.18)', NEUTRAL_D = 'rgba(235,235,245,.16)';
  var DARK = ':is(body.dark-mode,[data-uzmed-ux-theme=dark] body)';
  var CSS = '' +
    // 1) matn maydoni fokus ramkasi va halqasi (outline, box-shadow, ko'k chegara)
    P + ' :is(' + TEXT + '):focus,' + P + ' :is(' + TEXT + '):focus-visible{outline:none!important;outline-offset:0!important}' +
    P + ' :is(' + TEXT + '):focus{border-color:' + NEUTRAL_L + '!important}' +
    P + ' #mkbDbSearch:focus{box-shadow:inset 0 1px 0 rgba(255,255,255,.75),0 8px 24px rgba(16,32,64,.1)!important}' +
    P + ' ' + DARK + ' #mkbDbSearch:focus{box-shadow:0 8px 24px rgba(0,0,0,.3)!important}' +
    P + ' ' + DARK + ' :is(' + TEXT + '):focus{border-color:' + NEUTRAL_D + '!important}' +
    // qidiruv qutisi: iPhone'da tegilgandan keyin :hover "yopishib" ko'k ramka qolardi
    P + ' .search-inner,' + P + ' .search-inner:is(:hover,:focus-within){border-color:' + NEUTRAL_L + '!important;box-shadow:none!important}' +
    P + ' ' + DARK + ' .search-inner,' + P + ' ' + DARK + ' .search-inner:is(:hover,:focus-within){border-color:' + NEUTRAL_D + '!important}' +
    // 2) iPhone: bosilganda firuza to'rtburchak chaqnashi
    P + ' :is(button,a,input,textarea,select,[role=button],[onclick],label){-webkit-tap-highlight-color:transparent!important}' +
    // 3) Dorilar: yangi ish muhiti yuklanguncha eski sahifa chaqnamasin (1,2 s dan keyin baribir ko'rinadi — xavfsiz)
    '@keyframes uzfHold{from{visibility:hidden}to{visibility:visible}}' +
    P + ' #dorilar-screen:not(:has(#uzDrugWorkspace)) > *{animation:uzfHold 1.2s step-end both}' +
    // 4) portret: toza HQ nusxa, karta ichida, pasti va o'ng cheti kartaga yumshoq singadi
    P + ' #uzmedNeonHome img.unh-doctor{content:url("/assets/uzmed-doctor-hq-v2.webp?v=1")!important;image-rendering:auto!important;' +
      'right:0!important;bottom:0!important;' +
      '-webkit-mask-image:linear-gradient(to left,transparent 0,#000 5%);mask-image:linear-gradient(to left,transparent 0,#000 5%);' +
      'filter:drop-shadow(0 8px 14px rgba(15,40,70,.14))!important}' +
    P + ' ' + DARK + ' #uzmedNeonHome img.unh-doctor{filter:drop-shadow(0 10px 18px rgba(0,0,0,.45))!important}' +
    // 5) yon menyu: "UZMED PRO" kun rejimida o'qilsin (1,3:1 → ~4,6:1)
    P + ' body:not(.dark-mode) #uzmedSidebar .uzpro-nav > .uxn-nav-label{color:#8a5a00!important}';

  var st = null;
  function ensure() {
    if (!D.head && !D.documentElement) return;
    if (st && st.isConnected) return;
    st = D.getElementById('uzmed-ui-fixes-v1-style') || D.createElement('style');
    st.id = 'uzmed-ui-fixes-v1-style';
    st.textContent = CSS;
    (D.head || D.documentElement).appendChild(st);
  }
  ensure();
  // bundler DOM'ni almashtirsa qayta qo'yiladi (40 soniya, keyin to'xtaydi)
  var n = 0;
  (function loop() { ensure(); if (++n < 40) setTimeout(loop, 1000); })();
})(window, document);
