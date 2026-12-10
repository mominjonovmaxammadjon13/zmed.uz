/* UZMED Liquid Glass ALL v1 (PRO v2 ning davomi) — BARCHA foydalanuvchilar uchun vizual qatlam (egasi qarori, 2026-12-06).
^ * all-v1: hamma akkauntda (PRO/oddiy) bir xil shisha; kun/tun almashganda ranglar o'tish animatsiyasi
 *     tugagach qayta o'qiladi (tunda och-kulrang plitalar qolib ketmaydi); ekrandagi mayda
 *     to'liq kenglikdagi qora/oq "oraliq" bloklar shaffof qilinadi.
 * v2 tuzatishlari (v1 dagi xatolar):
 *  - Kun/Tun: faqat ilovaning o'z belgisidan (body.dark-mode, data-uzmed-ux-theme) olinadi, telefon tizimidan emas.
 *  - Login/ekran ochilgandan keyin to'liq qayta skan (aralash "yarim shisha" holati yo'q).
 *  - Ustma-ust turadigan qatlamlar (modal, sheet, sticky panel, dropdown) shaffof qilinmaydi — ostidagi matn ko'rinmaydi.
 *  - Kirish animatsiyasi olib tashlandi (miltillash yo'q); bosish effekti faqat haqiqiy bosishda, scroll paytida emas.
 *  - Fon harakatsiz (iPhone'da blur har kadrda qayta hisoblanmaydi → silliq scroll).
 *  - O'qish/yozish ajratilgan (layout thrash yo'q); shovqinli elementlar kuzatilmaydi.
 * Qoidalar: mavjud HTML/JS/handlerlarga tegilmaydi; faqat data-atribut + CSS + passiv animatsiya.
 * O'chirish: localStorage.uzmed_liquid_glass = 'off'.
 */
(function (W, D) {
  'use strict';
  if (W.__UZMED_LIQUID_GLASS_ALL_V1__ || W.__UZMED_LIQUID_GLASS_PRO_V2__) return;
  W.__UZMED_LIQUID_GLASS_ALL_V1__ = true; W.__UZMED_LIQUID_GLASS_PRO_V2__ = true;

  var NS = W.UZMEDLiquidGlassPro = { version: 'all-1.0.0', active: false };
  var ATTR = 'data-uzm-lg';
  var TONE = 'data-uzm-lg-tone';
  var CACHE_KEY = 'uzmed_lg_state_v1';
  var CACHE_TTL = 3 * 24 * 3600 * 1000;
  var CHUNK = 220;                 // bir bo'lakda o'qiladigan element soni
  var PRESS_DELAY = 200;           // teginish → bosish effekti kechikishi (scroll bilan adashmaslik)
  var MOVE_CANCEL = 6;             // shu masofadan ko'p siljisa — bu scroll, effekt yo'q
  var NOISY_LIMIT = 8;             // 2 soniyada shuncha o'zgargan element "shovqinli"
  var PORTRAIT = 'img.unh-doctor,img[src*="doctor"]';

  var UA = navigator.userAgent || '';
  var isIOS = /iPad|iPhone|iPod/.test(UA) || (/Macintosh/.test(UA) && 'ontouchend' in D);
  var isChromium = /Chrome\/|Chromium\//.test(UA) && !isIOS;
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
  function liveProState() {
    var B = W.UZMEDAIBackendV5, p = B && B.pro;
    if (W.UZMEDPremiumFlash && W.UZMEDPremiumFlash.allowed === true) return true;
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
    return true;                                       // v3: hamma foydalanuvchi uchun
    if (localPreview()) return true;
    var live = liveProState();
    if (live !== null) {
      try { localStorage.setItem(CACHE_KEY, JSON.stringify({ on: live, uid: authUid(), t: Date.now() })); } catch (_) {}
      return live;
    }
    return cachedProState();
  }

  /* ---------- mavzu: faqat ilovaning o'z belgisi ---------- */
  function appDark() {
    var de = D.documentElement, b = D.body;
    if (b && b.classList.contains('dark-mode')) return true;
    var ux = de.getAttribute('data-uzmed-ux-theme');
    if (ux === 'dark') return true;
    if (de.getAttribute('data-theme') === 'dark' || (b && b.getAttribute('data-theme') === 'dark')) return true;
    return false;                                     // ilova "Kunduzgi" — telefonning tun rejimiga qaralmaydi
  }

  /* ---------- refraksiya xaritasi (faqat Android/Chromium) ---------- */
  function makeMap(w, h, radius, rim) {
    var c = D.createElement('canvas'); c.width = w; c.height = h;
    var x = c.getContext('2d'), img = x.createImageData(w, h), d = img.data;
    for (var j = 0; j < h; j++) {
      for (var i = 0; i < w; i++) {
        var px = i + 0.5 - w / 2, py = j + 0.5 - h / 2;
        var qx = Math.abs(px) - (w / 2 - radius), qy = Math.abs(py) - (h / 2 - radius);
        var ox = Math.max(qx, 0), oy = Math.max(qy, 0);
        var sd = Math.sqrt(ox * ox + oy * oy) + Math.min(Math.max(qx, qy), 0) - radius;
        var k = Math.pow(1 - Math.min(Math.max(-sd / rim, 0), 1), 2.2);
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
  function mountFilters() {
    if (!canRefract || D.getElementById('uzm-lg-svg')) return;
    try {
      var host = D.createElement('div');
      host.id = 'uzm-lg-svg'; host.setAttribute('aria-hidden', 'true');
      host.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
      // statik shablon (foydalanuvchi ma'lumoti yo'q)
      host.innerHTML = '<svg width="0" height="0" xmlns="http://www.w3.org/2000/svg"><defs>' +
        filterDef('uzm-lg-f-pill', makeMap(256, 64, 32, 22), 24) + filterDef('uzm-lg-f-bar', makeMap(320, 64, 22, 18), 18) +
        '</defs></svg>';
      D.body.appendChild(host);
    } catch (e) { canRefract = false; }
  }

  /* ---------- CSS ---------- */
  function css() {
    var P = 'html.uzm-lg:not(#uzm-x1):not(#uzm-x2):not(#uzm-x3):not(#uzm-x4)';
    return '' +
P + ' [' + TONE + '=l]{--lg-edge:rgba(255,255,255,.8);--lg-hi:rgba(255,255,255,.95);--lg-lo:rgba(20,60,80,.09);--lg-spec:rgba(255,255,255,.7);--lg-sheen:rgba(255,255,255,.45);--lg-shadow:rgba(30,60,90,.2);--lg-ring:rgba(255,255,255,.6)}' +
P + ' [' + TONE + '=d]{--lg-edge:rgba(255,255,255,.14);--lg-hi:rgba(255,255,255,.22);--lg-lo:rgba(0,0,0,.32);--lg-spec:rgba(255,255,255,.08);--lg-sheen:rgba(255,255,255,.06);--lg-shadow:rgba(0,0,0,.36);--lg-ring:rgba(255,255,255,.09)}' +
/* fon: harakatsiz ipak lentalar (scroll paytida qayta chizilmaydi) */
'#uzm-lg-bg{position:fixed;inset:-10vmax;z-index:-1;pointer-events:none;overflow:hidden;contain:strict;transform:translateZ(0)}' +
'#uzm-lg-bg i{position:absolute;display:block;border-radius:50%;filter:blur(42px)}' +
'#uzm-lg-bg .a{width:72vmax;height:36vmax;left:-8vmax;top:6vmax;background:linear-gradient(115deg,var(--bg1),transparent 70%);transform:rotate(-16deg)}' +
'#uzm-lg-bg .b{width:78vmax;height:34vmax;right:-16vmax;top:44vmax;background:linear-gradient(250deg,var(--bg2),transparent 72%);transform:rotate(16deg)}' +
'#uzm-lg-bg .c{width:62vmax;height:30vmax;left:6vmax;bottom:-6vmax;background:linear-gradient(60deg,var(--bg3),transparent 70%);transform:rotate(-8deg)}' +
'#uzm-lg-bg .s{inset:0;border-radius:0;filter:none;background:repeating-linear-gradient(118deg,transparent 0 46px,var(--silk) 62px,transparent 94px)}' +
'html.uzm-lg.uzm-lg-dark:not(#uzm-x1):not(#uzm-x2):not(#uzm-x3):not(#uzm-x4){background:#070b14!important;--bg1:rgba(37,99,235,.8);--bg2:rgba(225,29,72,.62);--bg3:rgba(20,184,166,.6);--silk:rgba(255,255,255,.035)}' +
'html.uzm-lg.uzm-lg-light:not(#uzm-x1):not(#uzm-x2):not(#uzm-x3):not(#uzm-x4){background:#eef3f8!important;--bg1:rgba(127,182,255,.8);--bg2:rgba(255,159,176,.66);--bg3:rgba(79,227,207,.6);--silk:rgba(255,255,255,.35)}' +
P + ' body{background:transparent!important}' +
'@media (prefers-reduced-motion:reduce){#uzm-lg-bg i{filter:blur(42px)}}';
  }

  /* ---------- tasniflash ---------- */
  var SKIP_TAGS = { SVG: 1, IMG: 1, CANVAS: 1, VIDEO: 1, IFRAME: 1, PATH: 1, SCRIPT: 1, STYLE: 1, LINK: 1, META: 1, HTML: 1, BODY: 1, HEAD: 1, CODE: 1, PRE: 1, OPTION: 1, BR: 1, HR: 1, LABEL: 1 };
  var FIELD_TYPES = /^(text|search|email|password|number|tel|url|)$/;
  var vw = 0, vh = 0, ovCache = null;
  function parseRGBA(s) {
    var m = /rgba?\(([^)]+)\)/.exec(s || ''); if (!m) return null;
    var p = m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  }
  function lum(c) { return (0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b) / 255; }
  function chroma(c) { return (Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b)) / 255; }
  function isInteractive(el, cs) {
    var t = el.tagName;
    return t === 'BUTTON' || t === 'A' || t === 'SUMMARY' || el.getAttribute('role') === 'button' || el.getAttribute('role') === 'tab' || cs.cursor === 'pointer' || el.hasAttribute('onclick');
  }
  // element yoki ajdodi boshqa kontent USTIDA turadimi (modal, sheet, sticky, dropdown)?
  function overlayed(el) {
    var p = el, chain = [];
    while (p && p !== D.body && p.nodeType === 1) {
      if (ovCache.has(p)) { var v = ovCache.get(p); chain.forEach(function (q) { ovCache.set(q, v); }); return v; }
      chain.push(p);
      var cs = getComputedStyle(p), pos = cs.position;
      if (pos === 'fixed' || pos === 'sticky' || pos === 'absolute') {
        var full = p.offsetWidth >= vw * 0.92 && p.offsetHeight >= vh * 0.9;
        var z = parseInt(cs.zIndex, 10) || 0;
        if (!full || z >= 5) { chain.forEach(function (q) { ovCache.set(q, true); }); return true; }
      }
      p = p.parentElement;
    }
    chain.forEach(function (q) { ovCache.set(q, false); });
    return false;
  }
  // eng yaqin shisha ajdod (card/pill) shu rangdami? — 4 daraja yuqorigacha
  function parentGlass(el, c) {
    var p = el.parentElement, n = 0;
    while (p && p !== D.body && n < 4) {
      var o = RESULT.get(p), k = o ? o.k : null;
      if (k === 'card' || k === 'pill') {
        if (o && o.c && Math.abs(o.c.r - c.r) + Math.abs(o.c.g - c.g) + Math.abs(o.c.b - c.b) < 24) return true;
        return false;
      }
      if (k === 'solid' || k === 'clear') return false;
      p = p.parentElement; n++;
    }
    return false;
  }
  function classify(el) {
    if (SKIP_TAGS[el.tagName] || el.namespaceURI !== 'http://www.w3.org/1999/xhtml') return null;
    if (el.id && el.id.indexOf('uzm-lg') === 0) return null;
    if (el.closest('[data-uzm-lg-skip],[contenteditable="true"],#uzm-lg-bg,#uzmedAuthOverlay')) return null;
    var cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || cs.display === 'contents') return null;
    var w = el.offsetWidth, h = el.offsetHeight;
    if (h >= 4 && h < 22 && w >= vw * 0.5 && !el.firstElementChild && !String(el.textContent || '').trim()) {
      var sb = parseRGBA(cs.backgroundColor);                     // bo'sh oraliq blok (qora/oq chiziq bo'lib ko'rinadi)
      if (sb && sb.a >= 0.9 && chroma(sb) < 0.08 && (!cs.backgroundImage || cs.backgroundImage === 'none')) return { k: 'inner', tone: lum(sb) > 0.55 ? 'l' : 'd' };
    }
    if (w < 28 || h < 22) return null;
    var bg = parseRGBA(cs.backgroundColor), gi = cs.backgroundImage;
    var hasGrad = gi && gi !== 'none' && gi.indexOf('gradient') >= 0, hasImg = gi && gi.indexOf('url(') >= 0;
    if (hasImg) return null;
    if (!((bg && bg.a > 0.04) || hasGrad)) return null;
    if (!hasGrad && bg.a < 0.3) return null;                      // och tusli badge/chip — o'zi yengil, tegilmaydi
    var r = Math.max(parseFloat(cs.borderTopLeftRadius) || 0, parseFloat(cs.borderBottomRightRadius) || 0);
    var pos = cs.position;
    var c = bg && bg.a > 0.04 ? bg : { r: 128, g: 128, b: 128, a: 1 };
    var tone = lum(c) > 0.55 ? 'l' : 'd';
    var colored = (bg && bg.a > 0.3 && chroma(c) > 0.2 && lum(c) > 0.08 && lum(c) < 0.9) || hasGrad;
    var inter = isInteractive(el, cs);

    // butun ekran fon konteyneri — shaffof (ipak fon ko'rinsin)
    if (!colored && bg && bg.a >= 0.9 && w >= vw * 0.92 && h >= vh * 0.55 && r < 14) {
      var z0 = parseInt(cs.zIndex, 10) || 0;
      if ((pos !== 'fixed' && pos !== 'absolute') || z0 < 5) return { k: 'clear', tone: tone, c: c, a: tone === 'l' ? 0.72 : 0.42 };
      return { k: 'solid', tone: tone };                          // to'liq ekranli modal — noshaffof
    }
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') {
      if (el.tagName === 'INPUT' && !FIELD_TYPES.test(el.type || '')) return null;
      if (r < 6) return null;                                     // tarkibiy (ichki) maydon — konteyner bezaladi
      return { k: 'field', tone: tone, c: c, a: overlayed(el) ? 1 : (tone === 'l' ? 0.8 : 0.5) };
    }
    // sahifa tepasidagi/pastidagi panel
    if ((pos === 'fixed' || pos === 'sticky') && w >= vw * 0.85 && h <= 120 && !colored) return { k: 'bar', tone: tone, c: c, a: 0.82 };
    var inCard = parentGlass(el, c);
    if (inCard) return { k: 'inner', tone: tone };              // shisha karta ichidagi bir xil fonli blok
    if (r < 8 && !(w >= vw * 0.6 && h >= 36 && !colored)) return null;
    var square = r < 8;
    if (square && h <= 72 && !inter && !el.querySelector('button,a,input,[role=button],[onclick]')) return { k: 'inner', tone: tone };   // sarlavha bloki — fon ustida
    if (colored) return inter && h <= 56 && w <= 320 ? { k: 'accent', tone: tone } : null;
    if (overlayed(el)) return { k: 'solid', tone: tone };
    if (inter && h <= 52 && w <= 260) return { k: 'pill', tone: tone, c: c, a: tone === 'l' ? 0.8 : 0.62 };
    return { k: 'card', tone: tone, c: c, a: tone === 'l' ? 0.76 : 0.66, round: square };
  }
  /* Uslub element ustida (!important) qo'llanadi: saytdagi 4–5 ID'li qoidalar bilan "kim kuchli" poygasi yo'q.
     Asl inline qiymat saqlanadi va belgi olinganda aynan tiklanadi. */
  var SPEC = 'radial-gradient(120% 90% at var(--uzm-lx,28%) var(--uzm-ly,0%), var(--lg-spec) 0%, transparent 46%)';
  var SHEEN = 'linear-gradient(160deg, var(--lg-sheen) 0%, transparent 34%)';
  var PILL_BF = canRefract ? 'url(#uzm-lg-f-pill) blur(6px) saturate(1.6)' : null;
  var BAR_BF = (canRefract ? 'url(#uzm-lg-f-bar) ' : '') + 'blur(18px) saturate(1.7)';
  var PROPS = ['background', 'box-shadow', 'backdrop-filter', '-webkit-backdrop-filter', 'border-radius'];
  function look(res) {
    var k = res.k, o = 'var(--uzm-obg)';
    var ring = 'inset 0 1px 0 var(--lg-hi),inset 0 -1px 0 var(--lg-lo),inset 0 0 0 1px var(--lg-ring)';
    if (k === 'clear') return { 'background': 'var(--uzm-obg)' };        // yengil parda: lentalar ko'rinadi, matn o'qiladi
    if (k === 'inner') return { 'background': 'transparent' };
    if (k === 'card') return { 'background': SPEC + ',' + SHEEN + ',' + o, 'box-shadow': ring + ',0 10px 28px -14px var(--lg-shadow)', 'border-radius': res.round ? '16px' : null };
    if (k === 'pill') return { 'background': SPEC + ',' + SHEEN + ',' + o, 'box-shadow': ring + ',0 6px 16px -9px var(--lg-shadow)', 'backdrop-filter': PILL_BF };
    if (k === 'bar') return { 'background': o, 'box-shadow': 'inset 0 -1px 0 var(--lg-edge),0 8px 24px -16px var(--lg-shadow)', 'backdrop-filter': BAR_BF, '-webkit-backdrop-filter': 'blur(18px) saturate(1.7)' };
    if (k === 'field') return { 'background': o, 'box-shadow': 'inset 0 1px 2px var(--lg-lo),inset 0 0 0 1px var(--lg-ring)' };
    if (k === 'solid') return { 'box-shadow': ring + ',0 18px 44px -18px var(--lg-shadow)' };
    if (k === 'accent') return { 'box-shadow': 'inset 0 1px 0 rgba(255,255,255,.4),inset 0 -2px 5px rgba(0,0,0,.14),inset 0 0 0 1px rgba(255,255,255,.14),0 8px 20px -10px rgba(0,0,0,.32)' };
    return {};
  }
  var SAVED = new WeakMap(), OWN = new WeakMap(), SIG = new WeakMap(), RESULT = new WeakMap(), GEN = 1;
  function sigOf(el) { return GEN + '|' + (el.getAttribute('class') || '') + '|' + (el.getAttribute('style') || '') + '|' + Math.round(el.offsetWidth / 4) + 'x' + Math.round(el.offsetHeight / 4); }
  function writeLook(el, want) {
    var sv = SAVED.get(el);
    if (!sv) {
      sv = { orig: {}, set: {} };
      PROPS.forEach(function (n) { sv.orig[n] = [el.style.getPropertyValue(n), el.style.getPropertyPriority(n)]; });
      SAVED.set(el, sv);
    }
    PROPS.forEach(function (n) {
      var v = want[n];
      if (v) { if (el.style.getPropertyValue(n) !== v || el.style.getPropertyPriority(n) !== 'important') el.style.setProperty(n, v, 'important'); sv.set[n] = el.style.getPropertyValue(n); }
      else if (sv.set[n] !== undefined) { restoreProp(el, sv, n); }
    });
  }
  function restoreProp(el, sv, n) {
    // ilova shu orada o'z qiymatini yozgan bo'lsa — unga tegilmaydi
    if (el.style.getPropertyValue(n) === sv.set[n]) {
      var o = sv.orig[n];
      if (o[0]) el.style.setProperty(n, o[0], o[1]); else el.style.removeProperty(n);
    }
    delete sv.set[n];
  }
  function unmark(el) {
    el.removeAttribute(ATTR); el.removeAttribute(TONE);
    var sv = SAVED.get(el);
    if (sv) { PROPS.forEach(function (n) { if (sv.set[n] !== undefined) restoreProp(el, sv, n); }); SAVED.delete(el); }
    if (el.style.getPropertyValue('--uzm-obg')) el.style.removeProperty('--uzm-obg');
    OWN.set(el, el.getAttribute('style'));
  }
  function apply(el, res) {
    if (!res) { if (el.hasAttribute(ATTR)) unmark(el); return; }
    if (el.getAttribute(ATTR) !== res.k) el.setAttribute(ATTR, res.k);
    if (el.getAttribute(TONE) !== res.tone) el.setAttribute(TONE, res.tone);
    if (res.c) {
      var a = Math.min(res.c.a, 1) * res.a;
      var v = 'rgba(' + Math.round(res.c.r) + ',' + Math.round(res.c.g) + ',' + Math.round(res.c.b) + ',' + a.toFixed(3) + ')';
      if (el.style.getPropertyValue('--uzm-obg') !== v) el.style.setProperty('--uzm-obg', v);
    } else if (el.style.getPropertyValue('--uzm-obg')) el.style.removeProperty('--uzm-obg');
    writeLook(el, look(res));
    OWN.set(el, el.getAttribute('style'));
  }

  /* ---------- skaner: o'qish → yozish (bo'laklab) ---------- */
  var queue = [], scheduled = false;
  var idle = W.requestIdleCallback || function (cb) { return setTimeout(function () { cb({ timeRemaining: function () { return 8; } }); }, 16); };
  function enqueue(root) {
    if (!root || root.nodeType !== 1) return;
    queue.push(root);
    if (!scheduled) { scheduled = true; idle(drain, { timeout: 300 }); }
  }
  function drain(dl) {
    scheduled = false;
    if (!NS.active) { queue.length = 0; return; }
    vw = W.innerWidth; vh = W.innerHeight; ovCache = new WeakMap();
    var n = 0;
    // 1) faqat o'qish: avval o'z belgimizni olib tashlamay turib asl uslubni o'qib bo'lmaydi —
    //    shuning uchun belgilangan elementlarni bu bo'lakda bir martada "tozalab" olamiz
    var roots = [];
    while (queue.length && n < CHUNK) {
      var root = queue.shift();
      if (!root.isConnected) continue;
      if (root !== D.body && root.offsetParent === null && getComputedStyle(root).position !== 'fixed') continue;
      roots.push(root); n++;
      var kids = root.children;
      for (var i = 0; i < kids.length; i++) queue.push(kids[i]);
    }
    process(roots);
    if (queue.length) { scheduled = true; idle(drain, { timeout: 300 }); }
  }
  // o'zgarmagan elementlar o'tkazib yuboriladi; o'zgarganlari: tozalash → o'qish → yozish
  function process(roots) {
    var todo = roots.filter(function (el) { return SIG.get(el) !== sigOf(el); });
    if (!todo.length) return;
    // v3: o'qish paytida CSS transition o'chiriladi — aks holda (ilovada background-color .2s bor)
    // o'zimiz yozgan rang qayta o'qilib, har skanda shaffofroq/och bo'lib boraverardi (tunda kulrang plitalar).
    var tsave = todo.map(function (el) { return [el.style.getPropertyValue('transition'), el.style.getPropertyPriority('transition')]; });
    todo.forEach(function (el) { el.style.setProperty('transition', 'none', 'important'); });
    try { processCore(todo); } finally {
      todo.forEach(function (el, i) {
        if (tsave[i][0]) el.style.setProperty('transition', tsave[i][0], tsave[i][1]); else el.style.removeProperty('transition');
        OWN.set(el, el.getAttribute('style'));
      });
    }
  }
  function processCore(todo) {
    var marked = todo.filter(function (el) { return el.hasAttribute(ATTR); });
    marked.forEach(function (el) { var sv = SAVED.get(el); if (sv) PROPS.forEach(function (n) { if (sv.set[n] !== undefined) restoreProp(el, sv, n); }); });
    // o'qish (ajdod natijasi darhol yoziladi — ichki bloklar uchun kerak)
    var res = todo.map(function (el) { var r = classify(el); if (r) RESULT.set(el, r); else RESULT.delete(el); return r; });
    todo.forEach(function (el, i) {
      var r = res[i];
      if (!r) { if (el.hasAttribute(ATTR)) unmark(el); }
      else { var sv = SAVED.get(el); if (sv) SAVED.delete(el); apply(el, r); }
      SIG.set(el, sigOf(el));
    });
  }
  // ko'rinib qolgan ekran/oyna — shu zahoti (birinchi kadrdayoq shisha), cheklangan hajmda
  function processNow(root, limit) {
    if (!NS.active || !root.isConnected) return;
    vw = W.innerWidth; vh = W.innerHeight; ovCache = new WeakMap();
    var list = [root], i = 0;
    while (i < list.length && list.length < limit) { var k = list[i++].children; for (var j = 0; j < k.length; j++) list.push(k[j]); }
    process(list.filter(function (el) { return el === root || el.offsetParent !== null || getComputedStyle(el).position === 'fixed'; }));
    if (list.length >= limit) enqueue(root);
  }
  function rescanAll() { GEN++; queue.length = 0; enqueue(D.body); }   // to'liq skan: kesh yangilanadi (ajdod klassi o'zgargan bo'lishi mumkin)

  /* ---------- kuzatuvchi ---------- */
  var mo = null, moRoot = null, pending = [], moTimer = 0, noisy = new WeakMap();
  function isNoisy(t) {
    var now = Date.now(), r = noisy.get(t);
    if (!r || now - r.t > 2000) { noisy.set(t, { t: now, n: 1, until: r && r.until || 0 }); return r && r.until > now; }
    r.n++;
    if (r.n > NOISY_LIMIT) r.until = now + 5000;
    return r.until > now;
  }
  function stripVars(v) { return String(v || '').replace(/--uzm-[\w-]+\s*:[^;]*;?/g, '').trim(); }
  var VIS_RE = /display|visibility|opacity|transform|height|max-height/;
  function onMut(list) {
    for (var i = 0; i < list.length; i++) {
      var m = list[i], t = m.target;
      if (t.nodeType !== 1 || (t.id && t.id.indexOf('uzm-lg') === 0)) continue;
      if (m.type === 'childList') {
        for (var j = 0; j < m.addedNodes.length; j++) {
          var a = m.addedNodes[j];
          if (a.nodeType === 1 && !(a.id && a.id.indexOf('uzm-lg') === 0)) { if (a.children.length > 2) processNow(a, 300); else pending.push(a); }
        }
        continue;
      }
      if (m.attributeName === ATTR || m.attributeName === TONE) continue;
      if (m.attributeName === 'class' && m.oldValue === t.getAttribute('class')) continue;   // bir xil qiymat qayta yozildi
      if (t === D.body && m.attributeName === 'class') { themeCheck(); rescanSoon(); continue; }
      if (m.attributeName === 'class' && t.classList.contains('screen') && t.classList.contains('active')) { processNow(t, 450); continue; }
      if (m.attributeName === 'style') {
        if (OWN.get(t) === t.getAttribute('style')) continue;   // bu bizning o'z yozuvimiz
        var o = stripVars(m.oldValue), nv = stripVars(t.getAttribute('style'));
        if (o === nv) continue;
        if (!VIS_RE.test(o + ' ' + nv)) continue;            // faqat ko'rinish o'zgarishi muhim
      }
      if (isNoisy(t)) continue;                              // tinimsiz o'zgaradigan element (animatsiya, progress)
      pending.push(t);
    }
    if (pending.length && !moTimer) moTimer = setTimeout(flush, 30);
  }
  function flush() {
    moTimer = 0;
    var b = pending.splice(0, pending.length), seen = new Set();
    for (var i = 0; i < b.length; i++) { if (!seen.has(b[i]) && b[i].isConnected) { seen.add(b[i]); enqueue(b[i]); } }
  }
  var rsTimer = 0;
  function rescanSoon() { if (rsTimer) clearTimeout(rsTimer); rsTimer = setTimeout(function () { rsTimer = 0; rescanAll(); }, 250); }
  var htmlMo = null;
  function observe() {
    if (mo && moRoot === D.body) return;
    if (mo) mo.disconnect();
    moRoot = D.body;
    mo = new MutationObserver(onMut);
    mo.observe(D.body, { childList: true, subtree: true, attributes: true, attributeOldValue: true, attributeFilter: ['class', 'style', 'open', 'hidden', 'aria-hidden', 'aria-expanded'] });
    if (htmlMo) htmlMo.disconnect();
    htmlMo = new MutationObserver(function () { themeCheck(); });
    htmlMo.observe(D.documentElement, { attributes: true, attributeFilter: ['data-uzmed-ux-theme', 'data-theme'] });
  }

  /* ---------- bosish effekti (faqat haqiqiy bosish) ---------- */
  var SPRING = [
    { transform: 'scale(.96, .95)' }, { transform: 'scale(1.025, 1.03)', offset: 0.4 },
    { transform: 'scale(.995, .993)', offset: 0.7 }, { transform: 'scale(1,1)' }
  ];
  var press = null;   // {el, x, y, timer, anim}
  function glassTarget(e) {
    var t = e.target && e.target.closest ? e.target.closest('[' + ATTR + '=pill],[' + ATTR + '=accent],[' + ATTR + '=card]') : null;
    if (!t) return null;
    if (t.getAttribute(ATTR) === 'card' && (t.offsetHeight > 160 || !isInteractive(t, getComputedStyle(t)))) return null;
    if (t.querySelector(PORTRAIT)) return null;
    return t;
  }
  function startPress(p) {
    p.timer = 0;
    try { p.anim = p.el.animate([{ transform: 'scale(1,1)' }, { transform: 'scale(.965,.955)' }], { duration: 120, easing: 'cubic-bezier(.3,.7,.4,1)', fill: 'forwards', composite: 'add' }); } catch (_) { p.anim = null; }
  }
  function onDown(e) {
    if (!NS.active || reduceMotion || !canWAAPI || e.button > 0) return;
    var t = glassTarget(e); if (!t) return;
    press = { el: t, x: e.clientX, y: e.clientY, timer: 0, anim: null };
    if (e.pointerType === 'mouse') startPress(press);
    else press.timer = setTimeout(function () { if (press) startPress(press); }, PRESS_DELAY);
  }
  function cancelPress() {
    var p = press; press = null; if (!p) return;
    if (p.timer) clearTimeout(p.timer);
    if (p.anim) { try { var a = p.anim; a.playbackRate = 1.6; a.reverse(); a.onfinish = function () { try { a.cancel(); } catch (_) {} }; } catch (_) {} }
  }
  function onMove(e) {
    if (press && e.pointerType !== 'mouse') {
      if (Math.abs(e.clientX - press.x) > MOVE_CANCEL || Math.abs(e.clientY - press.y) > MOVE_CANCEL) cancelPress();
      return;
    }
    if (!NS.active || e.pointerType !== 'mouse') return;
    var t = glassTarget(e); if (!t) return;
    var r = t.getBoundingClientRect(); if (!r.width) return;
    t.style.setProperty('--uzm-lx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
    t.style.setProperty('--uzm-ly', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
  }
  function onUp() {
    var p = press; press = null; if (!p) return;
    if (p.timer) { clearTimeout(p.timer); startPress(p); }   // tez teginish ham sezilsin
    try {
      p.el.animate(SPRING, { duration: 460, easing: 'linear', composite: 'add' });
      if (p.anim) p.anim.cancel();
    } catch (_) {}
  }

  /* ---------- yoqish / o'chirish ---------- */
  var styleEl = null, bgEl = null, lastDark = null, themeTimers = [];
  function setThemeClass(d) {
    var root = D.documentElement;
    root.classList.toggle('uzm-lg-dark', d); root.classList.toggle('uzm-lg-light', !d);
  }
  function themeCheck() {
    if (!NS.active) return;
    var d = appDark(); if (d === lastDark) return;
    lastDark = d; setThemeClass(d); GEN++;
    rescanSoon();                                             // asl ranglar qayta o'qiladi (miltillamasdan)
    // ilovaning rang o'tish animatsiyasi (~0.3–0.6 s) tugagach yana o'qiladi — oraliq rang qolib ketmasin
    themeTimers.forEach(clearTimeout);
    themeTimers = [700, 1600].map(function (ms) { return setTimeout(function () { if (NS.active) { GEN++; rescanAll(); } }, ms); });
  }
  function ensureDom() {
    if (!D.body) return false;
    if (!styleEl || !styleEl.isConnected) {
      styleEl = D.getElementById('uzm-lg-style') || D.createElement('style');
      styleEl.id = 'uzm-lg-style'; styleEl.textContent = css();
      (D.head || D.documentElement).appendChild(styleEl);
    }
    if (!bgEl || !bgEl.isConnected) {
      bgEl = D.createElement('div'); bgEl.id = 'uzm-lg-bg'; bgEl.setAttribute('aria-hidden', 'true');
      ['a', 'b', 'c', 's'].forEach(function (k) { var i = D.createElement('i'); i.className = k; bgEl.appendChild(i); });
      D.body.insertBefore(bgEl, D.body.firstChild);
    }
    mountFilters();
    return true;
  }
  var listening = false;
  function enable() {
    if (!ensureDom()) return;
    var root = D.documentElement;
    lastDark = appDark(); setThemeClass(lastDark);
    if (!root.classList.contains('uzm-lg')) root.classList.add('uzm-lg');
    var bodyChanged = moRoot !== D.body;
    if (!NS.active || bodyChanged) { NS.active = true; observe(); rescanAll(); }
    if (!listening) {
      listening = true;
      D.addEventListener('pointerdown', onDown, { passive: true, capture: true });
      D.addEventListener('pointerup', onUp, { passive: true, capture: true });
      D.addEventListener('pointercancel', cancelPress, { passive: true, capture: true });
      D.addEventListener('pointermove', onMove, { passive: true, capture: true });
      W.addEventListener('scroll', cancelPress, { passive: true, capture: true });
    }
  }
  function disable() {
    NS.active = false;
    if (mo) { mo.disconnect(); mo = null; moRoot = null; }
    if (htmlMo) { htmlMo.disconnect(); htmlMo = null; }
    queue.length = 0; pending.length = 0;
    var root = D.documentElement;
    root.classList.remove('uzm-lg', 'uzm-lg-dark', 'uzm-lg-light');
    var marked = D.querySelectorAll('[' + ATTR + ']');
    for (var i = 0; i < marked.length; i++) unmark(marked[i]);
    if (bgEl) { bgEl.remove(); bgEl = null; }
    if (styleEl) { styleEl.remove(); styleEl = null; }
  }
  NS._debug = { classify: function (el) { vw = W.innerWidth; vh = W.innerHeight; ovCache = new WeakMap(); return classify(el); } };
  NS.refresh = function () { var on = decide(); if (on) enable(); else if (NS.active) disable(); return on; };
  NS.rescan = function () { if (NS.active) rescanAll(); };
  NS.off = function () { store('uzmed_liquid_glass', 'off'); disable(); };
  NS.on = function () { try { localStorage.removeItem('uzmed_liquid_glass'); } catch (_) {} return NS.refresh(); };

  /* ---------- ishga tushirish + o'z-o'zini tiklash ---------- */
  var ticks = 0, tickTimer = 0;
  function tick() {
    ticks++;
    NS.refresh();
    if (NS.active && (!D.documentElement.classList.contains('uzm-lg') || !styleEl || !styleEl.isConnected || !bgEl || !bgEl.isConnected || moRoot !== D.body)) enable();
    tickTimer = ticks < 45 ? setTimeout(tick, 1000) : 0;
  }
  function restartTicks() { ticks = 0; if (!tickTimer) tick(); }
  W.addEventListener('uzmed:auth-change', function () { setTimeout(function () { restartTicks(); if (NS.active) rescanSoon(); }, 300); });
  D.addEventListener('visibilitychange', function () { if (!D.hidden) NS.refresh(); });
  W.addEventListener('storage', function (e) { if (e.key === 'uzmed_liquid_glass' || e.key === CACHE_KEY) NS.refresh(); });
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', restartTicks); else restartTicks();
})(window, document);
