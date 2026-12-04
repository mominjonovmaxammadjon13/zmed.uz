/* ============================================================================
   UZMED · Karnay tugmasi tuzatishi v1  (uzmed-voice-fix-v1)
   ----------------------------------------------------------------------------
   XATO (headless sinovda takrorlandi, iPhone holati — autoplay bloklangan):
     Bosh sahifadagi karnay tugmasi (.unh-voice) bosilganda bir vaqtning
     o'zida IKKI ish bajarilardi:
       1) ovozli yordamchining hujjat darajasidagi "birinchi teginish" qoidasi
          kutib olish ovozini boshlardi (holat: loading);
       2) karnay tugmasining o'zi yashirin ovoz tugmasini bosardi — u esa
          "loading" holatini ko'rib, ovozni O'CHIRIB, localStorage'ga
          "o'chirilgan" deb yozardi.
     Natija: birinchi bosishda hech narsa eshitilmaydi, karnay o'chib qoladi.
   YECHIM:
     Karnay bosilishini window capture-fazada (hammadan oldin) bir marta
     qabul qilib, faqat bitta aniq amalni bajaramiz: ovoz yangrayotgan bo'lsa —
     o'chiradi, aks holda — yoqib, joriy bo'lim ovozini qo'yadi.
     Holat ikonkada ham ko'rinadi (yoqilgan: to'lqinlar, o'chirilgan: X).
   Asl fayllarga tegilmagan; o'chirish uchun index.html dagi bitta qatorni olib tashlang.
   ========================================================================== */
(function (W, D) {
  'use strict';
  if (W.__UZMED_VOICE_FIX_V1__) return;
  W.__UZMED_VOICE_FIX_V1__ = true;

  var SEL = '.unh-voice,[data-unh-action="voice"]';

  function guideButton() {
    var h = D.getElementById('uzmedVoiceGuide');
    return h && h.shadowRoot ? h.shadowRoot.querySelector('button') : null;
  }
  function guideOn() {
    var g = W.UZMEDVoiceGuide;
    try { return !!(g && g.enabled && g.enabled()); } catch (e) { return false; }
  }

    var NF = ' style="fill:none !important"';
  var ICON_ON = '<path d="M4 10h4l6-5v14l-6-5H4v-4Z"/><path' + NF + ' d="M17 9.5a4 4 0 0 1 0 5"/><path' + NF + ' d="M19.5 7a7.5 7.5 0 0 1 0 10"/>';
  var ICON_OFF = '<path d="M4 10h4l6-5v14l-6-5H4v-4Z"/><path' + NF + ' d="m17 10 4 4m0-4-4 4"/>';

  function paint() {
    var on = guideOn();
    var list = D.querySelectorAll(SEL);
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      if (b.getAttribute('aria-pressed') !== String(on)) b.setAttribute('aria-pressed', String(on));
      var label = on ? 'Ovozli yordamchi yoqilgan. O‘chirish uchun bosing' : 'Ovozli yordamchi o‘chirilgan. Yoqish uchun bosing';
      if (b.getAttribute('aria-label') !== label) { b.setAttribute('aria-label', label); b.title = label; }
      if (b.dataset.uzvfState !== String(on)) {
        b.dataset.uzvfState = String(on);
        b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (on ? ICON_ON : ICON_OFF) + '</svg>';
      }
    }
  }

  function onClick(e) {
    var t = e.target && e.target.closest ? e.target.closest(SEL) : null;
    if (!t) return;
    /* Hech bir boshqa tinglovchi (hujjat capture, tugma o'zi) bu bosishni olmasin */
    e.stopImmediatePropagation();
    e.preventDefault();
    var btn = guideButton();
    if (btn) {
      /* Yashirin tugma holatni to'g'ri biladi: yangrayotgan bo'lsa o'chiradi,
         aks holda yoqib joriy bo'limni o'qiydi. Bitta amal — bitta natija. */
      btn.click();
    } else if (W.UZMEDVoiceGuide && W.UZMEDVoiceGuide.setEnabled) {
      W.UZMEDVoiceGuide.setEnabled(!guideOn());
    }
    paint();
    W.setTimeout(paint, 120);
  }
  W.addEventListener('click', onClick, true);

  /* Holatni boshqa joyda o'zgarsa ham (boshqa tab, yashirin tugma) yangilash */
  W.addEventListener('storage', function (e) { if (e.key === 'uzmed.voice-guide.enabled.v1') W.setTimeout(paint, 50); });
  var n = 0;
  (function loop() {
    try { paint(); } catch (e) {}
    /* Birinchi 30 s tez (bosh sahifa qayta chizilishi mumkin), keyin sekin */
    W.setTimeout(loop, ++n < 60 ? 500 : 3000);
  })();

  var css = D.createElement('style');
  css.id = 'uzmed-voice-fix-css';
  css.textContent = '.unh-voice[aria-pressed="false"] svg{opacity:.6}';
  (D.head || D.documentElement).appendChild(css);
})(window, document);
