/* ============================================================================
   UZMED · Navigatsiya tuzatishlari v1  (uzmed-nav-fixes-v1)
   ----------------------------------------------------------------------------
   Tugmalarni avtomatik tekshiruvda topilgan xatolar:
   1) Yon menyudagi "Shifokor qabuli" bosilganda qabul ochilardi, lekin yon
      menyu YOPILMASDI — telefonda qabul ekrani menyu ostida qolib ketardi.
   2) "Shifokor qabuli" va "Bemorlarim" ochiq bo'lsa ham sarlavhada
      "Asosiy menyu" yozuvi qolardi.
   3) Protokollardagi "Derma atlasi" Chat'ni ochardi.
   4) Aqlli qidiruv, DICOM ko'ruvchi, Dozalash jadvali menyuda yo'q edi —
      yon menyuga qo'shildi (protokollar bo'limidan olib tashlandi).
   5) Eski MKB ro'yxati sarlavhasida HTML kod ko'rinib qolardi.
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

  /* 4) Protokollar ichida yashiringan, lekin menyuda YO'Q bo'lgan bo'limlar
        yon menyuga ("Klinik ma'lumotnoma") qo'shiladi. Tugma asl elementni
        bosadi — funksiya o'zgarmaydi. */
  var ADDONS = [
    { id: 'uzmedNavSmartSearch', label: 'Aqlli qidiruv', target: '#assosi-screen .uss-card',
      icon: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/><path d="M8.5 11h5M11 8.5v5"/>' },
    { id: 'uzmedNavDicom', label: 'DICOM ko‘ruvchi', target: '#assosi-screen .udv-card',
      icon: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M8 12h8"/>' },
    { id: 'uzmedNavDoseTable', label: 'Dozalash jadvali', target: '#assosi-screen .cat-item[onclick*="doza-screen"]',
      icon: '<path d="m18 3 3 3M16.5 4.5l3 3M19 6 9 16l-3-3L16 3M7.5 14.5 3 19M11 8l2 2M8 11l2 2"/>' }
  ];
  function addons() {
    var sb = D.getElementById('uzmedSidebar'); if (!sb) return;
    var anchor = null;
    Array.prototype.some.call(sb.querySelectorAll('.uxn-nav-button'), function (b) {
      var l = b.querySelector('.uxn-nav-label');
      if (l && /^Tashxis va protokollar$/.test(l.textContent.trim())) { anchor = b; return true; }
      return false;
    });
    if (!anchor) return;
    var prev = anchor;
    ADDONS.forEach(function (a) {
      if (!D.querySelector(a.target)) return;
      var b = D.getElementById(a.id);
      if (!b) {
        b = D.createElement('button'); b.type = 'button'; b.id = a.id;
        b.className = 'uxn-nav-button uzmed-nav-addon';
        b.title = a.label; b.setAttribute('aria-label', a.label);
        b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + a.icon + '</svg><span class="uxn-nav-label"></span>';
        b.querySelector('.uxn-nav-label').textContent = a.label;
        b.addEventListener('click', function () {
          var t = D.querySelector(a.target);
          closeSidebar();
          if (t) W.setTimeout(function () { try { t.click(); } catch (e) {} }, 80);
        });
      }
      if (prev.nextElementSibling !== b) prev.after(b);
      prev = b;
    });
  }

  /* 5) Eski MKB ro'yxati sarlavhasida ikonka HTML matn bo'lib chiqardi
        ("<i class=uzi119></i> Urtikaria va Eritema") — faqat nom qoladi. */
  function fixCatTitle() {
    var f = W.showCatScreen;
    if (typeof f !== 'function' || f.__uznf) return;
    var w = function (key, icon, title) {
      var r = f.apply(this, arguments);
      try {
        var t = D.getElementById('catScreenTitle');
        if (t && title) t.textContent = String(title).replace(/<[^>]*>/g, '').trim();
      } catch (e) {}
      return r;
    };
    w.__uznf = true;
    W.showCatScreen = w;
  }

  /* 2) Qabul ekranlarida to'g'ri sarlavha */
  var TITLES = [['uzQabulRegistry', 'Bemorlarim'], ['uzQabulEntry', 'Shifokor qabuli'],
    ['doza-screen', 'Dozalash jadvali'], ['cat-screen', 'Allergologiya · MKB kodlari']];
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
    try { attach(); addons(); fixCatTitle(); } catch (e) {}
    W.setTimeout(loop, ++n < 40 ? 500 : 4000);
  })();
})(window, document);
