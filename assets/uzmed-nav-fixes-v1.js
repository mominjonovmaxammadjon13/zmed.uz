/* ============================================================================
   UZMED · Navigatsiya tuzatishlari v1  (uzmed-nav-fixes-v1)
   ----------------------------------------------------------------------------
   Tugmalarni avtomatik tekshiruvda topilgan xatolar:
   1) Yon menyudagi "Shifokor qabuli" bosilganda qabul ochilardi, lekin yon
      menyu YOPILMASDI — telefonda qabul ekrani menyu ostida qolib ketardi.
   2) "Shifokor qabuli" va "Bemorlarim" ochiq bo'lsa ham sarlavhada
      "Asosiy menyu" yozuvi qolardi.
   Additive; o'chirish uchun index.html dagi bitta qatorni olib tashlang.
   ========================================================================== */
(function (W, D) {
  'use strict';
  if (W.__UZMED_NAV_FIXES_V1__) return;
  W.__UZMED_NAV_FIXES_V1__ = true;

  function vis(e) {
    if (!e || !e.isConnected) return false;
    var r = e.getBoundingClientRect(); if (!r.width || !r.height) return false;
    var s = W.getComputedStyle(e); return s.display !== 'none' && s.visibility !== 'hidden';
  }
  function closeSidebar() {
    try { if (W.UZMEDNavigation && typeof W.UZMEDNavigation.close === 'function') W.UZMEDNavigation.close(); } catch (e) {}
    D.documentElement.classList.remove('unh-menu-open');
  }

  /* 1) Qo'shimcha (addon) menyu tugmalari bosilgach — yon menyuni yopish */
  D.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('#uzmedSidebar #uzmedNavQabul20261023') : null;
    if (!b) return;
    W.setTimeout(closeSidebar, 60);
  }, false);

  /* 3) Protokollar bo'limidagi "Derma atlasi" tugmasi oddiy Chat'ni ochardi —
        endi Dermatologiya bo'limini ochadi (yon menyudagi bilan bir xil). */
  W.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('#umHome button') : null;
    if (!b || !/^\s*Derma atlasi/.test(b.textContent || '')) return;
    var nav = W.UZMEDNavigation;
    if (!nav || typeof nav.activate !== 'function') return;
    e.stopImmediatePropagation(); e.preventDefault();
    try { nav.activate('derma'); } catch (err) {}
  }, true);

  /* 2) Qabul ekranlarida to'g'ri sarlavha */
  var TITLES = [['uzQabulRegistry', 'Bemorlarim'], ['uzQabulEntry', 'Shifokor qabuli']];
  function heading() {
    var h = D.querySelector('#uzmedWorkspaceHeader .uxn-heading-section'); if (!h) return;
    for (var i = 0; i < TITLES.length; i++) {
      var sc = D.getElementById(TITLES[i][0]);
      if (sc && sc.classList.contains('active') && vis(sc)) {
        if (h.textContent !== TITLES[i][1]) { h.dataset.uznfPrev = h.textContent; h.textContent = TITLES[i][1]; }
        return;
      }
    }
  }
  var pending = false;
  function schedule() { if (pending) return; pending = true; W.requestAnimationFrame(function () { pending = false; heading(); }); }
  /* UZMED bundleri documentElement ni almashtiradi — kuzatuvchi eski tugunda
     qolib ketmasligi uchun ulanishni vaqti-vaqti bilan tekshiramiz (yengil). */
  var hostObs = null, hostEl = null, hdObs = null, hdEl = null;
  function attach() {
    var host = D.querySelector('.screens'), hd = D.getElementById('uzmedWorkspaceHeader');
    if (typeof MutationObserver !== 'function') return;
    if (host && host !== hostEl) {
      if (hostObs) hostObs.disconnect();
      hostEl = host; hostObs = new MutationObserver(schedule);
      hostObs.observe(host, { subtree: true, attributes: true, attributeFilter: ['class'], childList: true });
      schedule();
    }
    if (hd && hd !== hdEl) {
      if (hdObs) hdObs.disconnect();
      hdEl = hd; hdObs = new MutationObserver(schedule);
      hdObs.observe(hd, { subtree: true, childList: true, characterData: true });
      schedule();
    }
  }
  var n = 0;
  (function loop() {
    try { attach(); } catch (e) {}
    W.setTimeout(loop, ++n < 40 ? 500 : 4000);
  })();
})(window, document);
