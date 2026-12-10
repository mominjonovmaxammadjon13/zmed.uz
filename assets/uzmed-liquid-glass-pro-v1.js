/* UZMED Liquid Glass PRO v1 — faqat PRO va Admin akkauntlar uchun vizual qatlam.
 * Oddiy foydalanuvchida HECH NARSA o'zgarmaydi (modul uxlab turadi).
 * Qoidalar: mavjud HTML/JS/handlerlarga tegilmaydi; faqat data-atribut + CSS + passiv animatsiya.
 * Funksiyalar buzilmaydi: preventDefault/stopPropagation ishlatilmaydi, listenerlar passive.
 * O'chirish: localStorage.uzmed_liquid_glass = 'off'.
 */
(function (W, D) {
  'use strict';
  if (W.__UZMED_LIQUID_GLASS_PRO_V1__) return;
  W.__UZMED_LIQUID_GLASS_PRO_V1__ = true;

  var NS = W.UZMEDLiquidGlassPro = { version: '1.0.0', active: false };
  var ATTR = 'data-uzm-lg';
  var TONE = 'data-uzm-lg-tone';
  var CACHE_KEY = 'uzmed_lg_state_v1';
  var CACHE_TTL = 3 * 24 * 3600 * 1000;      // boshqa sahifalarda PRO holati keshi
  var SCAN_CHUNK = 260;                       // bir idle bo'lakda tekshiriladigan element soni
  var LIST_STAGGER = 26;                      // kirish animatsiyasi qadami (ms)
  var MAX_ENTER = 14;

  /* ---------- muhit ---------- */
  var UA = navigator.userAgent || '';
  var isIOS = /iPad|iPhone|iPod/.test(UA) || (/Macintosh/.test(UA) && 'ontouchend' in D);
  var isChromium = /Chrome\/|Chromium\//.test(UA) && !isIOS && !/Edg\/1[0-7]\d\./.test(UA);
  var lowEnd = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) &&
               (navigator.deviceMemory && navigator.deviceMemory <= 2);
  var reduceMotion = false;
  try { reduceMotion = W.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (_) {}
  var canRefract = isChromium && !lowEnd;
  var canWAAPI = !!(D.documentElement && D.documentElement.animate);

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (_) { return null; } }
  function userOff() { return store('uzmed_liquid_glass') === 'off'; }
  function localPreview() {
    var h = location.hostname;
    return (h === '127.0.0.1' || h === 'localhost') && /[?&]uzm_lg=1/.test(location.search);
  }

  /* ---------- PRO / Admin holati (faqat o'qiladi) ---------- */
  function authUid() {
    try { var st = W.UZMEDAuth && W.UZMEDAuth.getState && W.UZMEDAuth.getState(); return st && st.loggedIn && st.user ? String(st.user.id || '') : ''; } catch (_) { return ''; }
  }
  // true / false = aniq; null = hali noma'lum
  function liveProState() {
    var B = W.UZMEDAIBackendV5, p = B && B.pro;
    var flash = W.UZMEDPremiumFlash && W.UZMEDPremiumFlash.allowed === true;
    if (flash) return true;
    if (p && p.loaded && !p.error) return !!(p.is_pro || p.admin);
    if (W.UZMEDAuth && W.UZMEDAuth.getState) {
      try { var st = W.UZMEDAuth.getState(); if (st && st.loggedIn === false) return false; } catch (_) {}
    }
    return null;
  }
  function cachedProState() {
    try {
      var c = JSON.parse(store(CACHE_KEY) || 'null');
      if (!c || (Date.now() - c.t) > CACHE_TTL) return false;
      var uid = authUid();
      if (uid && c.uid && uid !== c.uid) return false;
      return !!c.on;
    } catch (_) { return false; }
  }
  function decide() {
    if (userOff()) return false;
    if (localPreview()) return true;
    var live = liveProState();
    if (live !== null) {
      try { localStorage.setItem(CACHE_KEY, JSON.stringify({ on: live, uid: authUid(), t: Date.now() })); } catch (_) {}
      return live;
    }
    return cachedProState();
  }

  /* ---------- displacement xaritalari (refraksiya) ---------- */
  function makeMap(w, h, radius, rim) {
    var c = D.createElement('canvas'); c.width = w; c.height = h;
    var x = c.getContext('2d'), img = x.createImageData(w, h), d = img.data;
    for (var j = 0; j < h; j++) {
      for (var i = 0; i < w; i++) {
        // yumaloq to'rtburchak chetigacha masofa (SDF)
        var px = i + 0.5 - w / 2, py = j + 0.5 - h / 2;
        var qx = Math.abs(px) - (w / 2 - radius), qy = Math.abs(py) - (h / 2 - radius);
        var ox = Math.max(qx, 0), oy = Math.max(qy, 0);
        var sd = Math.sqrt(ox * ox + oy * oy) + Math.min(Math.max(qx, qy), 0) - radius; // <0 ichkari
        var depth = Math.min(Math.max(-sd / rim, 0), 1);           // 0 chet .. 1 ichkari
        var k = Math.pow(1 - depth, 2.2);                           // chetga yaqin kuchli
        // normal yo'nalishi: markazga qarab (linza effekti)
        var nx, ny;
        if (qx > 0 && qy > 0) { var L = Math.sqrt(ox * ox + oy * oy) || 1; nx = ox / L * (px < 0 ? -1 : 1); ny = oy / L * (py < 0 ? -1 : 1); }
        else if (qx > qy) { nx = px < 0 ? -1 : 1; ny = 0; }
        else { nx = 0; ny = py < 0 ? -1 : 1; }
        var o = (j * w + i) * 4;
        d[o] = 128 - nx * k * 127; d[o + 1] = 128 - ny * k * 127; d[o + 2] = 128; d[o + 3] = 255;
      }
    }
    x.putImageData(img, 0, 0);
    return c.toDataURL('image/png');
  }
  function filterDef(id, map, scale) {
    // RGB dispersiya: har kanal biroz boshqa kuch bilan sinadi
    return '<filter id="' + id + '" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">' +
      '<feImage href="' + map + '" x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="m"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="m" scale="' + scale + '" xChannelSelector="R" yChannelSelector="G" result="dR"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="m" scale="' + (scale * 0.86) + '" xChannelSelector="R" yChannelSelector="G" result="dG"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="m" scale="' + (scale * 0.72) + '" xChannelSelector="R" yChannelSelector="G" result="dB"/>' +
      '<feColorMatrix in="dR" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r"/>' +
      '<feColorMatrix in="dG" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g"/>' +
      '<feColorMatrix in="dB" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b"/>' +
      '<feBlend in="r" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="b" mode="screen"/>' +
      '</filter>';
  }
  var svgHost = null;
  function mountFilters() {
    if (!canRefract || D.getElementById('uzm-lg-svg')) return;
    try {
      var pill = makeMap(256, 64, 32, 22), card = makeMap(240, 150, 26, 30), bar = makeMap(320, 64, 22, 18);
      svgHost = D.createElement('div');
      svgHost.id = 'uzm-lg-svg';
      svgHost.setAttribute('aria-hidden', 'true');
      svgHost.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
      // innerHTML faqat ichki statik shablon (foydalanuvchi ma'lumoti yo'q)
      svgHost.innerHTML = '<svg width="0" height="0" xmlns="http://www.w3.org/2000/svg"><defs>' +
        filterDef('uzm-lg-f-pill', pill, 26) + filterDef('uzm-lg-f-card', card, 34) + filterDef('uzm-lg-f-bar', bar, 22) +
        '</defs></svg>';
      D.body.appendChild(svgHost);
    } catch (e) { canRefract = false; }
  }

  /* ---------- CSS ---------- */
  function css() {
    var R = canRefract;
    var blurPill = (R ? 'url(#uzm-lg-f-pill) ' : '') + 'blur(10px) saturate(1.7) brightness(1.04)';
    var blurBar = (R ? 'url(#uzm-lg-f-bar) ' : '') + 'blur(18px) saturate(1.8)';
    var blurSheet = (R ? 'url(#uzm-lg-f-card) ' : '') + 'blur(22px) saturate(1.7)';
    var spec = 'radial-gradient(120% 90% at var(--uzm-lx,28%) var(--uzm-ly,0%), var(--lg-spec) 0%, transparent 46%)';
    var sheen = 'linear-gradient(155deg, var(--lg-sheen) 0%, transparent 38%, transparent 72%, var(--lg-sheen2) 100%)';
    var P = 'html.uzm-lg:not(#uzm-x1):not(#uzm-x2):not(#uzm-x3):not(#uzm-x4)';
    return '' +
'html.uzm-lg{--lg-ease:cubic-bezier(.2,.9,.25,1.25)}' +
P + ' [' + TONE + '=l]{--lg-fill:rgba(255,255,255,.52);--lg-fill2:rgba(255,255,255,.30);--lg-edge:rgba(255,255,255,.75);--lg-hi:rgba(255,255,255,.95);--lg-lo:rgba(20,60,80,.10);--lg-spec:rgba(255,255,255,.85);--lg-sheen:rgba(255,255,255,.55);--lg-sheen2:rgba(160,220,255,.18);--lg-shadow:rgba(20,50,80,.14);--lg-ring:rgba(255,255,255,.55)}' +
P + ' [' + TONE + '=d]{--lg-fill:rgba(255,255,255,.075);--lg-fill2:rgba(255,255,255,.045);--lg-edge:rgba(255,255,255,.16);--lg-hi:rgba(255,255,255,.32);--lg-lo:rgba(0,0,0,.35);--lg-spec:rgba(255,255,255,.20);--lg-sheen:rgba(255,255,255,.12);--lg-sheen2:rgba(120,200,255,.10);--lg-shadow:rgba(0,0,0,.38);--lg-ring:rgba(255,255,255,.10)}' +
/* fon: ipak lentalar */
'#uzm-lg-bg{position:fixed;inset:-12vmax;z-index:-1;pointer-events:none;overflow:hidden;contain:strict}' +
'#uzm-lg-bg i{position:absolute;display:block;border-radius:50%;filter:blur(40px);will-change:transform;opacity:.95}' +
'#uzm-lg-bg .a{width:70vmax;height:38vmax;left:-6vmax;top:8vmax;background:linear-gradient(115deg,var(--bg1),transparent 70%);transform:rotate(-18deg);animation:uzmLgA 34s ease-in-out infinite alternate}' +
'#uzm-lg-bg .b{width:76vmax;height:34vmax;right:-14vmax;top:40vmax;background:linear-gradient(250deg,var(--bg2),transparent 72%);transform:rotate(14deg);animation:uzmLgB 41s ease-in-out infinite alternate}' +
'#uzm-lg-bg .c{width:60vmax;height:30vmax;left:10vmax;bottom:-4vmax;background:linear-gradient(60deg,var(--bg3),transparent 70%);transform:rotate(-8deg);animation:uzmLgC 47s ease-in-out infinite alternate}' +
'#uzm-lg-bg .s{inset:0;border-radius:0;filter:none;opacity:var(--silk-o);background:repeating-linear-gradient(118deg,transparent 0 46px,var(--silk) 60px,transparent 92px);animation:uzmLgS 60s linear infinite}' +
'@keyframes uzmLgA{to{transform:translate3d(8vmax,6vmax,0) rotate(-6deg) scale(1.12)}}' +
'@keyframes uzmLgB{to{transform:translate3d(-10vmax,-8vmax,0) rotate(24deg) scale(1.08)}}' +
'@keyframes uzmLgC{to{transform:translate3d(6vmax,-10vmax,0) rotate(6deg) scale(1.15)}}' +
'@keyframes uzmLgS{to{transform:translate3d(-184px,0,0)}}' +
'html.uzm-lg.uzm-lg-dark:not(#uzm-x1):not(#uzm-x2):not(#uzm-x3):not(#uzm-x4){background:#070b14!important;--bg1:#2563eb;--bg2:#e11d48;--bg3:#14b8a6;--silk:rgba(255,255,255,.05);--silk-o:1}' +
'html.uzm-lg.uzm-lg-light:not(#uzm-x1):not(#uzm-x2):not(#uzm-x3):not(#uzm-x4){background:#eef3f8!important;--bg1:#7fb6ff;--bg2:#ff9fb0;--bg3:#4fe3cf;--silk:rgba(255,255,255,.4);--silk-o:.85}' +
P + ' body{background:transparent!important}' +
P + ' [' + ATTR + '=clear]{background:transparent!important}' +
/* oddiy kartalar: shaffof shisha (blur yo'q — tez) */
P + ' [' + ATTR + '=card]{background:' + spec + ',' + sheen + ',var(--uzm-obg,var(--lg-fill))!important;box-shadow:inset 0 1px 0 var(--lg-hi),inset 0 -1px 0 var(--lg-lo),inset 0 0 0 1px var(--lg-ring),0 10px 30px -12px var(--lg-shadow)!important}' +
/* tugma va chiplar: haqiqiy refraksiya */
P + ' [' + ATTR + '=pill]{background:' + spec + ',' + sheen + ',var(--uzm-obg,var(--lg-fill2))!important;-webkit-backdrop-filter:blur(10px) saturate(1.7);backdrop-filter:' + blurPill + ';box-shadow:inset 0 1px 0 var(--lg-hi),inset 0 -1px 1px var(--lg-lo),inset 0 0 0 1px var(--lg-ring),inset 0 0 12px rgba(255,255,255,.08),0 6px 18px -8px var(--lg-shadow)!important}' +
/* yuqori/pastki panellar va modal oynalar */
P + ' [' + ATTR + '=bar]{background:' + sheen + ',var(--uzm-obg,var(--lg-fill2))!important;-webkit-backdrop-filter:blur(18px) saturate(1.8);backdrop-filter:' + blurBar + '!important;box-shadow:inset 0 -1px 0 var(--lg-edge),0 8px 26px -14px var(--lg-shadow)!important}' +
P + ' [' + ATTR + '=sheet]{background:' + spec + ',' + sheen + ',var(--uzm-obg,var(--lg-fill))!important;-webkit-backdrop-filter:blur(22px) saturate(1.7);backdrop-filter:' + blurSheet + '!important;box-shadow:inset 0 1px 0 var(--lg-hi),inset 0 0 0 1px var(--lg-ring),inset 0 -1px 0 var(--lg-lo),0 24px 60px -20px var(--lg-shadow)!important}' +
/* kiritish maydonlari (fokus rangi saqlanadi) */
P + ' [' + ATTR + '=field]:not(:focus){background:var(--uzm-obg,var(--lg-fill2))!important;box-shadow:inset 0 1px 2px var(--lg-lo),inset 0 -1px 0 var(--lg-hi)!important}' +
P + ' [' + ATTR + '=field]:focus{background:var(--uzm-obg,var(--lg-fill))!important}' +
/* rangli (aksent) tugmalar: rangi saqlanadi, faqat shisha qirra va yaltiroq */
P + ' [' + ATTR + '=accent]{box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 -2px 6px rgba(0,0,0,.18),inset 0 0 0 1px rgba(255,255,255,.18),0 10px 24px -10px rgba(0,0,0,.35)!important;background-image:radial-gradient(120% 90% at var(--uzm-lx,30%) var(--uzm-ly,0%),rgba(255,255,255,.38),transparent 48%),linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,0) 52%)' + '}' +
P + ' [' + ATTR + '=accent][data-uzm-lg-gi]{background-image:radial-gradient(120% 90% at var(--uzm-lx,30%) var(--uzm-ly,0%),rgba(255,255,255,.38),transparent 48%),linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,0) 52%),var(--uzm-lg-gi)!important}' +
P + ' [' + ATTR + ']{transition:box-shadow .35s ease,border-color .35s ease}' +
'@media (prefers-reduced-motion:reduce){#uzm-lg-bg i{animation:none!important}}';
  }

  /* ---------- tasniflash ---------- */
  var PORTRAIT = 'img.unh-doctor,img[src*="doctor-source"]';
  var SKIP_TAGS = { SVG: 1, IMG: 1, CANVAS: 1, VIDEO: 1, IFRAME: 1, PATH: 1, SCRIPT: 1, STYLE: 1, LINK: 1, META: 1, HTML: 1, BODY: 1, HEAD: 1, CODE: 1, PRE: 1, OPTION: 1, BR: 1, HR: 1 };
  var FIELD_TYPES = /^(text|search|email|password|number|tel|url|date|time|datetime-local|)$/;
  function parseRGBA(s) {
    var m = /rgba?\(([^)]+)\)/.exec(s || ''); if (!m) return null;
    var p = m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  }
  function lum(c) { return (0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b) / 255; }
  function sat(c) {
    var r = c.r / 255, g = c.g / 255, b = c.b / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
    if (mx - mn < 0.2) return 0;                // xira/neytral (to'q ko'k fon ham) — aksent emas
    return (mx - mn) / (1 - Math.abs(2 * l - 1));
  }
  function isInteractive(el, cs) {
    var t = el.tagName;
    return t === 'BUTTON' || t === 'A' || t === 'SUMMARY' || el.getAttribute('role') === 'button' || el.getAttribute('role') === 'tab' || cs.cursor === 'pointer' || el.hasAttribute('onclick');
  }
  var vw = 0, vh = 0;
  function classify(el) {
    if (SKIP_TAGS[el.tagName] || el.namespaceURI !== 'http://www.w3.org/1999/xhtml') return null;
    if (el.id && el.id.indexOf('uzm-lg') === 0) return null;
    if (el.closest('[data-uzm-lg-skip],[contenteditable="true"],#uzm-lg-bg')) return null;
    if (el.offsetHeight < W.innerHeight * 0.55 && el.querySelector && el.querySelector(PORTRAIT)) return null;   // shifokor portreti bor blok asl holida (sifat va chetlar saqlanadi)
    var cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return null;
    var w = el.offsetWidth, h = el.offsetHeight;
    if (w < 28 || h < 22) return null;
    var bg = parseRGBA(cs.backgroundColor), gi = cs.backgroundImage, hasGrad = gi && gi !== 'none' && gi.indexOf('gradient') >= 0, hasImg = gi && gi.indexOf('url(') >= 0;
    if (hasImg) return null;                                     // rasmli fonlarga tegilmaydi
    var hasBg = (bg && bg.a > 0.04) || hasGrad;
    if (!hasBg) return null;
    var r = Math.max(parseFloat(cs.borderTopLeftRadius) || 0, parseFloat(cs.borderBottomRightRadius) || 0);
    var pos = cs.position;
    var c = bg && bg.a > 0.04 ? bg : { r: 128, g: 128, b: 128, a: 1 };
    var tone = lum(c) > 0.55 ? 'l' : 'd';
    var saturated = (bg && bg.a > 0.3 && sat(c) > 0.42 && lum(c) > 0.08 && lum(c) < 0.9) || hasGrad;

    // butun ekranni egallagan oddiy konteyner — shaffof (orqa fon ko'rinsin)
    if (!saturated && !hasGrad && bg && bg.a >= 0.9 && w >= vw * 0.92 && h >= vh * 0.55 && r < 14) return { k: 'clear', tone: tone };
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') {
      if (el.tagName === 'INPUT' && !FIELD_TYPES.test(el.type || '')) return null;
      return { k: 'field', tone: tone, c: c };
    }
    // fixed/sticky panel (header, bottom-nav)
    if ((pos === 'fixed' || pos === 'sticky') && w >= vw * 0.85 && h <= 120 && !saturated) return { k: 'bar', tone: tone, c: c };
    if (r < 8) return null;
    var inter = isInteractive(el, cs);
    if (saturated) return inter || h <= 72 ? { k: 'accent', tone: tone, grad: hasGrad ? gi : '' } : null;
    if ((pos === 'fixed' || pos === 'absolute') && w >= 220 && h >= 160) return { k: 'sheet', tone: tone, c: c };
    if (inter && h <= 56 && w <= 280) return { k: 'pill', tone: tone, c: c };   // haqiqiy refraksiya faqat kichik tugma/chiplarda (tezlik)
    return { k: 'card', tone: tone, c: c };
  }
  var ALPHA = { card: [0.58, 0.46], pill: [0.5, 0.4], bar: [0.62, 0.52], sheet: [0.72, 0.62], field: [0.6, 0.5] };
  function unmark(el) {
    el.removeAttribute(ATTR); el.removeAttribute(TONE); el.removeAttribute('data-uzm-lg-gi'); el.removeAttribute('data-uzm-lg-b');
    el.style.removeProperty('--uzm-lg-gi'); el.style.removeProperty('--uzm-obg');
  }
  function mark(el) {
    var res = classify(el);
    if (!res) { if (el.hasAttribute(ATTR)) unmark(el); return; }
    el.setAttribute(ATTR, res.k); el.setAttribute(TONE, res.tone);
    var A = ALPHA[res.k];
    if (A && res.c) {
      var a = Math.min(res.c.a, 1) * (res.tone === 'l' ? A[0] : A[1]);
      el.style.setProperty('--uzm-obg', 'rgba(' + Math.round(res.c.r) + ',' + Math.round(res.c.g) + ',' + Math.round(res.c.b) + ',' + a.toFixed(3) + ')');
    }
    if (res.k === 'accent' && res.grad) { el.setAttribute('data-uzm-lg-gi', ''); el.style.setProperty('--uzm-lg-gi', res.grad); }
  }
  // tasniflashdan oldin o'z override'imizni olib tashlab, asl uslubni o'qish
  function remark(el) { if (el.hasAttribute(ATTR)) unmark(el); mark(el); }

  /* ---------- skaner (idle, bo'laklab) ---------- */
  var queue = [], scheduled = false;
  var idle = W.requestIdleCallback || function (cb) { return setTimeout(function () { cb({ timeRemaining: function () { return 8; } }); }, 16); };
  function enqueue(root) {
    if (!root || root.nodeType !== 1) return;
    queue.push(root);
    if (!scheduled) { scheduled = true; idle(drain, { timeout: 400 }); }
  }
  function drain(dl) {
    scheduled = false;
    if (!NS.active) { queue.length = 0; return; }
    vw = W.innerWidth; vh = W.innerHeight;
    var n = 0;
    while (queue.length && n < SCAN_CHUNK) {
      var root = queue.shift();
      if (!root.isConnected) continue;
      if (root.offsetParent === null && getComputedStyle(root).position !== 'fixed' && root !== D.body) continue; // yashirin ekranlar keyin
      mark(root); n++;
      var kids = root.children;
      for (var i = 0; i < kids.length; i++) queue.push(kids[i]);
      if (dl && dl.timeRemaining && dl.timeRemaining() < 2) break;
    }
    if (queue.length) { scheduled = true; idle(drain, { timeout: 400 }); }
  }

  /* ---------- kuzatuvchi (yangi ekran / holat o'zgarishi) ---------- */
  var mo = null, pending = [], moTimer = 0;
  function stripVars(v) { return String(v || '').replace(/--uzm-[\w-]+\s*:[^;]*;?/g, '').trim(); }
  function onMut(list) {
    for (var i = 0; i < list.length; i++) {
      var m = list[i], t = m.target;
      if (m.type === 'childList') { for (var j = 0; j < m.addedNodes.length; j++) if (m.addedNodes[j].nodeType === 1) pending.push(m.addedNodes[j]); }
      else if (t.nodeType === 1 && !(t.id && t.id.indexOf('uzm-lg') === 0)) {
        if (m.attributeName === 'style' && stripVars(m.oldValue) === stripVars(t.getAttribute('style'))) continue;
        if (m.attributeName === ATTR || m.attributeName === TONE) continue;
        if (t === D.body && m.attributeName === 'class') { themeCheck(); continue; }
        pending.push(t);
        if (/\bactive\b|\bshow\b|\bopen\b/.test(t.className || '') && t.classList && (t.classList.contains('screen') || t.getAttribute('role') === 'dialog')) enterAnim(t);
      }
    }
    if (!moTimer) moTimer = setTimeout(flush, 90);
  }
  function flush() {
    moTimer = 0;
    var batch = pending.splice(0, pending.length), seen = [];
    for (var i = 0; i < batch.length; i++) {
      var el = batch[i];
      if (seen.indexOf(el) >= 0 || !el.isConnected) continue; seen.push(el);
      if (el.hasAttribute(ATTR)) remark(el); else enqueue(el);
    }
  }
  function observe() {
    if (mo) mo.disconnect();
    mo = new MutationObserver(onMut);
    mo.observe(D.body, { childList: true, subtree: true, attributes: true, attributeOldValue: true, attributeFilter: ['class', 'style', 'open', 'aria-selected', 'aria-pressed', 'aria-expanded', 'hidden'] });
  }

  /* ---------- harakat (WAAPI, composite:add — mavjud transform saqlanadi) ---------- */
  var SPRING = [
    { transform: 'scale(.955, .94)' }, { transform: 'scale(1.035, 1.045)', offset: 0.38 },
    { transform: 'scale(.99, .985)', offset: 0.68 }, { transform: 'scale(1.004, 1.006)', offset: 0.86 }, { transform: 'scale(1,1)' }
  ];
  var pressed = null, pressAnim = null;
  function glassTarget(e) {
    var t = e.target && e.target.closest ? e.target.closest('[' + ATTR + '=pill],[' + ATTR + '=accent],[' + ATTR + '=card]') : null;
    return t;
  }
  function onDown(e) {
    if (!NS.active || reduceMotion || !canWAAPI) return;
    if (e.button > 0) return;
    var t = glassTarget(e); if (!t) return;
    if (t.getAttribute(ATTR) === 'card' && !isInteractive(t, getComputedStyle(t))) return;
    if (t.querySelector(PORTRAIT)) return;
    pressed = t;
    var big = t.offsetHeight > 90;
    try { pressAnim = t.animate([{ transform: 'scale(1,1)' }, { transform: big ? 'scale(.985,.98)' : 'scale(.955,.94)' }], { duration: 140, easing: 'cubic-bezier(.3,.7,.4,1)', fill: 'forwards', composite: 'add' }); } catch (_) { pressAnim = null; }
  }
  function onUp() {
    var t = pressed; pressed = null;
    if (!t) return;
    var from = pressAnim; pressAnim = null;
    var big = t.offsetHeight > 90;
    try {
      var kf = big ? [{ transform: 'scale(.985,.98)' }, { transform: 'scale(1.01,1.012)', offset: 0.45 }, { transform: 'scale(1,1)' }] : SPRING;
      t.animate(kf, { duration: big ? 380 : 520, easing: 'linear', composite: 'add' });
      if (from) from.cancel();
    } catch (_) {}
  }
  var mvRaf = 0, mvEv = null;
  function onMove(e) {
    if (!NS.active || e.pointerType !== 'mouse') return;   // faqat sichqoncha: telefonda teginish holati o'zgarmaydi
    mvEv = e; if (mvRaf) return;
    mvRaf = (W.requestAnimationFrame || setTimeout)(function () {
      mvRaf = 0; var ev = mvEv; if (!ev) return;
      var t = glassTarget(ev); if (!t) return;
      var r = t.getBoundingClientRect(); if (!r.width) return;
      t.style.setProperty('--uzm-lx', ((ev.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      t.style.setProperty('--uzm-ly', ((ev.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    });
  }
  function enterAnim(screen) {
    if (reduceMotion || !canWAAPI || !NS.active) return;
    setTimeout(function () {
      var els = screen.querySelectorAll('[' + ATTR + '=card],[' + ATTR + '=pill],[' + ATTR + '=accent]'), n = 0;
      for (var i = 0; i < els.length && n < MAX_ENTER; i++) {
        var r = els[i].getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        try { els[i].animate([{ transform: 'translateY(14px) scale(.975)', opacity: 0 }, { transform: 'translateY(0) scale(1)', opacity: 1 }], { duration: 420, delay: n * LIST_STAGGER, easing: 'cubic-bezier(.2,.9,.25,1.12)', fill: 'backwards', composite: 'add' }); } catch (_) {}
        n++;
      }
    }, 160);
  }

  /* ---------- yoqish / o'chirish ---------- */
  var styleEl = null, bgEl = null;
  function pageDark() {
    var de = D.documentElement, b = D.body;
    if (b && (b.classList.contains('dark-mode') || b.classList.contains('dark'))) return true;
    var dt = de.getAttribute('data-theme') || (b && b.getAttribute('data-theme'));
    if (dt === 'dark') return true; if (dt === 'light') return false;
    var el = D.querySelector('.screen.active') || D.body;
    var c = parseRGBA(getComputedStyle(el).backgroundColor);
    if (!c || c.a < 0.1) c = parseRGBA(getComputedStyle(D.body).backgroundColor);
    if (!c || c.a < 0.1) c = parseRGBA(getComputedStyle(D.documentElement).backgroundColor);
    if (!c || c.a < 0.1) { try { return W.matchMedia('(prefers-color-scheme: dark)').matches; } catch (_) { return false; } }
    return lum(c) < 0.42;
  }
  function ensureDom() {
    var root = D.documentElement;
    if (!D.body) return false;
    if (!styleEl || !styleEl.isConnected) {
      styleEl = D.getElementById('uzm-lg-style') || D.createElement('style');
      styleEl.id = 'uzm-lg-style'; styleEl.textContent = css();
      (D.head || root).appendChild(styleEl);
    }
    if (!bgEl || !bgEl.isConnected) {
      bgEl = D.createElement('div'); bgEl.id = 'uzm-lg-bg'; bgEl.setAttribute('aria-hidden', 'true');
      ['a', 'b', 'c', 's'].forEach(function (k) { var i = D.createElement('i'); i.className = k; bgEl.appendChild(i); });
      D.body.insertBefore(bgEl, D.body.firstChild);
    }
    mountFilters();
    return true;
  }
  var lastDark = null;
  function themeCheck() {
    if (!NS.active) return;
    var d = pageDark(); if (d === lastDark) return;
    lastDark = d;
    var root = D.documentElement;
    root.classList.remove('uzm-lg-dark', 'uzm-lg-light'); root.classList.add(d ? 'uzm-lg-dark' : 'uzm-lg-light');
    // mavzu o'zgardi: barcha elementlar asl rangidan qayta o'qiladi
    var marked = D.querySelectorAll('[' + ATTR + ']');
    for (var i = 0; i < marked.length; i++) unmark(marked[i]);
    setTimeout(function () { enqueue(D.body); }, 120);
  }
  var listening = false;
  function enable() {
    if (!ensureDom()) return;
    var root = D.documentElement;
    if (!root.classList.contains('uzm-lg')) {
      var dark = pageDark(); lastDark = dark;  // asl fonni o'z klassimizdan OLDIN o'qiymiz
      root.classList.add(dark ? 'uzm-lg-dark' : 'uzm-lg-light');
      root.classList.add('uzm-lg');
    }
    if (!NS.active) {
      NS.active = true;
      enqueue(D.body); observe();
      var act = D.querySelector('.screen.active'); if (act) enterAnim(act);
    }
    if (!listening) {
      listening = true;
      D.addEventListener('pointerdown', onDown, { passive: true, capture: true });
      D.addEventListener('pointerup', onUp, { passive: true, capture: true });
      D.addEventListener('pointercancel', onUp, { passive: true, capture: true });
      D.addEventListener('pointermove', onMove, { passive: true, capture: true });
    }
  }
  function disable() {
    NS.active = false;
    if (mo) { mo.disconnect(); mo = null; }
    var root = D.documentElement;
    root.classList.remove('uzm-lg', 'uzm-lg-dark', 'uzm-lg-light');
    var marked = D.querySelectorAll('[' + ATTR + ']');
    for (var i = 0; i < marked.length; i++) unmark(marked[i]);
    if (bgEl) { bgEl.remove(); bgEl = null; }
  }
  NS._debug = { classify: function (el) { vw = W.innerWidth; vh = W.innerHeight; return classify(el); } };
  NS.refresh = function () { var on = decide(); if (on) enable(); else if (NS.active) disable(); return on; };
  NS.off = function () { store('uzmed_liquid_glass', 'off'); disable(); };
  NS.on = function () { try { localStorage.removeItem('uzmed_liquid_glass'); } catch (_) {} return NS.refresh(); };

  /* ---------- ishga tushirish + o'z-o'zini tiklash ---------- */
  var ticks = 0, tickTimer = 0;
  function tick() {
    ticks++;
    NS.refresh();
    // bundler DOM almashtirsa: html klassi yoki stil yo'qolsa qayta o'rnatiladi
    if (NS.active && (!D.documentElement.classList.contains('uzm-lg') || !styleEl || !styleEl.isConnected || !bgEl || !bgEl.isConnected)) {
      NS.active = false; enable();
    }
    tickTimer = ticks < 40 ? setTimeout(tick, 1000) : 0;     // 40 soniyadan keyin to'xtaydi
  }
  function restartTicks() { ticks = 0; if (!tickTimer) tick(); }
  W.addEventListener('uzmed:auth-change', function () { setTimeout(restartTicks, 300); });
  D.addEventListener('visibilitychange', function () { if (!D.hidden) NS.refresh(); });
  W.addEventListener('storage', function (e) { if (e.key === 'uzmed_liquid_glass' || e.key === CACHE_KEY) NS.refresh(); });
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', restartTicks); else restartTicks();
})(window, document);
