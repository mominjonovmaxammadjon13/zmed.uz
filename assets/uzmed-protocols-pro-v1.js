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

  var NS = W.UZMEDProtocolsPro = { version: '2.2', ready: false, allowed: false, count: 0, specialties: 0 };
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
      /* Tuzilgan maydonlar — ko'rinish uchun (prefikssiz) */
      _mx: {
        typical: list(c.typical), early: list(c.early), late: list(c.late), atypical: list(c.atypical),
        variants: list(c.variants), syndromes: list(c.syndromes),
        ask: list(h.questions), exam: list(ex.physical), vitals: list(ex.vitals),
        labs: arr(lb.required).filter(function (r) { return r && r.name; }).map(function (r) { return { t: clean(r.name), s: clean(r.why) }; }),
        labSigns: list(lb.signs),
        img: arr(im.required).filter(function (r) { return r && r.name; }).map(function (r) { return { t: clean(r.name), s: clean(r.why) }; }),
        imgFind: list(im.findings),
        ruleIn: list(dx.ruleIn), ruleOut: list(dx.ruleOut),
        ddx: arr(dx.ddx).map(function (x) { return x && x.dx ? { t: clean(x.dx), s: clean(x.hint) } : { t: clean(x), s: '' }; }).filter(function (x) { return x.t; }),
        risk: list(rk.factors), triggers: list(rk.triggers),
        emergency: list(mg.emergency), redFlags: list(d.redFlags), ebm: list(mg.ebm),
        followup: list(mg.followup), drugHist: list(h.drugs), allergyHist: list(h.allergy)
      },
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
    /* 3) Qo'shimcha protokollar (uzmed-protocols-extra-v1, rasmiy manbalar asosida) */
    arr(W.UZMED_PROTO_EXTRA).forEach(function (p) {
      if (!p || !p.id || !p.name || out[p.id]) return;
      if (dupOfOld(p.icd, p.name)) return;
      out[p.id] = p;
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

  /* ======================================================================
     KO'RINISH (v2): yo'nalishlar to'ri → kasalliklar ro'yxati → protokol.
     Faqat ko'rinish qatlami: PROTOCOL_DB ma'lumotlari o'zgartirilmaydi.
     ====================================================================== */

  /* ── Monoxrom chiziqli (stroke) ikonkalar ── */
  var IC = {
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/><path d="M8 12h2l1-2 2 4 1-2h2"/>',
    lungs: '<path d="M12 4v8m0 0-3 2m3-2 3 2"/><path d="M8.5 8C5.5 9 4 13.5 4 17c0 1.8 1 3 2.6 3C8.4 20 9 18.6 9 16.8V9.5"/><path d="M15.5 8c3 1 4.5 5.5 4.5 9 0 1.8-1 3-2.6 3-1.8 0-2.4-1.4-2.4-3.2V9.5"/>',
    stomach: '<path d="M10 3v3.5c0 1.6-1.2 2.4-2.5 3.3C6 10.9 5 12.4 5 14.5A6.5 6.5 0 0 0 11.5 21c4 0 7.5-3 7.5-7.5 0-2.6-1.8-4.5-4.2-4.5-1.6 0-2.8.8-2.8 2.3"/>',
    drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z"/>',
    kidney: '<path d="M9 4C5.5 4 4 7.5 4 12s1.5 8 5 8c2.2 0 3-1.6 3-3.6 0-1.8-1.6-2.6-1.6-4.4S12 9.8 12 7.6C12 5.5 10.8 4 9 4Z"/><path d="M15 9c1.6.5 2.5 2 2.5 3.8 0 1.6-.6 2.7-1.6 3.3"/>',
    flask: '<path d="M9 3h6M10 3v6l-4.5 8A2.6 2.6 0 0 0 7.8 21h8.4a2.6 2.6 0 0 0 2.3-4L14 9V3"/><path d="M7.5 15h9"/>',
    brain: '<path d="M9.5 4A3 3 0 0 0 6.6 6.3 3 3 0 0 0 4.5 11a3 3 0 0 0 1.3 4.9A3 3 0 0 0 12 17V5.5A2 2 0 0 0 9.5 4Z"/><path d="M14.5 4a3 3 0 0 1 2.9 2.3A3 3 0 0 1 19.5 11a3 3 0 0 1-1.3 4.9A3 3 0 0 1 12 17"/>',
    joint: '<path d="M7 3.5a2.2 2.2 0 1 0-3 3l4.5 4.5"/><path d="M17 20.5a2.2 2.2 0 1 0 3-3L15.5 13"/><circle cx="12" cy="12" r="3"/>',
    blood: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z"/><path d="M12 11v6M9 14h6"/>',
    virus: '<circle cx="12" cy="12" r="5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
    baby: '<circle cx="12" cy="8.5" r="4.5"/><path d="M5.5 21a6.5 6.5 0 0 1 13 0"/><path d="M10.5 8h.01M13.5 8h.01"/>',
    female: '<circle cx="12" cy="8.5" r="5"/><path d="M12 13.5V21M9 18h6"/>',
    ear: '<path d="M7 9.5a5.5 5.5 0 0 1 11 0c0 3.2-3 4-3 7a3 3 0 0 1-5.6 1.5"/><path d="M10.5 10a2 2 0 0 1 4 0c0 1.2-1.2 1.6-1.2 2.6"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
    bone: '<path d="M8.5 5.5 18.5 15.5M7 3.5a2 2 0 1 0-2.6 2.6 2 2 0 1 0 2.4 2.4l1.7-1.7M17 20.5a2 2 0 1 0 2.6-2.6 2 2 0 1 0-2.4-2.4l-1.7 1.7"/>',
    flower: '<circle cx="12" cy="12" r="2.5"/><path d="M12 3.5a3 3 0 0 1 0 6 3 3 0 0 1 0-6ZM12 14.5a3 3 0 0 1 0 6 3 3 0 0 1 0-6ZM3.5 12a3 3 0 0 1 6 0 3 3 0 0 1-6 0ZM14.5 12a3 3 0 0 1 6 0 3 3 0 0 1-6 0Z"/>',
    shield: '<path d="M12 3 5 6v5.5c0 4.4 3 7.6 7 9.5 4-1.9 7-5.1 7-9.5V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
    skin: '<rect x="3.5" y="5" width="17" height="14" rx="3"/><path d="M3.5 10c3 2 5.5-2 8.5 0s5.5-2 8.5 0"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    scan: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M8 12h8"/>',
    syringe: '<path d="m18 3 3 3M16.5 4.5l3 3M19 6 9 16l-3-3L16 3M7.5 14.5 3 19M11 8l2 2M8 11l2 2"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2V5Z"/><path d="M4 20a2 2 0 0 0 2 2h13v-4"/>',
    alert: '<path d="M12 4 2.8 19.5h18.4L12 4Z"/><path d="M12 10v4M12 17h.01"/>',
    pulse: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
    arrow: '<path d="m9 6 6 6-6 6"/>',
    back: '<path d="m15 6-6 6 6 6"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    flaskLab: '<path d="M9 3h6M10 3v6l-4.5 8A2.6 2.6 0 0 0 7.8 21h8.4a2.6 2.6 0 0 0 2.3-4L14 9V3"/>',
    pill: '<path d="M10.5 20.5a5 5 0 0 1-7-7l6-6a5 5 0 0 1 7 7l-6 6Z"/><path d="m8.5 8.5 7 7"/>',
    chat: '<path d="M4 5h16v11H9l-5 4V5Z"/>',
    route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8h6"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 7M21 20a6 6 0 0 0-4-5.6"/>'
  };
  function ic(name, cls) {
    return '<svg class="uzp-ic ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[name] || IC.pulse) + '</svg>';
  }

  /* ── Yo'nalishlar (ko'rinish guruhlari) ── */
  var GROUPS = [
    { key: 'allergo', label: 'Allergologiya', icon: 'flower', cats: ['allergiya', 'drug_allergy'] },
    { key: 'immuno', label: 'Klinik immunologiya', icon: 'shield', cats: ['immunologiya'] },
    { key: 'derma', label: 'Dermatologiya', icon: 'skin', cats: ['dermatologiya', 'infeksiya', 'mikologiya', 'parazitar'] },
    { key: 'revmo', label: 'Revmatologiya', icon: 'joint', cats: ['autoimmun', 'vaskulit', 'connective', 'Revmatologiya'] },
    { key: 'kardio', label: 'Kardiologiya', icon: 'heart', cats: ['Kardiologiya'] },
    { key: 'pulmo', label: 'Pulmonologiya', icon: 'lungs', cats: ['Pulmonologiya'] },
    { key: 'nevro', label: 'Nevrologiya', icon: 'brain', cats: ['Nevrologiya'] },
    { key: 'gastro', label: 'Gastroenterologiya', icon: 'stomach', cats: ['Gastroenterologiya'] },
    { key: 'endo', label: 'Endokrinologiya', icon: 'drop', cats: ['Endokrinologiya'] },
    { key: 'nefro', label: 'Nefrologiya', icon: 'kidney', cats: ['Nefrologiya'] },
    { key: 'urolog', label: 'Urologiya', icon: 'flask', cats: ['Urologiya'] },
    { key: 'gemat', label: 'Gematologiya', icon: 'blood', cats: ['Gematologiya'] },
    { key: 'infek', label: 'Infeksion kasalliklar', icon: 'virus', cats: ['Infeksion kasalliklar'] },
    { key: 'pediatr', label: 'Pediatriya', icon: 'baby', cats: ['Pediatriya'] },
    { key: 'gin', label: 'Akusherlik va ginekologiya', icon: 'female', cats: ['Akusherlik va ginekologiya'] },
    { key: 'lor', label: 'LOR (quloq, burun, tomoq)', icon: 'ear', cats: ['Otorinolaringologiya (LOR)'] },
    { key: 'oft', label: 'Oftalmologiya', icon: 'eye', cats: ['Oftalmologiya'] },
    { key: 'travma', label: 'Travmatologiya va ortopediya', icon: 'bone', cats: ['Travmatologiya va ortopediya'] }
  ];
  var CAT2G = {};
  GROUPS.forEach(function (g) { g.cats.forEach(function (c) { CAT2G[c] = g.key; }); });
  function groupOf(d) { return CAT2G[(d && d.category) || ''] || 'other'; }
  function groupByKey(k) {
    for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i].key === k) return GROUPS[i];
    return { key: 'other', label: 'Boshqa', icon: 'pulse', cats: [] };
  }
  function isEmerg(d) {
    if (!d) return false;
    if (d._emerg) return true;
    return /anafilak|status|shok|o.tkir og.ir|hayotga xavf|stivens|toksik epidermal|dress/i.test(String(d.name || ''));
  }

  /* ── Holat ── */
  var view = { spec: null, emerg: false };
  var cache = null, cacheSig = '';
  function records() {
    var db = W.PROTOCOL_DB || {}, keys = Object.keys(db), sig = keys.length + '|' + keys[keys.length - 1];
    if (cache && sig === cacheSig) return cache;
    cacheSig = sig;
    cache = keys.map(function (id) {
      var d = db[id] || {};
      return { id: id, data: d, g: groupOf(d), em: isEmerg(d), text: JSON.stringify(d).toLocaleLowerCase() };
    }).sort(function (a, b) {
      return (b.em - a.em) || String(a.data.name).localeCompare(String(b.data.name), 'uz');
    });
    return cache;
  }
  /* Qidiruv takliflari (uzmed-protocols-ui-v2) uchun */
  NS.records = records;
  NS.groupLabel = function (d) { return groupByKey(groupOf(d)).label; };
  function node(tag, cls, txt) {
    var e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e;
  }
  function inTelegram() {
    return !!(W.Telegram && W.Telegram.WebApp && W.Telegram.WebApp.initData) || /Telegram/i.test(navigator.userAgent || '');
  }
  function openPro(e) {
    if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) return;
    if (W.UZMEDProEntry && typeof W.UZMEDProEntry.open === 'function') { if (e) e.preventDefault(); W.UZMEDProEntry.open(); }
  }

  /* PRO taklifi (faqat PRO bo'lmaganlarga) */
  function lockedCard() {
    var box = node('div', 'uzp-lock');
    box.innerHTML = '<span class="uzp-badge uzp-badge-pro">' + ic('lock') + '</span>';
    var t = node('div', 'uzp-lock-tx');
    t.appendChild(node('b', '', 'Barcha mutaxassisliklar — UZMED PRO'));
    t.appendChild(node('span', '', (NS.specialties || 18) + ' yo‘nalish bo‘yicha yana ' + (NS.count || 0) + ' ta protokol. PRO yoki Admin akkaunt bilan ochiladi.'));
    box.appendChild(t);
    if (!inTelegram()) {
      var a = node('a', 'uzp-btn', 'PRO olish');
      a.href = '/assets/uzmed-pro-billing/index.html';
      a.addEventListener('click', openPro);
      box.appendChild(a);
    }
    return box;
  }

  /* Yo'nalishlar to'ri */
  function gridView(frag) {
    var counts = {}, em = {}, total = 0;
    records().forEach(function (r) { counts[r.g] = (counts[r.g] || 0) + 1; if (r.em) em[r.g] = (em[r.g] || 0) + 1; total++; });
    var locked = {};
    if (!NS.allowed && NS.ready) {
      Object.keys(built || {}).forEach(function (id) { var g = groupOf(built[id]); locked[g] = (locked[g] || 0) + 1; });
    }
    var head = node('div', 'uzp-head');
    head.appendChild(node('h3', 'uzp-h', 'Yo‘nalishlar'));
    head.appendChild(node('span', 'uzp-sub', total + ' ta protokol'));
    frag.appendChild(head);
    if (!NS.allowed && NS.ready && NS.count) frag.appendChild(lockedCard());
    var grid = node('div', 'uzp-grid');
    GROUPS.concat(counts.other ? [groupByKey('other')] : []).forEach(function (g) {
      var n = counts[g.key] || 0, lk = !n && locked[g.key];
      if (!n && !lk) return;
      var b = node('button', 'uzp-spec' + (lk ? ' is-locked' : ''));
      b.type = 'button';
      b.setAttribute('aria-label', g.label + (lk ? ', PRO' : ', ' + n + ' ta protokol'));
      b.innerHTML = '<span class="uzp-badge">' + ic(g.icon) + '</span>' + (lk ? '<span class="uzp-spec-lock">' + ic('lock') + '</span>' : '');
      var tx = node('span', 'uzp-spec-tx');
      tx.appendChild(node('b', '', g.label));
      tx.appendChild(node('small', '', lk ? 'PRO · ' + lk + ' ta' : n + ' ta' + (em[g.key] ? ' · ' + em[g.key] + ' shoshilinch' : '')));
      b.appendChild(tx);
      b.addEventListener('click', function () {
        if (lk) { if (!inTelegram() && W.UZMEDProEntry && W.UZMEDProEntry.open) W.UZMEDProEntry.open(); else setNote('Bu yo‘nalish UZMED PRO yoki Admin akkaunt bilan ochiladi.'); return; }
        view.spec = g.key; view.emerg = false; searchNow(); scrollTop();
      });
      grid.appendChild(b);
    });
    frag.appendChild(grid);
  }

  /* Kasalliklar ro'yxati (bitta guruhlangan karta) */
  function rowsCard(list, showGroup) {
    var card = node('div', 'uzp-list');
    list.forEach(function (r) {
      var d = r.data, b = node('button', 'uzp-row');
      b.type = 'button'; b.dataset.urProto = r.id;
      var tx = node('span', 'uzp-row-tx');
      tx.appendChild(node('span', 'uzp-row-name', clean(d.name)));
      var meta = (d.icd ? 'MKB-10: ' + clean(d.icd) : 'MKB kodi ko‘rsatilmagan') + (showGroup ? ' · ' + groupByKey(r.g).label : '');
      tx.appendChild(node('span', 'uzp-row-meta', meta));
      b.appendChild(tx);
      if (r.em) b.appendChild(node('span', 'uzp-tag-em', 'Shoshilinch'));
      b.insertAdjacentHTML('beforeend', ic('arrow', 'uzp-row-arrow'));
      card.appendChild(b);
    });
    return card;
  }
  var LIMIT = 60;
  function specView(frag, list, q) {
    var g = groupByKey(view.spec);
    var bar = node('div', 'uzp-bar');
    var back = node('button', 'uzp-back'); back.type = 'button';
    back.innerHTML = ic('back') + '<span>Yo‘nalishlar</span>';
    back.addEventListener('click', function () { view.spec = null; view.emerg = false; searchNow(); scrollTop(); });
    bar.appendChild(back);
    frag.appendChild(bar);
    var head = node('div', 'uzp-spec-head');
    head.innerHTML = '<span class="uzp-badge uzp-badge-lg">' + ic(g.icon) + '</span>';
    var t = node('div', '');
    t.appendChild(node('h3', 'uzp-h', g.label));
    t.appendChild(node('span', 'uzp-sub', list.length + ' ta protokol'));
    head.appendChild(t);
    frag.appendChild(head);
    var emN = list.filter(function (r) { return r.em; }).length;
    if (emN && !q) {
      var seg = node('div', 'uzp-seg');
      [['all', 'Barchasi · ' + list.length], ['em', 'Shoshilinch · ' + emN]].forEach(function (o) {
        var s = node('button', 'uzp-seg-b' + ((o[0] === 'em') === view.emerg ? ' on' : ''), o[1]);
        s.type = 'button'; s.setAttribute('aria-pressed', String((o[0] === 'em') === view.emerg));
        s.addEventListener('click', function () { view.emerg = o[0] === 'em'; searchNow(); });
        seg.appendChild(s);
      });
      frag.appendChild(seg);
    }
    var shown = view.emerg ? list.filter(function (r) { return r.em; }) : list;
    if (!shown.length) frag.appendChild(node('div', 'uzp-empty', 'Mos protokol topilmadi.'));
    else frag.appendChild(rowsCard(shown, false));
    if (view.spec === 'allergo' && !q) { var at = atlasCard(); if (at) frag.appendChild(at); }
  }
  function resultsView(frag, list, q) {
    var head = node('div', 'uzp-head');
    head.appendChild(node('h3', 'uzp-h', 'Qidiruv natijalari'));
    head.appendChild(node('span', 'uzp-sub', list.length + ' ta'));
    frag.appendChild(head);
    if (!list.length) {
      frag.appendChild(node('div', 'uzp-empty', 'Hech narsa topilmadi. Kasallik nomi, MKB kodi (masalan J45) yoki belgini yozing.'));
      return;
    }
    var part = list.slice(0, LIMIT);
    frag.appendChild(rowsCard(part, true));
    if (list.length > LIMIT) {
      var more = node('button', 'uzp-more', 'Yana ' + (list.length - LIMIT) + ' ta ko‘rsatish'); more.type = 'button';
      more.addEventListener('click', function () { LIMIT += 120; searchNow(); });
      frag.appendChild(more);
    }
  }

  var noteText = '';
  function setNote(t) { noteText = t || ''; searchNow(); W.setTimeout(function () { noteText = ''; }, 50); }

  function render(listData, q) {
    var host = D.getElementById('protoResultList'); if (!host) return;
    q = String(q || '').trim();
    var frag = D.createDocumentFragment();
    /* ur-result-count — boshqa qatlam kuzatuvchisi uchun belgi (ko'rinmaydi) */
    var cnt = node('p', 'ur-result-count uzp-hidden', ''); cnt.setAttribute('data-uzpp', '1');
    frag.appendChild(cnt);
    if (noteText) frag.appendChild(node('div', 'uzp-note', noteText));
    var byId = {}; records().forEach(function (r) { byId[r.id] = r; });
    var list = (listData || []).map(function (d) { return byId[d.id]; }).filter(Boolean);
    if (q) resultsView(frag, list, q);
    else if (view.spec) specView(frag, list, q);
    else gridView(frag);
    host.replaceChildren(frag);
  }
  function searchCore(q) {
    q = String(q || '').trim().toLocaleLowerCase();
    var res = records().filter(function (r) {
      if (!q) return view.spec ? r.g === view.spec : true;
      /* 1–2 harfda faqat nom yoki MKB kodi bo'yicha (butun matn juda ko'p mos keladi) */
      if (q.length < 3) {
        var nm = String(r.data.name || '').toLocaleLowerCase(), cd = String(r.data.icd || '').toLocaleLowerCase();
        return nm.indexOf(q) === 0 || nm.indexOf(' ' + q) >= 0 || cd.indexOf(q) >= 0;
      }
      return r.text.indexOf(q) >= 0;
    });
    if (q) {
      res = res.map(function (r, i) {
        var n = String(r.data.name || '').toLocaleLowerCase(), c = String(r.data.icd || '').toLocaleLowerCase();
        return { r: r, i: i, s: n.indexOf(q) === 0 ? 0 : n.indexOf(q) >= 0 ? 1 : c.indexOf(q) === 0 ? 2 : 3 };
      }).sort(function (a, b) { return a.s - b.s || a.i - b.i; }).map(function (x) { return x.r; });
    }
    render(res.map(function (r) { return r.data; }), q);
  }
  function search(q) { LIMIT = q ? LIMIT : 60; searchCore(q); }
  function searchNow() { searchCore((D.getElementById('protoSearchInput') || {}).value || ''); }
  function scrollTop() {
    try {
      var sc = D.getElementById('assosi-screen'), w = D.getElementById('protoSearchWrap');
      if (sc && w) { var y = w.offsetTop - 8; if (sc.scrollTop > y) sc.scrollTo({ top: y, behavior: 'smooth' }); }
    } catch (e) {}
  }
  /* Eski chip ro'yxati (yashirin) — boshqa qatlamlar mos ishlashi uchun saqlanadi */
  function chips() {
    var host = D.getElementById('protoChips'); if (!host) return;
    host.replaceChildren();
    var b = node('button', 'proto-chip active'); b.type = 'button';
    b.dataset.urCategory = 'all'; b.setAttribute('data-uzpp', '1'); b.textContent = 'Barchasi';
    host.appendChild(b);
  }
  function protoFilter(cat) {
    if (!cat || cat === 'all') view.spec = null;
    else view.spec = CAT2G[cat] || (groupByKey(cat).key !== 'other' ? cat : null);
    view.emerg = false;
    searchNow();
  }
  function protoInit() { chips(); searchNow(); tools(); }
  search.__uzpp = chips.__uzpp = protoFilter.__uzpp = protoInit.__uzpp = render.__uzpp = true;

  function installCatalog() {
    if (W.protoSearch && W.protoSearch.__uzpp) return false;
    W.renderProtoList = render; W.protoSearch = search; W.buildProtoChips = chips;
    W.protoFilter = protoFilter; W.protoInit = protoInit;
    if (D.getElementById('protoResultList')) protoInit();
    return true;
  }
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
    guardHost('protoResultList', '[data-uzpp]', searchNow);
    guardHost('protoChips', '[data-uzpp]', chips);
  }
  function refresh() {
    cache = null;
    if (!installCatalog() && D.getElementById('protoResultList')) protoInit();
  }
  NS.refresh = refresh;

  /* ── Qo'shimcha bo'limlar: eski kartalar bir xil uslubda (asl elementlar bosiladi) ── */
  /* Eski "Allergologiya ma'lumotnomasi" (MKB kodlari bo'yicha 11 ta ro'yxat) —
     alohida karta emas, Allergologiya yo'nalishi ichida ko'rsatiladi. */
  function atlasItems() {
    var sc = D.getElementById('assosi-screen'); if (!sc) return [];
    var out = [];
    Array.prototype.forEach.call(sc.querySelectorAll(':scope > .cat-item, :scope > .cat-list > .cat-item'), function (el) {
      if (/showCatScreen/.test(el.getAttribute('onclick') || '')) out.push(el);
    });
    return out;
  }
  function atlasCard() {
    var items = atlasItems(); if (!items.length) return null;
    var wrap = node('section', 'uzp-atlas');
    var h = node('div', 'uzp-head');
    h.appendChild(node('h3', 'uzp-h', 'MKB-10 kodlari bo‘yicha ro‘yxatlar'));
    h.appendChild(node('span', 'uzp-sub', items.length + ' ta guruh'));
    wrap.appendChild(h);
    var card = node('div', 'uzp-list');
    items.forEach(function (el) {
      var t = clean(el.textContent).replace(/[›>]\s*$/, '').trim();
      var b = node('button', 'uzp-row'); b.type = 'button';
      var tx = node('span', 'uzp-row-tx');
      tx.appendChild(node('span', 'uzp-row-name', t));
      tx.appendChild(node('span', 'uzp-row-meta', 'Kasalliklar va MKB kodlari ro‘yxati'));
      b.appendChild(tx);
      b.insertAdjacentHTML('beforeend', ic('arrow', 'uzp-row-arrow'));
      b.addEventListener('click', function () { try { el.click(); } catch (e) {} });
      card.appendChild(b);
    });
    wrap.appendChild(card);
    return wrap;
  }
  /* Protokollar bo'limidagi takroriy bloklar menyuda bor — bu yerda yashiriladi */
  function tools() {
    var sc = D.getElementById('assosi-screen'); if (!sc) return;
    var old = D.getElementById('uzpTools'); if (old) old.remove();
    sc.classList.add('uzp-on');
  }

  /* ======================================================================
     PROTOKOL OYNASI: 4 ta tushunarli bo'lim, barcha protokollar uchun bir xil
     ====================================================================== */
  var TABS = [['short', 'Qisqacha'], ['dx', 'Tashxis'], ['tx', 'Davolash'], ['fu', 'Kuzatuv']];
  var currentId = '';
  function currentProto() {
    var db = W.PROTOCOL_DB || {}, d = db[currentId];
    var nm = (D.getElementById('protoModalName') || {}).textContent || '';
    if (d && (!nm || d.name === nm)) return d;
    for (var k in db) if (db[k] && db[k].name === nm) { currentId = k; return db[k]; }
    return d || null;
  }
  function buildTabs() {
    var el = D.getElementById('protoTabs'); if (!el) return;
    el.replaceChildren();
    TABS.forEach(function (t, i) {
      var b = node('button', 'proto-tab' + (i === 0 ? ' active' : ''), t[1]);
      b.type = 'button'; b.setAttribute('role', 'tab');
      b.addEventListener('click', function () { W.renderProtoTab(i); });
      el.appendChild(b);
    });
  }
  buildTabs.__uzpp = true;

  function L() { return list.apply(null, arguments); }
  function sec(title, icon, items, opt) {
    opt = opt || {};
    var arrItems = opt.rows ? items : L(items);
    if (!arrItems || !arrItems.length) return null;
    var s = node('section', 'uzp-sec' + (opt.cls ? ' ' + opt.cls : ''));
    var h = node('h4', 'uzp-sec-h');
    h.innerHTML = '<span class="uzp-sec-ic">' + ic(icon) + '</span>';
    h.appendChild(D.createTextNode(title));
    s.appendChild(h);
    if (opt.rows) {
      arrItems.forEach(function (r) {
        var p = node('div', 'uzp-kv');
        p.appendChild(node('b', '', r.t));
        if (r.s) p.appendChild(node('span', '', r.s));
        s.appendChild(p);
      });
    } else {
      var ul = node('ul', 'uzp-ul');
      var max = opt.max || 0, hidden = [];
      arrItems.forEach(function (x, i) {
        var li = node('li', '', x);
        if (max && i >= max) { li.hidden = true; hidden.push(li); }
        ul.appendChild(li);
      });
      s.appendChild(ul);
      if (hidden.length) {
        var more = node('button', 'uzp-sec-more', 'Yana ' + hidden.length + ' ta'); more.type = 'button';
        more.addEventListener('click', function () { hidden.forEach(function (li) { li.hidden = false; }); more.remove(); });
        s.appendChild(more);
      }
    }
    return s;
  }
  function sub(title, items) {
    items = L(items); if (!items.length) return null;
    var w = node('div', 'uzp-subsec');
    w.appendChild(node('div', 'uzp-subsec-h', title));
    var ul = node('ul', 'uzp-ul'); items.forEach(function (x) { ul.appendChild(node('li', '', x)); });
    w.appendChild(ul);
    return w;
  }
  function splitDash(arrStr) {
    return L(arrStr).map(function (x) {
      var m = x.split(/\s+[—–-]\s+/);
      return m.length > 1 ? { t: m[0], s: m.slice(1).join(' — ') } : { t: x, s: '' };
    });
  }
  function drugs(d) {
    var groups = [
      ['Birinchi qator', d.first_line], ['Muqobil', d.alternative],
      ['Kattalar', d.adultDose], ['Bolalar', d.pediatricDose],
      ['Kattalar — tizimli', d.adult && d.adult.systemic], ['Kattalar — mahalliy', d.adult && d.adult.topical],
      ['Chaqaloq (0–12 oy)', d.pediatric && d.pediatric.infant], ['Bola (1–17 yosh)', d.pediatric && d.pediatric.child]
    ].filter(function (g) { return arr(g[1]).some(function (x) { return x && (x.drug || x.name); }); });
    if (!groups.length) return null;
    var s = node('section', 'uzp-sec');
    var h = node('h4', 'uzp-sec-h'); h.innerHTML = '<span class="uzp-sec-ic">' + ic('pill') + '</span>';
    h.appendChild(D.createTextNode('Dorilar va dozalar')); s.appendChild(h);
    groups.forEach(function (g) {
      if (groups.length > 1) s.appendChild(node('div', 'uzp-subsec-h', g[0]));
      arr(g[1]).forEach(function (x) {
        if (!x) return;
        var n = clean(x.drug || x.name);
        var c = node('button', 'uzp-drug'); c.type = 'button';
        c.appendChild(node('b', '', n));
        var meta = [x.dose, x.route, x.frequency, x.duration].map(clean).filter(function (v) { return v && v !== '—'; }).join(' · ');
        if (meta) c.appendChild(node('span', '', meta));
        if (typeof W.openTashxisMedicine === 'function') {
          c.appendChild(node('small', '', 'Dori haqida batafsil'));
          c.addEventListener('click', function () { try { W.openTashxisMedicine(n); } catch (e) {} });
        } else c.disabled = true;
        s.appendChild(c);
      });
    });
    return s;
  }
  function alertBox(title, items, max) {
    items = L(items); if (!items.length) return null;
    var s = node('section', 'uzp-alert');
    var h = node('h4', 'uzp-sec-h'); h.innerHTML = '<span class="uzp-sec-ic">' + ic('alert') + '</span>';
    h.appendChild(D.createTextNode(title)); s.appendChild(h);
    var ul = node('ul', 'uzp-ul');
    items.slice(0, max || 99).forEach(function (x) { ul.appendChild(node('li', '', x)); });
    s.appendChild(ul);
    return s;
  }
  function add(body, el) { if (el) body.appendChild(el); }

  function tabShort(d, body) {
    var m = d._mx;
    if (d._pro) {
      var box = node('section', 'uzp-sum');
      var rows = [
        ['Holat', isEmerg(d) ? 'Shoshilinch — kechiktirmang' : 'Rejali tashxis va davolash'],
        ['Tasdiqlash', L(d._confirm)[0]],
        ['Birinchi qadam', L(d._first).slice(0, 2).join(' · ')],
        ['Yo‘llanma', L(d._referral)[0]]
      ];
      rows.forEach(function (r) {
        if (!r[1]) return;
        var p = node('div', 'uzp-sum-row');
        p.appendChild(node('span', 'uzp-sum-k', r[0]));
        p.appendChild(node('span', 'uzp-sum-v', r[1]));
        box.appendChild(p);
      });
      add(body, box);
    }
    if (m) add(body, alertBox('Xavf belgilari', m.redFlags, 4));
    else if (L(d.emergency).length && isEmerg(d)) add(body, alertBox('Shoshilinch', d.emergency, 4));
    if (!m) add(body, sec('Ta’rif', 'info', [].concat(arr(d.definition).length ? arr(d.definition) : arr(d.description))));
    if (m) {
      var s = sec('Klinik ko‘rinish', 'pulse', m.typical);
      if (s) {
        add(s, sub('Erta belgilar', m.early)); add(s, sub('Kech belgilar', m.late));
        add(s, sub('Atipik kechish', m.atypical)); add(s, sub('Klinik variantlar', m.variants));
        body.appendChild(s);
      }
    } else add(body, sec('Asosiy belgilar', 'pulse', d.symptoms, { max: 8 }));
    if (d._patient) add(body, sec('Bemorga tushuntirish', 'chat', [d._patient]));
  }
  function tabDx(d, body) {
    var m = d._mx;
    if (m) {
      add(body, sec('Tashxisni tasdiqlaydi', 'check', m.ruleIn));
      add(body, sec('Anamnezda so‘rang', 'chat', m.ask));
      add(body, sec('Ko‘rik', 'users', L(m.exam, m.vitals)));
      var labs = m.labs.concat(m.img);
      add(body, sec('Tekshiruvlar', 'flaskLab', labs, { rows: true }));
      add(body, sec('Natijalarda nimaga qarash kerak', 'list', L(m.labSigns, m.imgFind)));
      add(body, sec('Farqlash (differensial)', 'route', m.ddx, { rows: true }));
      add(body, sec('Istisno qiling', 'alert', m.ruleOut));
      add(body, sec('Xavf omillari', 'info', L(m.risk, m.triggers)));
    } else {
      add(body, sec('Tashxis mezonlari', 'check', L(d.criteria, d.diagnostics)));
      add(body, sec('Tekshiruvlar', 'flaskLab', d.laboratory));
      add(body, sec('Farqlash (differensial)', 'route', splitDash(d.differential), { rows: true }));
      add(body, sec('Sabablari', 'info', L(d.etiology, d.risk)));
      add(body, sec('Kelib chiqish mexanizmi', 'list', d.pathogenesis));
    }
  }
  function tabTx(d, body) {
    var m = d._mx;
    if (m || isEmerg(d)) add(body, alertBox('Shoshilinch yordam', m ? m.emergency : d.emergency));
    else add(body, sec('Og‘ir holat yoki asoratda', 'alert', d.emergency, { cls: 'uzp-warn' }));
    add(body, sec('Davolash rejasi', 'list', m ? m.ebm : d.treatment));
    add(body, sec('Davoni kuchaytirish', 'route', d.escalation));
    add(body, sec('Biologik va immunoterapiya', 'shield', L(d.biologics, d.immunotherapy)));
    add(body, drugs(d));
    add(body, sec('Qarshi ko‘rsatmalar', 'alert', d.contraindications, { cls: 'uzp-warn' }));
    add(body, sec('Nojo‘ya ta’sirlar', 'info', d.sideEffects));
    add(body, sec('Dori o‘zaro ta’siri', 'pill', d.interactions));
    add(body, sec('Homiladorlik va emizish', 'female', L(d.pregnancy, d.lactation)));
    add(body, sec('Yoshga oid', 'baby', d.ageRestrictions));
    add(body, sec('Ehtiyot choralari', 'info', m ? L(m.drugHist, m.allergyHist) : L(d.precautions, d.warnings)));
    add(body, sec('Yo‘llanma', 'route', d._referral));
  }
  function tabFu(d, body) {
    var m = d._mx;
    add(body, sec('Kuzatuv', 'clock', m ? m.followup : d.monitoring));
    add(body, sec('Asoratlar', 'alert', d.complications));
    add(body, sec('Profilaktika', 'shield', d.prevention));
    add(body, sec('Prognoz', 'pulse', d.prognosis));
    var src = L(d.sources);
    var s = node('section', 'uzp-sec uzp-foot');
    var h = node('h4', 'uzp-sec-h'); h.innerHTML = '<span class="uzp-sec-ic">' + ic('book') + '</span>';
    h.appendChild(D.createTextNode('Manba va holat')); s.appendChild(h);
    var ul = node('ul', 'uzp-ul');
    src.forEach(function (x) { ul.appendChild(node('li', '', x)); });
    if (d._origin) ul.appendChild(node('li', '', 'Olingan joyi: ' + d._origin));
    s.appendChild(ul);
    s.appendChild(node('p', 'uzp-foot-note', 'Tavsiyalar va dozalarni bemorning yoshi, vazni va ahvoliga hamda SSV 273-buyrug‘i va joriy klinik protokollarga solishtirib, shifokor o‘zi hal qiladi.'));
    body.appendChild(s);
  }
  function renderTab(idx) {
    idx = +idx || 0; if (idx < 0 || idx >= TABS.length) idx = 0;
    Array.prototype.forEach.call(D.querySelectorAll('#protoTabs .proto-tab'), function (t, i) {
      t.classList.toggle('active', i === idx); t.setAttribute('aria-selected', String(i === idx));
    });
    var d = currentProto(), body = D.getElementById('protoBody');
    if (!d || !body) return;
    var frag = D.createElement('div'); frag.className = 'uzp-modal';
    try {
      [tabShort, tabDx, tabTx, tabFu][idx](d, frag);
    } catch (e) { try { console.warn('[UZMED Protokol]', e); } catch (_) {} }
    if (!frag.children.length) frag.appendChild(node('div', 'uzp-empty', 'Bu bo‘limda ma’lumot yo‘q. Boshqa bo‘limni tanlang.'));
    body.replaceChildren(frag);
    body.scrollTop = 0;
  }
  renderTab.__uzpp = true;

  function wrapModal() {
    var o = W.openProtoModal;
    if (typeof o !== 'function' || o.__uzpp) return;
    var w = function (id) {
      currentId = String(id || '');
      var r = o.apply(this, arguments);
      try { decorateHeader(); } catch (e) {}
      return r;
    };
    for (var k in o) { try { w[k] = o[k]; } catch (e) {} }
    w.__urModal = true; w.__umRecent = true; w.__uzpp = true;
    W.openProtoModal = w;
  }
  /* Oyna sarlavhasi: yo'nalish ikonkasi va qisqa, tushunarli kod qatori */
  function decorateHeader() {
    var d = currentProto(); if (!d) return;
    var g = groupByKey(groupOf(d));
    var iconEl = D.getElementById('protoModalIcon');
    if (iconEl) { iconEl.innerHTML = ic(g.icon); iconEl.classList.add('uzp-modal-icon'); }
    var icd = D.getElementById('protoModalIcd');
    if (icd) icd.textContent = (d.icd ? 'MKB-10: ' + clean(d.icd) + ' · ' : '') + g.label + (isEmerg(d) ? ' · Shoshilinch' : '');
  }
  function wrapTab() {
    if (!W.renderProtoTab || !W.renderProtoTab.__uzpp) W.renderProtoTab = renderTab;
    if (!W.buildProtoTabs || !W.buildProtoTabs.__uzpp) W.buildProtoTabs = buildTabs;
  }

  /* ── CSS ── */
  var CSS = [
    '#assosi-screen.uzp-on > .cat-list,#assosi-screen.uzp-on > .cat-item,#assosi-screen.uzp-on > .banner-wrap{display:none!important}',
    '#assosi-screen.uzp-on #protoChips{display:none!important}',
    '#assosi-screen.uzp-on .ur-specialist-link,#assosi-screen.uzp-on #urTools,#assosi-screen.uzp-on #upHomeLink,#assosi-screen.uzp-on .um-home > .um-section-title{display:none!important}',
    '.uzp-atlas{margin-top:22px}',
    '.uzp-hidden{display:none!important}',
    '.uzp-ic{width:22px;height:22px;flex:none}',
    '.uzp-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:14px 2px 10px}',
    '.uzp-h{margin:0;font-size:19px;line-height:1.25;font-weight:750;letter-spacing:-.3px;color:var(--um-ink,#111)}',
    '.uzp-sub{font-size:13px;color:var(--um-muted,#6c6c70);font-weight:550}',
    '.uzp-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}',
    '@media (min-width:700px){.uzp-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}',
    '@media (min-width:1100px){.uzp-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}',
    '.uzp-spec{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:12px;min-height:112px;padding:14px;border-radius:18px;',
    ' border:1px solid var(--um-line,#e5e5ea);background:var(--um-surface,#fff);color:var(--um-ink,#111);text-align:left;cursor:pointer;font:inherit;',
    ' -webkit-tap-highlight-color:transparent;transition:transform .14s ease}',
    '.uzp-spec:active{transform:scale(.97)}',
    '.uzp-spec.is-locked{opacity:.62}',
    '.uzp-spec-lock{position:absolute;top:12px;right:12px;color:var(--um-muted,#6c6c70)}.uzp-spec-lock .uzp-ic{width:16px;height:16px}',
    '.uzp-spec-tx{display:flex;flex-direction:column;gap:3px;min-width:0}',
    '.uzp-spec-tx b{font-size:14.5px;line-height:1.3;font-weight:700}',
    '.uzp-spec-tx small{font-size:12px;color:var(--um-muted,#6c6c70);font-weight:550}',
    '.uzp-badge{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--um-tint,#e5f0fd);color:var(--um-accent,#0071e3);flex:none}',
    '.uzp-badge-lg{width:48px;height:48px}.uzp-badge-lg .uzp-ic{width:25px;height:25px}',
    '.uzp-badge-sm{width:34px;height:34px}.uzp-badge-sm .uzp-ic{width:19px;height:19px}',
    '.uzp-badge-pro{background:rgba(124,92,255,.14);color:#7c5cff}',
    '.uzp-lock{display:flex;align-items:center;gap:12px;margin:0 0 12px;padding:14px;border-radius:18px;border:1px solid rgba(124,92,255,.3);background:rgba(124,92,255,.07)}',
    '.uzp-lock-tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}',
    '.uzp-lock-tx b{font-size:14px;color:var(--um-ink,#111)}.uzp-lock-tx span{font-size:12.5px;line-height:1.45;color:var(--um-muted,#6c6c70)}',
    '.uzp-btn{flex:none;padding:10px 14px;border-radius:12px;background:#7c5cff;color:#fff!important;font-weight:700;font-size:13px;text-decoration:none;min-height:44px;display:inline-flex;align-items:center}',
    '@media (max-width:420px){.uzp-lock{flex-wrap:wrap}.uzp-btn{width:100%;justify-content:center}}',
    '.uzp-bar{margin:6px 0 4px}',
    '.uzp-back{display:inline-flex;align-items:center;gap:4px;min-height:44px;padding:0 8px 0 2px;border:0;background:none;color:var(--um-accent,#0071e3);font:inherit;font-size:15px;font-weight:600;cursor:pointer}',
    '.uzp-spec-head{display:flex;align-items:center;gap:12px;margin:2px 2px 12px}',
    '.uzp-seg{display:flex;gap:4px;padding:3px;margin:0 0 12px;border-radius:12px;background:var(--um-soft,#f2f2f7)}',
    '.uzp-seg-b{flex:1;min-height:36px;border:0;border-radius:9px;background:transparent;color:var(--um-muted,#6c6c70);font:inherit;font-size:13px;font-weight:650;cursor:pointer}',
    '.uzp-seg-b.on{background:var(--um-surface,#fff);color:var(--um-ink,#111);box-shadow:0 1px 3px rgba(0,0,0,.12)}',
    '.uzp-list{border-radius:16px;overflow:hidden;border:1px solid var(--um-line,#e5e5ea);background:var(--um-surface,#fff)}',
    '.uzp-row{display:flex;align-items:center;gap:12px;width:100%;min-height:58px;padding:11px 14px;border:0;border-top:1px solid var(--um-line,#e5e5ea);',
    ' background:transparent;color:var(--um-ink,#111);text-align:left;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '.uzp-list > .uzp-row:first-child{border-top:0}',
    '.uzp-row:active{background:var(--um-soft,#f2f2f7)}',
    '.uzp-row-tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}',
    '.uzp-row-name{font-size:15px;line-height:1.35;font-weight:600}',
    '.uzp-row-meta{font-size:12.5px;color:var(--um-muted,#6c6c70)}',
    '.uzp-row-arrow{width:18px;height:18px;color:var(--um-muted,#6c6c70);opacity:.7}',
    '.uzp-row[aria-expanded="true"] .uzp-row-arrow{transform:rotate(90deg)}',
    '.uzp-tag-em{flex:none;padding:3px 8px;border-radius:999px;background:rgba(229,57,53,.12);color:#d93025;font-size:11.5px;font-weight:700}',
    '.uzp-more{display:block;width:100%;min-height:44px;margin-top:10px;border:1px solid var(--um-line,#e5e5ea);border-radius:12px;background:var(--um-surface,#fff);color:var(--um-accent,#0071e3);font:inherit;font-weight:650;cursor:pointer}',
    '.uzp-empty,.uzp-note{padding:18px;border-radius:14px;background:var(--um-soft,#f2f2f7);color:var(--um-muted,#6c6c70);font-size:14px;line-height:1.5;text-align:center}',
    '.uzp-note{margin-bottom:10px;color:var(--um-ink,#111)}',
    '.uzp-tools{margin:22px 0 8px}.uzp-tools-h{margin:0 2px 10px}',
    '.uzp-sublist{border-top:1px solid var(--um-line,#e5e5ea);padding:4px 0 6px 60px}',
    '.uzp-subrow{display:block;width:100%;min-height:44px;padding:10px 14px 10px 0;border:0;border-top:1px solid var(--um-line,#e5e5ea);background:none;color:var(--um-ink,#111);font:inherit;font-size:14px;text-align:left;cursor:pointer}',
    '.uzp-sublist .uzp-subrow:first-child{border-top:0}',
    /* oyna */
    '.uzp-modal{display:flex;flex-direction:column;gap:12px}',
    '#protoModalIcon.uzp-modal-icon{display:grid!important;place-items:center;color:var(--um-accent,#0071e3)!important;background:var(--um-tint,#e5f0fd)!important;border-radius:50%!important}',
    '#protoModalIcon.uzp-modal-icon .uzp-ic{width:22px;height:22px}',
    '.uzp-sec,.uzp-sum,.uzp-alert{margin:0!important;padding:14px 16px!important;border-radius:16px!important;border:1px solid var(--um-line,#e5e5ea)!important;background:var(--um-surface,#fff)!important;color:var(--um-ink,#111)!important}',
    '.uzp-alert{border-color:rgba(229,57,53,.35)!important;background:rgba(229,57,53,.07)!important}',
    '.uzp-alert .uzp-sec-ic{color:#d93025}',
    '.uzp-warn .uzp-sec-ic{color:#d93025}',
    '.uzp-sec-h{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:15px;line-height:1.3;font-weight:700;color:var(--um-ink,#111)}',
    '.uzp-sec-ic{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--um-tint,#e5f0fd);color:var(--um-accent,#0071e3)}',
    '.uzp-sec-ic .uzp-ic{width:16px;height:16px}',
    '.uzp-alert .uzp-sec-ic{background:rgba(229,57,53,.14)}',
    '.uzp-ul{margin:0;padding:0 0 0 18px;list-style:disc}',
    '.uzp-ul li{margin:5px 0;font-size:14.5px;line-height:1.55;color:var(--um-ink,#111)}',
    '.uzp-ul li::marker{color:var(--um-muted,#8e8e93)}',
    '.uzp-subsec{margin-top:10px}.uzp-subsec-h{margin:10px 0 2px;font-size:12px;font-weight:750;letter-spacing:.04em;text-transform:uppercase;color:var(--um-muted,#6c6c70)}',
    '.uzp-kv{display:flex;flex-direction:column;gap:2px;padding:8px 0;border-top:1px solid var(--um-line,#e5e5ea)}',
    '.uzp-sec-h + .uzp-kv{border-top:0;padding-top:2px}',
    '.uzp-kv b{font-size:14.5px;font-weight:650;line-height:1.4}.uzp-kv span{font-size:13.5px;line-height:1.5;color:var(--um-muted,#6c6c70)}',
    '.uzp-sum{border-left:4px solid var(--um-accent,#0071e3)!important}',
    '.uzp-sum-row{display:grid;grid-template-columns:112px 1fr;gap:10px;padding:7px 0;border-top:1px solid var(--um-line,#e5e5ea)}',
    '.uzp-sum-row:first-child{border-top:0;padding-top:0}',
    '.uzp-sum-k{font-size:12.5px;font-weight:700;color:var(--um-muted,#6c6c70)}.uzp-sum-v{font-size:14.5px;line-height:1.5}',
    '@media (max-width:380px){.uzp-sum-row{grid-template-columns:1fr;gap:2px}}',
    '.uzp-sec-more{margin-top:6px;min-height:40px;padding:0;border:0;background:none;color:var(--um-accent,#0071e3);font:inherit;font-weight:650;cursor:pointer}',
    '.uzp-drug{display:flex;flex-direction:column;align-items:flex-start;gap:3px;width:100%;margin:8px 0 0;padding:11px 12px;border-radius:12px;border:1px solid var(--um-line,#e5e5ea);background:var(--um-soft,#f2f2f7);color:var(--um-ink,#111);text-align:left;font:inherit;cursor:pointer}',
    '.uzp-drug b{font-size:14.5px}.uzp-drug span{font-size:13.5px;line-height:1.5}.uzp-drug small{font-size:12px;color:var(--um-accent,#0071e3);font-weight:600}',
    '.uzp-drug:disabled{cursor:default}',
    '.uzp-foot-note{margin:8px 0 0;font-size:12.5px;line-height:1.5;color:var(--um-muted,#6c6c70)}',
    '.uzp-spec:focus-visible,.uzp-row:focus-visible,.uzp-back:focus-visible,.uzp-seg-b:focus-visible,.uzp-drug:focus-visible,.uzp-subrow:focus-visible{outline:2px solid var(--um-accent,#0071e3);outline-offset:2px}',
    '@media (prefers-reduced-motion:reduce){.uzp-spec{transition:none}}'
  ].join('\n');
  function injectCss() {
    if (D.getElementById('uzp-css') || !D.head) return;
    var st = D.createElement('style'); st.id = 'uzp-css'; st.textContent = CSS; D.head.appendChild(st);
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
          installCatalog(); guards(); wrapModal(); wrapTab(); tools();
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
