/* UZMED PRO: to'lovdan qaytish tuzatishi v2 (2026-12-06). v1 + (C10) PRO oynasida iframe'dan tashqarida
 *   yumaloq "Yopish" (X) tugmasi — iframe qotsa ham chiqish mumkin; (F1) iframe ichida Escape bosilsa oyna yopiladi.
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

    // C10: sheet ichida, iframe ustida yopish tugmasi (iframe qotsa ham ishlaydi)
    var CSS = '#uzmedProClose{position:absolute;z-index:3;top:calc(env(safe-area-inset-top,0px) + 60px);right:calc(env(safe-area-inset-right,0px) + 10px);' +
      'width:44px;height:44px;margin:0;padding:0;border-radius:50%;display:grid;place-items:center;cursor:pointer;' +
      'background:rgba(13,21,35,.92);border:1px solid rgba(246,210,122,.45);color:#F3F8F9;' +
      'box-shadow:0 0 0 4px rgba(246,210,122,.10),0 6px 18px rgba(0,0,0,.35);-webkit-tap-highlight-color:transparent;font:inherit}' +
      '#uzmedProClose svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}' +
      '#uzmedProClose:active{background:rgba(23,34,52,.96)}' +
      '#uzmedProClose:focus-visible{outline:2px solid #F6D27A;outline-offset:3px}';
    function addClose() {
      var s = D.getElementById('uzmedProSheet');
      if (!s || s.querySelector('#uzmedProClose')) return;
      if (!D.getElementById('uzmedProCloseCss')) {
        var c = D.createElement('style'); c.id = 'uzmedProCloseCss'; c.textContent = CSS; (D.head || D.documentElement).appendChild(c);
      }
      var b = D.createElement('button');
      b.type = 'button'; b.id = 'uzmedProClose'; b.setAttribute('aria-label', 'Yopish'); b.title = 'Yopish';
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
      b.addEventListener('click', function () {
        try { W.postMessage({ type: 'uzmed-pro-close' }, location.origin); } catch (_) {}
      });
      s.appendChild(b);
    }
    // bundler <body> ni almashtirishi mumkin — kuzatuvchi doim joriy body'ga ulanadi (faqat childList, subtree yo'q)
    var bObs = null, bEl = null, rObs = null, rEl = null;
    function attach() {
      var root = D.documentElement, body = D.body;
      if (root && root !== rEl) {
        if (rObs) rObs.disconnect();
        rEl = root; rObs = new MutationObserver(attach); rObs.observe(root, { childList: true });
      }
      if (body && body !== bEl) {
        if (bObs) bObs.disconnect();
        bEl = body;
        bObs = new MutationObserver(function (list) {
          for (var i = 0; i < list.length; i++) {
            var a = list[i].addedNodes;
            for (var j = 0; j < a.length; j++) if (a[j].id === 'uzmedProSheet') { addClose(); return; }
          }
        });
        bObs.observe(body, { childList: true });
      }
      addClose();
    }
    try { new MutationObserver(attach).observe(D, { childList: true }); } catch (_) {}
    attach();
    D.addEventListener('DOMContentLoaded', attach, { once: true });
    W.addEventListener('load', attach, { once: true });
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
