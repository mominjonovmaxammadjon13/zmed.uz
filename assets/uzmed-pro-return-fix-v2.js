/* UZMED PRO: to'lovdan qaytish tuzatishi v2 (2026-12-06). v1 + (C10) PRO oynasida iframe'dan tashqarida
 *   yumaloq "Yopish" (X) tugmasi (2026-12-15 olib tashlandi, "Asosiy sahifa" yetarli); (F1) iframe ichida Escape bosilsa oyna yopiladi.
 *   Ikkalasi ham mavjud yopish yo'lidan foydalanadi: postMessage {type:'uzmed-pro-close'} (tarix/holatni pro-entry o'zi boshqaradi).
 * v1: Additive, mavjud kodga tegmaydi.
 * Xato: PRO oynasida "PRO olish" bosilib Checkout.uz ga o'tilgach, brauzerning "orqaga" tugmasi bilan
 *   qaytilsa, sahifa xotiradan (bfcache) tiklanadi: tugma "To'lov sahifasi tayyorlanmoqda…" holatida
 *   qotib qoladi, iPhone'da ichki oyna (iframe) bosishga javob bermaydi, "Asosiy sahifa" ishlamaydi.
 * Tuzatish:
 *   - Asosiy ilovada: xotiradan tiklanganda ochiq PRO oynasi yangidan yuklanadi (holat ham qayta tekshiriladi).
 *   - PRO sahifasida: xotiradan tiklansa yoki tugma qotgan holda qaytilsa — sahifa yangilanadi.
 *   - "Asosiy sahifa": ichki oyna yopilmasa (qotgan bo'lsa), 0.7 s dan keyin asosiy sahifa ochiladi.
 * Hech qanday handler o'chirilmaydi, preventDefault yo'q; faqat passiv tinglovchilar.
 */
(function (W, D) {
  'use strict';
  if (W.__UZMED_PRO_RETURN_FIX_V2__ || W.__UZMED_PRO_RETURN_FIX_V1__) return;
  W.__UZMED_PRO_RETURN_FIX_V2__ = true; W.__UZMED_PRO_RETURN_FIX_V1__ = true;

  var isBilling = /\/uzmed-pro-billing\//.test(location.pathname);
  var STUCK = 'tayyorlanmoqda';

  if (!isBilling) {
    // asosiy ilova: ochiq PRO oynasini yangilash
    W.addEventListener('pageshow', function (e) {
      if (!e.persisted) return;
      var s = D.getElementById('uzmedProSheet');
      var f = s && s.querySelector('iframe');
      if (f) { try { f.src = f.getAttribute('src'); } catch (_) {} }
    });

    // PRO oynasidagi alohida yopish (X) tugmasi olib tashlandi: chiqish uchun "Asosiy sahifa" bor.
    return;

  }

  // ---- PRO to'lov sahifasi ----
  function stuck() {
    var t = D.getElementById('payText'), b = D.getElementById('pay');
    return !!(t && b && b.disabled && t.textContent.indexOf(STUCK) !== -1);
  }
  var reloading = false;
  function reload() { if (reloading) return; reloading = true; try { location.reload(); } catch (_) {} }
  W.addEventListener('pageshow', function (e) { if (e.persisted) reload(); });
  var hiddenAt = 0;
  D.addEventListener('visibilitychange', function () {
    if (D.visibilityState === 'hidden') { hiddenAt = Date.now(); return; }
    if (hiddenAt && stuck()) reload();
  });

  // F1: ichki oynada Escape — asosiy ilovaga yopish xabari (passiv, faqat bir xil manba)
  D.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' && e.key !== 'Esc') return;
    try {
      if (W.self !== W.top && W.parent.location.origin === location.origin) W.parent.postMessage({ type: 'uzmed-pro-close' }, location.origin);
    } catch (_) {}
  }, { passive: true });

  // "Asosiy sahifa" zaxira yo'li (ichki oyna qotib qolsa)
  D.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a.back') : null;
    if (!a) return;
    var top = null;
    try { if (W.self !== W.top && W.parent.location.origin === location.origin) top = W.top; } catch (_) { top = null; }
    if (!top) return;
    setTimeout(function () {
      try {
        var sheet = W.parent.document.getElementById('uzmedProSheet');
        if (sheet && sheet.isConnected && sheet.classList.contains('open')) top.location.assign('/');
      } catch (_) { try { top.location.assign('/'); } catch (__) {} }
    }, 700);
  }, { passive: true, capture: true });
})(window, document);
