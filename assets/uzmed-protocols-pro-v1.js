/* ============================================================================
   UZMED · Protokollar PRO v1  (uzmed-protocols-pro-v1)
   ----------------------------------------------------------------------------
   NIMA QILADI:
     "Tashxis va protokollar" bo'limiga barcha mutaxassisliklar bo'yicha
     protokollarni qo'shadi. Yangi tibbiy matn YOZILMAYDI — faqat UZMED ichida
     allaqachon bor ma'lumotlar bir xil protokol ko'rinishiga keltiriladi:
       1) Mutaxassis CDSS bilim bazalari (window.UZMED_MX_*_BASE, 18 yo'nalish)
       2) MKB klinik yozuvlari (window.MKB_CLINICAL_BATCHES)
     Har yozuv manbasi va _verified:false belgisi bilan ko'rsatiladi.

   KIMGA OCHIQ:
     Faqat UZMED PRO va Admin akkauntlari (server tekshiruvi:
     /api/billing/me active, UZMEDAIBackendV5.pro.is_pro / .admin yoki
     UZMEDPremiumFlash.allowed).
     Boshqalarga qulf kartasi ko'rsatiladi, yangi yozuvlar bazaga QO'SHILMAYDI.

   XAVFSIZLIK:
     Mavjud PROTOCOL_DB yozuvlari o'zgartirilmaydi va o'chirilmaydi.
     Barcha matn textContent / esc() orqali chiqadi.
   ========================================================================== */
(function (W, D) {
  'use strict';
  if (W.__UZMED_PROTOCOLS_PRO_V1__) return;
  W.__UZMED_PROTOCOLS_PRO_V1__ = true;

  var NS = W.UZMEDProtocolsPro = { version: '1.1', ready: false, allowed: false, count: 0, specialties: 0 };
  var PREFIX = 'pro__';

  /* ── Mutaxassislik ro'yxati (tartib = ko'rsatish tartibi) ── */
  var SPECS = [
    ['KARDIO', 'Kardiologiya'],
    ['PULMO', 'Pulmonologiya'],
    ['GASTRO', 'Gastroenterologiya'],
    ['ENDO', 'Endokrinologiya'],
    ['NEFRO', 'Nefrologiya'],
    ['UROLOG', 'Urologiya'],
    ['NEVRO', 'Nevrologiya'],
    ['REVMO', 'Revmatologiya'],
    ['GEMATOLOG', 'Gematologiya'],
    ['INFEK', 'Infeksion kasalliklar'],
    ['PEDIATR', 'Pediatriya'],
    ['GINEKOLOG', 'Akusherlik va ginekologiya'],
    ['LOR', 'Otorinolaringologiya (LOR)'],
    ['OFTALMOLOG', 'Oftalmologiya'],
    ['TRAVMATOLOG', 'Travmatologiya va ortopediya'],
    ['ALLERG', 'allergiya'],
    ['IMMUNO', 'immunologiya'],
    ['DERMA', 'dermatologiya']
  ];
  /* Mavjud kategoriyalar (UZMED asl nomlari) */
  var OLD_LABELS = {
    allergiya: 'Allergologiya', immunologiya: 'Klinik immunologiya',
    drug_allergy: 'Dori va oziq-ovqat allergiyasi', autoimmun: 'Autoimmun va revmatologiya',
    vaskulit: 'Vaskulitlar', connective: 'Biriktiruvchi to‘qima kasalliklari',
    dermatologiya: 'Dermatologiya', infeksiya: 'Infeksion dermatologiya',
    mikologiya: 'Mikologiya', parazitar: 'Parazitar kasalliklar'
  };
  var ORDER = Object.keys(OLD_LABELS).concat(SPECS.map(function (s) { return s[1]; }).filter(function (c) { return !OLD_LABELS[c]; }));
  function label(cat) { return OLD_LABELS[cat] || cat || 'Boshqa'; }
  function orderOf(cat) { var i = ORDER.indexOf(cat); return i < 0 ? 999 : i; }

  /* ── Yordamchilar ── */
  function arr(x) { return Array.isArray(x) ? x : (x == null || x === '' ? [] : [x]); }
  function clean(s) {
    return String(s == null ? '' : s).replace(/⭐\s*/g, '').replace(/\s+/g, ' ').trim();
  }
  function list() {
    var out = [], seen = {};
    for (var i = 0; i < arguments.length; i++) {
      arr(arguments[i]).forEach(function (x) {
        if (x && typeof x === 'object') return;
        var c = clean(x);
        if (!c || c === '—' || c === '-' || seen[c]) return;
        seen[c] = 1; out.push(c);
      });
    }
    return out;
  }
  function pre(p, items) { return list(items).map(function (x) { return p + x; }); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icdKey(s) { return String(s || '').toUpperCase().replace(/[^A-Z0-9.]/g, ''); }
  function nameKey(s) {
    return String(s || '').toLowerCase().replace(/[‘’ʼ`']/g, '').replace(/[^a-z0-9а-яёўқғҳ ]/g, ' ')
      .split(/\s+/).filter(function (w) { return w.length > 3; }).map(function (w) { return w.slice(0, 6); });
  }

  /* ── 1) Mutaxassis CDSS yozuvini protokolga aylantirish ── */
  function fromMx(d, cat, specLabel) {
    var c = d.clinic || {}, h = d.history || {}, ex = d.exam || {}, lb = d.labs || {},
      im = d.imaging || {}, dx = d.dxRules || {}, rk = d.risk || {}, mg = d.mgmt || {};
    var icd = (d.codes && d.codes.icd10) || '';
    return {
      id: PREFIX + 'mx_' + specLabel.slice(0, 4).toLowerCase() + '_' + d.id,
      name: clean(d.name), icd: clean(icd), category: cat,
      subcategory: d.emerg ? 'Shoshilinch holatlar' : 'Asosiy kasalliklar',
      emoji: '', description: clean(arr(c.typical)[0] || ''),
      definition: list(arr(c.typical)[0]),
      etiology: list(pre('Xavf omili: ', rk.factors), pre('Qo‘zg‘atuvchi: ', rk.triggers)),
      symptoms: list(c.typical, pre('Erta: ', c.early), pre('Kech: ', c.late), pre('Atipik: ', c.atypical),
        pre('Klinik variant: ', c.variants), pre('Sindrom: ', c.syndromes)),
      criteria: list(pre('Tasdiqlaydi: ', dx.ruleIn), pre('Istisno qiling: ', dx.ruleOut),
        pre('Anamnezda so‘rang: ', h.questions), pre('Ko‘rik: ', ex.physical), pre('Hayotiy ko‘rsatkichlar: ', ex.vitals)),
      laboratory: list(
        arr(lb.required).map(function (r) { return r && r.name ? clean(r.name) + (r.why ? ' — ' + clean(r.why) : '') : ''; }),
        lb.signs,
        arr(im.required).map(function (r) { return r && r.name ? clean(r.name) + (r.why ? ' — ' + clean(r.why) : '') : ''; }),
        im.findings),
      differential: arr(dx.ddx).map(function (x) {
        return x && x.dx ? clean(x.dx) + (x.hint ? ' — ' + clean(x.hint) : '') : clean(x);
      }).filter(Boolean),
      treatment: list(mg.ebm, pre('Yo‘llanma: ', mg.referral)),
      emergency: list(mg.emergency, d.redFlags),
      precautions: list(pre('Dori anamnezi: ', h.drugs), pre('Allergiya anamnezi: ', h.allergy)),
      monitoring: list(mg.followup),
      complications: list(d.complications),
      prognosis: list(mg.prognosis),
      sources: list(d.sources),
      _confirm: list(dx.ruleIn),
      _first: list(d.emerg ? mg.emergency : mg.ebm),
      _origin: 'UZMED Mutaxassis CDSS — ' + specLabel,
      _referral: list(mg.referral),
      _emerg: !!d.emerg,
      _pro: true, _verified: false
    };
  }

  /* ── 2) MKB klinik yozuvini protokolga aylantirish ── */
  var MKB_GROUPS = [
    [/^J0[0-6]/, 'Otorinolaringologiya (LOR)', 'J00–J06 O‘tkir yuqori nafas yo‘llari infeksiyalari'],
    [/^J(09|1[01])/, 'Infeksion kasalliklar', 'J09–J11 Gripp'],
    [/^J1[2-8]/, 'Pulmonologiya', 'J12–J18 Pnevmoniyalar'],
    [/^J2[0-2]/, 'Pulmonologiya', 'J20–J22 O‘tkir bronxit va bronxiolit'],
    [/^J30\.[1-4]/, 'allergiya', 'Allergik rinit'],
    [/^J3[0-4]/, 'Otorinolaringologiya (LOR)', 'J30–J34 Rinit, sinusit va burun kasalliklari'],
    [/^J45/, 'Pulmonologiya', 'Bronxial astma'],
    [/^T78|^L50/, 'allergiya', 'Allergik holatlar'],
    [/^L/, 'dermatologiya', 'Teri kasalliklari'],
    [/^D8/, 'immunologiya', 'Immunodefitsit holatlar']
  ];
  function mkbGroup(code) {
    for (var i = 0; i < MKB_GROUPS.length; i++) if (MKB_GROUPS[i][0].test(code)) return MKB_GROUPS[i];
    return [null, 'Boshqa yo‘nalishlar', 'MKB klinik yozuvlari'];
  }
  function fromMkb(code, r) {
    var g = mkbGroup(code), drugs = arr(r.drugs).filter(function (x) { return x && x.inn; });
    return {
      id: PREFIX + 'mkb_' + code.replace(/[^A-Za-z0-9]/g, '_'),
      name: clean(r.name), icd: code, category: g[1], subcategory: g[2],
      emoji: '', description: clean(r.tarif),
      definition: list(r.tarif, r.tasnifi ? 'Tasnifi: ' + clean(r.tasnifi) : ''),
      etiology: list(r.etiologiya, pre('Xavf omili: ', r.xavf_omillari), r.epidemiologiya ? 'Epidemiologiya: ' + clean(r.epidemiologiya) : ''),
      pathogenesis: list(r.patogenez),
      symptoms: list(r.klinikasi, r.belgilar, r.course ? 'Kechishi: ' + clean(r.course) : '', r.stages ? 'Bosqichlari: ' + clean(r.stages) : ''),
      criteria: list(r.diagnostik_mezonlar, r.diagnostika, r.dx_algoritm ? 'Algoritm: ' + clean(r.dx_algoritm) : '',
        r.anamnez ? 'Anamnez: ' + clean(r.anamnez) : '', r.fizik_korik ? 'Ko‘rik: ' + clean(r.fizik_korik) : ''),
      laboratory: list(r.laborator, r.lab_norms ? 'Me’yor/o‘zgarishlar: ' + clean(r.lab_norms) : '',
        r.instrumental ? 'Instrumental: ' + clean(r.instrumental) : '', r.imaging_findings ? 'Tasvirlash: ' + clean(r.imaging_findings) : ''),
      differential: list(r.differensial),
      treatment: list(r.davolash, r.medikamentoz ? 'Dori bilan: ' + clean(r.medikamentoz) : '',
        pre('Dorisiz: ', r.nomedikamentoz), r.surgical ? 'Jarrohlik: ' + clean(r.surgical) : '',
        r.reabilitatsiya ? 'Reabilitatsiya: ' + clean(r.reabilitatsiya) : ''),
      first_line: drugs.map(function (x) {
        return { drug: clean(x.inn), dose: clean(x.doza), route: clean(x.usul), duration: clean(x.davomiyligi) };
      }),
      emergency: list(r.emergency, pre('Xavf belgisi: ', r.red_flags)),
      contraindications: list(r.contraindicated, drugs.filter(function (x) { return x.qarshi && clean(x.qarshi) !== '—'; })
        .map(function (x) { return clean(x.inn) + ': ' + clean(x.qarshi); })),
      sideEffects: drugs.filter(function (x) { return x.yon && clean(x.yon) !== '—'; })
        .map(function (x) { return clean(x.inn) + ': ' + clean(x.yon); }),
      pregnancy: list(r.pregnancy),
      ageRestrictions: list(r.pediatric ? 'Bolalarda: ' + clean(r.pediatric) : '', r.elderly ? 'Keksalarda: ' + clean(r.elderly) : ''),
      precautions: list(r.clinical_pearls, r.comorbid ? 'Hamroh kasalliklar: ' + clean(r.comorbid) : ''),
      monitoring: list(r.monitoring, r.followup_tests ? 'Nazorat tahlillari: ' + clean(r.followup_tests) : '',
        r.dispanser ? 'Dispanser: ' + clean(r.dispanser) : '', r.tmek ? 'TMEK: ' + clean(r.tmek) : '',
        r.work_capacity ? 'Mehnat qobiliyati: ' + clean(r.work_capacity) : ''),
      prevention: list(r.profilaktika, r.lifestyle ? 'Turmush tarzi: ' + clean(r.lifestyle) : '', r.parhez ? 'Parhez: ' + clean(r.parhez) : ''),
      complications: list(r.asoratlari),
      prognosis: list(r.prognoz, r.prognosis_indicators ? 'Ko‘rsatkichlar: ' + clean(r.prognosis_indicators) : '',
        r.recurrence_risk ? 'Qaytalanish: ' + clean(r.recurrence_risk) : ''),
      sources: list(r._sources, r.guidelines),
      _confirm: list(r.diagnostik_mezonlar),
      _first: list(r.davolash),
      _origin: 'UZMED MKB klinik bazasi',
      _patient: clean(r.patient_info),
      _emerg: false,
      _pro: true, _verified: false
    };
  }

  /* ── Hammasini yig'ish (bir marta) ── */
  var built = null;
  function sourcesReady() {
    return !!(W.PROTOCOL_DB && W.UZMED_MX_KARDIO_BASE && Array.isArray(W.MKB_CLINICAL_BATCHES));
  }
  function build() {
    if (built) return built;
    var base = W.PROTOCOL_DB || {}, out = {}, byIcd = {};
    /* Mavjud (asl) yozuvlar — takror yaratmaslik uchun */
    var old = Object.keys(base).filter(function (k) { return k.indexOf(PREFIX) !== 0; }).map(function (k) {
      var d = base[k] || {}; return { icd: icdKey(d.icd), n: nameKey(d.name) };
    });
    function dupOfOld(icd, name) {
      var k = icdKey(icd), n = nameKey(name);
      return old.some(function (o) {
        if (!o.icd || !k) return false;
        if (o.icd === k) return true;
        if (o.icd.slice(0, 3) !== k.slice(0, 3)) return false;
        var hit = n.filter(function (w) { return o.n.indexOf(w) >= 0; }).length;
        return n.length && hit / Math.max(n.length, o.n.length) >= 0.5;
      });
    }
    /* 1) MKB klinik yozuvlar (dori dozalari bor — birinchi) */
    arr(W.MKB_CLINICAL_BATCHES).forEach(function (b) {
      var rec = (b && b.records) || {};
      Object.keys(rec).forEach(function (code) {
        var r = rec[code]; if (!r || !r.name) return;
        if (dupOfOld(code, r.name)) return;
        var p = fromMkb(code, r);
        out[p.id] = p; byIcd[icdKey(code)] = p.id;
      });
    });
    /* 2) Mutaxassis CDSS bazalari */
    var specCount = 0;
    SPECS.forEach(function (s) {
      var M = W['UZMED_MX_' + s[0] + '_BASE'];
      if (!M || !Array.isArray(M.diseases)) return;
      specCount++;
      var specLabel = OLD_LABELS[s[1]] || s[1];
      M.diseases.forEach(function (d) {
        if (!d || !d.id || !d.name) return;
        var icd = (d.codes && d.codes.icd10) || '';
        /* Faqat to'liq protokol: MKB kodi + davolash bo'limi bor yozuvlar.
           (DDX uchun qo'shilgan qisqa "mimic" yozuvlar protokol emas — olinmaydi.) */
        var mg = d.mgmt || {};
        if (!clean(icd) || !(list(mg.ebm).length || list(mg.emergency).length)) return;
        if (dupOfOld(icd, d.name)) return;
        var p = fromMx(d, s[1], specLabel);
        var same = byIcd[icdKey(icd)];
        if (same && out[same]) {
          /* Bir xil MKB kodi — MKB yozuviga mutaxassis bo'limlarini qo'shamiz */
          var t = out[same];
          t.emergency = list(t.emergency, p.emergency);
          t.differential = list(t.differential, p.differential);
          t.criteria = list(t.criteria, p.criteria);
          t.laboratory = list(t.laboratory, p.laboratory);
          t.treatment = list(t.treatment, p.treatment);
          t.sources = list(t.sources, p.sources);
          t._referral = list(t._referral, p._referral);
          t._emerg = t._emerg || p._emerg;
          t._origin += ' + ' + p._origin;
          return;
        }
        if (out[p.id]) p.id += '_2';
        out[p.id] = p; if (icd) byIcd[icdKey(icd)] = p.id;
      });
    });
    built = out;
    NS.count = Object.keys(out).length;
    NS.specialties = specCount;
    NS.ready = true;
    return out;
  }
  NS.build = build;

  /* ── Kirish huquqi (server tekshiruvi natijasi) ── */
  /* Yangi billing (Checkout.uz) obunasi: /api/billing/me → { active } */
  var billing = { active: false, owner: '', at: 0, busy: false };
  function authOwner() {
    try { var st = W.UZMEDAuth && W.UZMEDAuth.getState && W.UZMEDAuth.getState();
      return st && st.loggedIn && st.user ? String(st.user.id || '') : ''; } catch (e) { return ''; }
  }
  function checkBilling(force) {
    var owner = authOwner();
    if (owner !== billing.owner) { billing.owner = owner; billing.active = false; billing.at = 0; }
    if (!owner || billing.busy || (!force && Date.now() - billing.at < 60000)) return;
    if (!W.UZMEDAuth || typeof W.UZMEDAuth.getAccessToken !== 'function') return;
    billing.busy = true; billing.at = Date.now();
    Promise.resolve(W.UZMEDAuth.getAccessToken()).then(function (t) {
      if (!t) return null;
      /* Eski qatlamlar window.fetch ni o'ragan — same-origin uchun XHR ishlatamiz */
      return new Promise(function (resolve) {
        var x = new XMLHttpRequest();
        x.open('GET', '/api/billing/me', true);
        x.timeout = 12000; x.responseType = 'json';
        x.setRequestHeader('Authorization', 'Bearer ' + t);
        x.setRequestHeader('Cache-Control', 'no-store');
        x.onload = function () { resolve(x.status === 200 ? x.response : null); };
        x.onerror = x.ontimeout = function () { resolve(null); };
        try { x.send(); } catch (e) { resolve(null); }
      });
    }).then(function (j) {
      if (owner !== authOwner()) return;
      billing.active = !!(j && j.active === true);
    }).catch(function () {}).then(function () { billing.busy = false; });
  }
  NS.checkBilling = checkBilling;

  function hasAccess() {
    try {
      if (billing.active && billing.owner && billing.owner === authOwner()) return true;
      var p = W.UZMEDAIBackendV5 && W.UZMEDAIBackendV5.pro;
      if (p && p.loaded && (p.is_pro === true || p.admin === true)) return true;
      if (W.UZMEDPremiumFlash && W.UZMEDPremiumFlash.allowed === true) return true;
    } catch (e) {}
    return false;
  }
  NS.hasAccess = hasAccess;

  function applyAccess(force) {
    if (!sourcesReady()) return false;
    var db = W.PROTOCOL_DB, add = build(), allow = hasAccess();
    if (!force && allow === NS.allowed && NS._applied) return true;
    NS._applied = true; NS.allowed = allow;
    Object.keys(add).forEach(function (id) {
      if (allow) db[id] = add[id];
      else if (db[id] && db[id]._pro) delete db[id];
    });
    refresh();
    return true;
  }
  NS.applyAccess = applyAccess;

  /* ── Katalog (ro'yxat) — UZMED ur- uslubida, guruhlar bilan ── */
  var filter = 'all', cache = null, cacheSig = '';
  function records() {
    var db = W.PROTOCOL_DB || {}, keys = Object.keys(db), sig = keys.length + '|' + keys[keys.length - 1];
    if (cache && sig === cacheSig) return cache;
    cacheSig = sig;
    cache = keys.map(function (id) {
      var d = db[id] || {};
      return { id: id, data: d, text: JSON.stringify(d).toLocaleLowerCase() };
    }).sort(function (a, b) {
      var c = orderOf(a.data.category) - orderOf(b.data.category);
      if (c) return c;
      var e = (b.data._emerg ? 1 : 0) - (a.data._emerg ? 1 : 0);
      return e || String(a.data.name).localeCompare(String(b.data.name), 'uz');
    });
    return cache;
  }
  function node(tag, cls, txt) {
    var e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e;
  }
  var SVG = {
    pulse: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
    arrow: '<path d="m9 6 6 6-6 6"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    alert: '<path d="M12 4 3 20h18L12 4z"/><path d="M12 10v4M12 17h.01"/>',
    chev: '<path d="m6 9 6 6 6-6"/>'
  };
  function svg(name, cls) {
    return '<svg class="ur-icon ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + SVG[name] + '</svg>';
  }

  function lockedCard() {
    var box = node('div', 'uzpp-lock');
    box.innerHTML = '<span class="uzpp-lock-ic">' + svg('lock') + '</span>';
    var t = node('div', 'uzpp-lock-tx');
    t.appendChild(node('b', '', 'Barcha mutaxassisliklar bo‘yicha protokollar — UZMED PRO'));
    var n = NS.count || 0;
    t.appendChild(node('span', '', (NS.specialties || 18) + ' yo‘nalish, ' + n + ' ta qo‘shimcha protokol: kardiologiya, nevrologiya, pulmonologiya, gastroenterologiya, endokrinologiya, pediatriya va boshqalar. PRO yoki Admin akkaunt bilan ochiladi.'));
    box.appendChild(t);
    /* Telegram Mini App ichida sotib olish tugmasi ko'rsatilmaydi (UZMED PRO entry qoidasi) */
    var inTg = !!(W.Telegram && W.Telegram.WebApp && W.Telegram.WebApp.initData) || /Telegram/i.test(navigator.userAgent || '');
    if (!inTg) {
      var a = node('a', 'uzpp-lock-btn', 'PRO olish');
      a.href = '/assets/uzmed-pro-billing/index.html';
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
        if (W.UZMEDProEntry && typeof W.UZMEDProEntry.open === 'function') { e.preventDefault(); W.UZMEDProEntry.open(); }
      });
      box.appendChild(a);
    }
    return box;
  }

  var open = {};
  function render(listData, q) {
    var host = D.getElementById('protoResultList'); if (!host) return;
    var frag = D.createDocumentFragment();
    var cnt = node('p', 'ur-result-count', listData.length + ' ta protokol' + (q ? ' · Qidiruv natijalari' : ' · Batafsil ko‘rish uchun tanlang'));
    cnt.setAttribute('data-uzpp', '1');
    frag.appendChild(cnt);
    if (!NS.allowed && NS.ready && NS.count) frag.appendChild(lockedCard());
    if (!listData.length) {
      frag.appendChild(node('div', 'ur-empty', 'Mos tashxis topilmadi. Nom, MKB kodi yoki qidiruv guruhini o‘zgartiring.'));
      host.replaceChildren(frag); return;
    }
    var groups = [], map = {};
    listData.forEach(function (d) {
      var c = d.category || 'other';
      if (!map[c]) { map[c] = []; groups.push(c); }
      map[c].push(d);
    });
    var collapse = !q && filter === 'all' && listData.length > 80;
    groups.forEach(function (cat) {
      var items = map[cat], sec = node('section', 'ur-proto-group uzpp-group');
      var isOpen = !collapse || !!open[cat];
      var h = node('h3', 'ur-proto-heading uzpp-head');
      h.setAttribute('role', 'button'); h.tabIndex = 0;
      h.setAttribute('aria-expanded', String(isOpen));
      h.appendChild(D.createTextNode(label(cat)));
      h.appendChild(node('b', '', String(items.length)));
      if (collapse) h.insertAdjacentHTML('beforeend', svg('chev', 'uzpp-chev'));
      sec.appendChild(h);
      var body = node('div', 'uzpp-body');
      if (!isOpen) body.hidden = true;
      function fill() {
        if (body.dataset.filled) return; body.dataset.filled = '1';
        var f2 = D.createDocumentFragment();
        items.forEach(function (d) {
          var b = node('button', 'ur-proto-card'); b.type = 'button'; b.dataset.urProto = d.id;
          b.innerHTML = '<span class="ur-proto-symbol">' + svg(d._emerg ? 'alert' : 'pulse') + '</span>';
          var tx = node('span', 'ur-proto-text');
          tx.appendChild(node('span', 'ur-proto-name', d.name));
          tx.appendChild(node('span', 'ur-proto-code', 'MKB-10: ' + (d.icd || '—') + (d._emerg ? ' · Shoshilinch' : '') + (d._pro ? ' · PRO' : '')));
          b.appendChild(tx);
          b.insertAdjacentHTML('beforeend', svg('arrow', 'ur-proto-arrow'));
          f2.appendChild(b);
        });
        body.appendChild(f2);
      }
      if (isOpen) fill();
      if (collapse) {
        var toggle = function () {
          var now = body.hidden; body.hidden = !now; open[cat] = now;
          h.setAttribute('aria-expanded', String(now)); if (now) fill();
        };
        h.addEventListener('click', toggle);
        h.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      }
      sec.appendChild(body);
      frag.appendChild(sec);
    });
    host.replaceChildren(frag);
  }
  function search(q) {
    q = String(q || '').trim().toLocaleLowerCase();
    var res = records().filter(function (r) {
      return (filter === 'all' || r.data.category === filter) && (!q || r.text.indexOf(q) >= 0);
    });
    if (q) {
      /* Nomi yoki MKB kodi mos kelganlar — birinchi */
      res = res.map(function (r, i) {
        var n = String(r.data.name || '').toLocaleLowerCase(), c = String(r.data.icd || '').toLocaleLowerCase();
        return { r: r, i: i, s: n.indexOf(q) >= 0 ? 0 : c.indexOf(q) === 0 ? 1 : 2 };
      }).sort(function (a, b) { return a.s - b.s || a.i - b.i; }).map(function (x) { return x.r; });
    }
    render(res.map(function (r) { return r.data; }), q);
  }
  function chips() {
    var host = D.getElementById('protoChips'); if (!host) return;
    var counts = { all: 0 }, cats = [];
    records().forEach(function (r) {
      var c = r.data.category || 'other'; counts.all++;
      if (!(c in counts)) { counts[c] = 0; cats.push(c); }
      counts[c]++;
    });
    host.replaceChildren();
    ['all'].concat(cats).forEach(function (cat) {
      var b = node('button', 'proto-chip' + (filter === cat ? ' active' : ''));
      b.type = 'button'; b.dataset.urCategory = cat; b.setAttribute('data-uzpp', '1'); b.setAttribute('aria-pressed', String(filter === cat));
      b.appendChild(D.createTextNode(cat === 'all' ? 'Barchasi' : label(cat)));
      b.appendChild(node('b', '', String(counts[cat])));
      b.addEventListener('click', function () { W.protoFilter(cat, b); });
      host.appendChild(b);
    });
  }
  function protoFilter(cat, el) {
    filter = cat || 'all';
    Array.prototype.forEach.call(D.querySelectorAll('#protoChips .proto-chip'), function (b) {
      var on = b === el || b.dataset.urCategory === filter;
      b.classList.toggle('active', on); b.setAttribute('aria-pressed', String(on));
    });
    search((D.getElementById('protoSearchInput') || {}).value || '');
  }
  function protoInit() { chips(); search((D.getElementById('protoSearchInput') || {}).value || ''); }
  search.__uzpp = chips.__uzpp = protoFilter.__uzpp = protoInit.__uzpp = render.__uzpp = true;

  function installCatalog() {
    if (W.protoSearch && W.protoSearch.__uzpp) return false;
    W.renderProtoList = render; W.protoSearch = search; W.buildProtoChips = chips;
    W.protoFilter = protoFilter; W.protoInit = protoInit;
    /* Boshqa qatlam chizgan ro'yxatni darhol o'zimiznikiga almashtiramiz */
    if (D.getElementById('protoResultList')) protoInit();
    return true;
  }
  /* Eski qatlamlar o'z yopiq (closure) funksiyalari bilan ro'yxatni qayta
     chizib yuborsa — bizning ro'yxatni tiklaymiz. Faqat belgimiz yo'qolganda
     ishlaydi; sekundiga ko'pi bilan 10 marta (cheksiz kurash bo'lmaydi). */
  var guardBudget = 0, guardAt = 0;
  function guardHost(id, sel, fn) {
    var host = D.getElementById(id);
    if (!host || host.__uzppGuard || typeof MutationObserver !== 'function') return;
    host.__uzppGuard = true;
    var pending = false;
    new MutationObserver(function () {
      if (pending || host.querySelector(sel)) return;
      var now = Date.now();
      if (now - guardAt > 1000) { guardAt = now; guardBudget = 0; }
      if (++guardBudget > 10) return;
      pending = true;
      W.requestAnimationFrame(function () {
        pending = false;
        if (!host.querySelector(sel)) { try { fn(); } catch (e) {} }
      });
    }).observe(host, { childList: true });
  }
  function guards() {
    guardHost('protoResultList', '[data-uzpp]', function () { search((D.getElementById('protoSearchInput') || {}).value || ''); });
    guardHost('protoChips', '[data-uzpp]', chips);
  }

  function refresh() {
    cache = null;
    if (!installCatalog() && D.getElementById('protoResultList')) protoInit();
  }
  NS.refresh = refresh;

  /* ── Modal: qisqa xulosa + manba bo'limi (faqat PRO yozuvlar uchun) ── */
  var currentId = '';
  function wrapModal() {
    var o = W.openProtoModal;
    if (typeof o !== 'function' || o.__uzpp) return;
    var w = function (id) { currentId = String(id || ''); return o.apply(this, arguments); };
    for (var k in o) { try { w[k] = o[k]; } catch (e) {} }
    w.__urModal = true; w.__umRecent = true; w.__uzpp = true;
    W.openProtoModal = w;
  }
  function wrapTab() {
    var t = W.renderProtoTab;
    if (typeof t !== 'function' || t.__uzpp) return;
    var w = function (idx) {
      var r = t.apply(this, arguments);
      try { decorate(idx); } catch (e) { try { console.warn('[UZMED Protokol PRO]', e); } catch (_) {} }
      return r;
    };
    w.__uzpp = true;
    W.renderProtoTab = w;
  }
  function section(title, items, cls) {
    items = list(items); if (!items.length) return null;
    var s = node('div', 'proto-section ' + (cls || ''));
    s.appendChild(node('div', 'proto-label', title));
    var ol = node('ol', 'proto-step-list');
    items.forEach(function (x, i) {
      var li = node('li', 'proto-step-item');
      li.appendChild(node('span', 'proto-step-num', String(i + 1)));
      li.appendChild(node('span', 'proto-step-text', x));
      ol.appendChild(li);
    });
    s.appendChild(ol);
    return s;
  }
  function decorate(idx) {
    var d = (W.PROTOCOL_DB || {})[currentId];
    var body = D.getElementById('protoBody');
    if (!d || !d._pro || !body) return;
    var name = D.getElementById('protoModalName');
    if (name && name.textContent !== d.name) return;           /* boshqa protokol ochiq */
    if (idx === 0 || idx === 1) {
      var box = node('div', 'proto-section uzpp-summary');
      box.appendChild(node('div', 'proto-label', '1 daqiqada: asosiy nuqtalar'));
      var rows = [
        ['Holat', d._emerg ? 'Shoshilinch holat — kechiktirmang' : 'Rejali tashxis va davolash'],
        ['Asosiy belgilar', list(d.symptoms).slice(0, 2).join(' · ')],
        ['Tashxisni tasdiqlash', list(d._confirm).slice(0, 1).join(' · ')],
        ['Birinchi qadam', list(d._first).slice(0, 2).join(' · ')],
        ['Yo‘llanma', list(d._referral).slice(0, 1).join(' · ')]
      ];
      rows.forEach(function (r) {
        if (!r[1]) return;
        var p = node('p', 'uzpp-row');
        p.appendChild(node('b', '', r[0] + ': '));
        p.appendChild(D.createTextNode(r[1]));
        box.appendChild(p);
      });
      body.insertBefore(box, body.firstChild);
    }
    if (idx === 0 && d._patient) {
      var pi = section('Bemorga tushuntirish', [d._patient]);
      if (pi) body.appendChild(pi);
    }
    var src = section('Manba va holat', [].concat(
      list(d.sources).map(function (s) { return 'Manba: ' + s; }),
      ['Ma’lumot olingan joy: ' + d._origin],
      ['Holati: tasdiqlanmagan (_verified:false). Dozalar va tavsiyalarni bemorning yoshi, vazni va ahvoliga hamda SSV 273-buyruq va joriy klinik protokollarga solishtirib, shifokor o‘zi hal qiladi.']
    ), 'uzpp-source');
    if (src) body.appendChild(src);
  }

  /* ── CSS ── */
  var CSS = [
    '.uzpp-lock{display:flex;align-items:center;gap:12px;margin:0 0 14px;padding:14px;border-radius:16px;',
    ' background:linear-gradient(135deg,rgba(91,92,230,.10),rgba(14,165,233,.08));border:1px solid rgba(91,92,230,.25)}',
    '.uzpp-lock-ic{flex:0 0 40px;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;',
    ' background:rgba(91,92,230,.14);color:#4f46e5}',
    '.uzpp-lock-ic svg{width:20px;height:20px}',
    '.uzpp-lock-tx{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:4px}',
    '.uzpp-lock-tx b{font-size:14px;line-height:1.3}',
    '.uzpp-lock-tx span{font-size:12px;line-height:1.5;opacity:.78}',
    '.uzpp-lock-btn{flex:0 0 auto;padding:9px 12px;border-radius:11px;background:#4f46e5;color:#fff!important;',
    ' font-weight:700;font-size:12.5px;text-decoration:none;white-space:nowrap}',
    '.uzpp-head{cursor:pointer;user-select:none;display:flex;align-items:center;gap:8px}',
    '.uzpp-head .uzpp-chev{width:18px;height:18px;margin-left:auto;transition:transform .2s ease;opacity:.6}',
    '.uzpp-head[aria-expanded="true"] .uzpp-chev{transform:rotate(180deg)}',
    '.uzpp-head:focus-visible{outline:2px solid #4f46e5;outline-offset:3px;border-radius:8px}',
    '.uzpp-body:not([hidden]){display:contents}',
    '.uzpp-body[hidden]{display:none!important}',
    '.uzpp-lock{grid-column:1/-1}',
    '.uzpp-summary{border-left:3px solid #4f46e5!important}',
    '.uzpp-row{margin:6px 0 0;font-size:13px;line-height:1.55}',
    '.uzpp-source{opacity:.9}',
    '@media (max-width:420px){.uzpp-lock{flex-wrap:wrap}.uzpp-lock-btn{width:100%;text-align:center}}',
    '@media (prefers-reduced-motion:reduce){.uzpp-head .uzpp-chev{transition:none}}'
  ].join('\n');
  function injectCss() {
    if (D.getElementById('uzpp-css') || !D.head) return;
    var st = D.createElement('style'); st.id = 'uzpp-css'; st.textContent = CSS; D.head.appendChild(st);
  }

  /* ── Ishga tushirish ── */
  var tries = 0, lastAccess = null;
  function tick() {
    injectCss();
    if (!sourcesReady() || !D.getElementById('protoResultList')) return false;
    if (!NS._applied) applyAccess(true);
    installCatalog(); guards();
    wrapModal(); wrapTab();
    return true;
  }
  (function boot() {
    var ok = false;
    try { ok = tick(); } catch (e) { try { console.warn('[UZMED Protokol PRO]', e); } catch (_) {} }
    if (ok || ++tries > 240) {   /* ~60 s dan keyin to'xtaydi */
      if (ok) watch();
      return;
    }
    W.setTimeout(boot, 250);
  })();

  /* Kirish holati o'zgarsa (login/logout/PRO faollashdi) — qayta qo'llash.
     Faqat sahifa ko'rinib turganda, 3 s da bir marta, yengil tekshiruv. */
  function watch() {
    var settle = 0;
    function check() {
      try {
        if (!D.hidden) {
          checkBilling(false);
          var a = hasAccess();
          if (a !== lastAccess) { lastAccess = a; applyAccess(true); }
          /* Boshqa qatlamlar katalog yoki modalni qayta o'rnatgan bo'lsa — tiklash */
          installCatalog(); wrapModal(); wrapTab();
        }
      } catch (e) {}
      W.setTimeout(check, ++settle < 60 ? 1000 : 3000);
    }
    lastAccess = hasAccess();
    W.addEventListener('uzmed:auth-change', function () { checkBilling(true); });
    W.addEventListener('focus', function () { checkBilling(false); });
    checkBilling(true);
    check();
  }
})(window, document);
