/* UZMED bo'limlar o'tishi v1 — faqat CSS, funksiyalarga tegmaydi (additive).
 * 1) Bo'limlar (.screen) o'rtasida silliq o'tish: eskisi tez so'nadi, yangisi yumshoq paydo bo'ladi.
 *    Faqat opacity ishlatiladi (transform yo'q — position:fixed bolalar buzilmasin). Tez bosilsa uziladi, qotmaydi.
 * 2) Tugma/havola ustida ikki marta bosib kattalashtirish (double-tap zoom) kechikishi olib tashlandi.
 * O'chirish: index.html dagi shu fayl <script> qatorini olib tashlang.
 */
(function (W, D) {
  'use strict';
  if (W.__UZMED_NAV_MOTION_V1__) return;
  W.__UZMED_NAV_MOTION_V1__ = true;

  var S = 'html body#uzmedMobile .screens>.screen';
  var E = 'cubic-bezier(.23,1,.32,1)';
  var OV_CLOSED = 'html body :is(.uss-ov,.ucs-ov,.ugr-ov,#uzdx2Wrap)';
  var OV_OPEN = 'html body :is(.uss-ov.open,.ucs-ov.open,.ugr-ov.open,#uzdx2Wrap.on)';
  var CSS = '' +
    'a,button,[role="button"],summary,label,select,input,textarea{touch-action:manipulation}' +
    S + ',' + S + '.active{animation:none!important}' +
    S + '{opacity:0!important;pointer-events:none;transition:opacity .1s ' + E + ',display .1s allow-discrete!important}' +
    S + '.active{opacity:1!important;pointer-events:auto;transition:opacity .22s ' + E + ' .04s,display .22s allow-discrete .04s!important}' +
    '@starting-style{' + S + '.active{opacity:0!important}}' +
    '@media (prefers-reduced-motion:reduce){' + S + ',' + S + '.active{transition:none!important}}' +
    // 2) bir xil joylashuv: oddiy bo'limlarda chap/o'ng chekka 16px (avval 11px/12px/20px aralash edi).
    //    doktor-screen (chat) va bosh sahifa o'z tizimida qoladi.
    S + ':is(#assosi-screen,#dorilar-screen,#sozlamalar-screen,#mkb-db-screen,#ai-tarix-screen,#search-screen,#doza-screen,#privacy-screen,#cat-screen,#drug-screen,#derma-screen,#patients-screen,#doktor-screen)' +
      '{padding-left:max(16px,env(safe-area-inset-left))!important;padding-right:max(16px,env(safe-area-inset-right))!important}' +
    // 3) sahifa sarlavhalari (H1) bir xil: 26px / 700 (avval 24, 25, 26, 28 px va 650/700 edi)
    S + ':is(#dorilar-screen,#doza-screen,#sozlamalar-screen) .um-page-title h1,' +
    S + ':is(#mkb-db-screen,#ai-tarix-screen)>h1,' + S + '#ai-tarix-screen #uzmedConversations h1,' + S + '#mkb-db-screen h1' +
      '{font-size:26px!important;font-weight:700!important}' +
    // 4) Suhbatlar: ichki 20px chekka ekran chekkasiga qo'shilib 36px bo'lib qolmasin
    S + '#ai-tarix-screen #uzmedConversations{padding-left:0!important;padding-right:0!important}' +
    // 5) Sozlamalar: sarlavha ikki marta chiqardi (H1 va kartadagi H2) — ikkinchisi yashirildi
    S + '#sozlamalar-screen>.screen-header{display:none!important}' +
    // 6) oynalar (qidiruv, shkalalar, differensial, o'sish) ochilganda va yopilganda yumshoq so'nadi
    OV_CLOSED + '{opacity:0!important;transition:opacity .12s ' + E + ',display .12s allow-discrete!important}' +
    OV_OPEN + '{opacity:1!important;transition:opacity .2s ' + E + ',display .2s allow-discrete!important}' +
    '@starting-style{' + OV_OPEN + '{opacity:0!important}}' +
    '@media (prefers-reduced-motion:reduce){' + OV_CLOSED + ',' + OV_OPEN + '{transition:none!important}}' +
    // Qidiruv oynasidagi "yozuv" yozuvi 10px edi — o'qiladigan 11px
    '.uss-tag{font-size:11px!important}' +
    '#uzmedSourcesView :is(.usv-status,.usv-url){font-size:12px}' +
    // Bo'lim manbalari sahifasi DOM'ga qo'shilganda so'nib paydo bo'ladi
    '#uzmedSourcesView{opacity:1;transition:opacity .2s ' + E + '}' +
    '@starting-style{#uzmedSourcesView{opacity:0}}';

  var st = null;
  function ensure() {
    if (!D.head && !D.documentElement) return;
    if (st && st.isConnected) return;
    st = D.getElementById('uzmed-nav-motion-v1-style') || D.createElement('style');
    st.id = 'uzmed-nav-motion-v1-style';
    st.textContent = CSS;
    (D.head || D.documentElement).appendChild(st);
  }
  ensure();
  // bundler DOM'ni almashtirsa qayta qo'yiladi (40 soniya, keyin to'xtaydi)
  var n = 0;
  (function loop() { ensure(); if (++n < 40) setTimeout(loop, 1000); })();
})(window, document);
