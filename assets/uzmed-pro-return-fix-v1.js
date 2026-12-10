/* UZMED PRO: to'lovdan qaytish tuzatishi v1 (2026-12-06). Additive, mavjud kodga tegmaydi.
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
  if (W.__UZMED_PRO_RETURN_FIX_V1__) return;
  W.__UZMED_PRO_RETURN_FIX_V1__ = true;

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
