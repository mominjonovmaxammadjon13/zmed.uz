/* UZMED Rang uyg'unligi v2 (2026-12-06) — v1 ustiga: bo'limlar endi bitta firuza emas, har biri o'z yumshoq rangida
 *   (yalpiz, siyohrang, osmon ko'k, marjon qizil, sariq, oltin, pushti, shaftoli…) — bir xil yorqinlik, shuning uchun uyg'un.
 *   Ikonka badge'i yumaloq. Dorilar MKB harf ikonkalari o'z ranglarida qoldirildi.
 * v1: — BARCHA foydalanuvchilar uchun, faqat RANG qatlami.
 * Maqsad: butun ilova PRO sahifasi palitrasiga keltiriladi:
 *   fon — to'q ko'k (tun) / och kulrang-oq (kun); aksent — firuza (teal); ta'kid — oltin (PRO).
 * Nima o'zgaradi: rang tokenlari (--uzc-*), bosh sahifa ikonkalari (bir xil monoxrom firuza),
 *   ko'k Chat/asosiy tugmalar, yashil tugmachalar (toggle), Dozalash yashil banneri,
 *   Protokol PRO binafsha tugmasi (→ oltin), Protokol AI ko'k pufakchalari, MKB harf tugmalari.
 * Nima o'zgarmaydi: joylashuv, o'lcham, matn, ma'lumot, handlerlar, API — faqat CSS.
 * Prefiks :root:not(#uzc):not(#uzap):not(#uzhm) — Apple qatlamidan (2 ID) ustun.
 * O'chirish: localStorage.uzmed_harmony = 'off' yoki index.html dagi shu skript qatorini olib tashlash.
 */
(function (W, D) {
  'use strict';
  if (W.__UZMED_HARMONY_V2__ || W.__UZMED_HARMONY_V1__) return;
  W.__UZMED_HARMONY_V2__ = true;
  try { if (localStorage.getItem('uzmed_harmony') === 'off') return; } catch (_) {}

  var T = ':root:not(#uzc):not(#uzap):not(#uzhm)';
  var DK = ":is([data-uzmed-ux-theme='dark'],:not([data-uzmed-ux-theme]):has(>body.dark-mode),[data-uzc-theme='dark']:not([data-uzmed-ux-theme]))";
  var LT = ":not(" + DK + ")";
  // elementlar uchun kuchli prefiks (saytda 4–5 ID'li !important qoidalar bor)
  var P = ':root:not(#uh1):not(#uh2):not(#uh3):not(#uh4):not(#uh5):not(#uh6)';
  var PD = P + DK;
  var PL = P + LT;

  var tones = ['qabul', 'protocols', 'mkb', 'drugs', 'scores', 'analysis', 'patients', 'legal', 'chat', 'templates', 'history'];
  function toneVars(c, s) { return tones.map(function (k) { return '--uzc-c-' + k + ':' + c + ';--uzc-s-' + k + ':' + s + ';'; }).join(''); }

  var CSS = '' +
  /* ---------- 1. TOKENLAR · kun ---------- */
  T + '{' +
    '--uzh-fill:linear-gradient(180deg,#119486 0%,#0F766E 100%);--uzh-fill-solid:#0F766E;' +
    '--uzh-gold:#8A5A00;--uzh-gold-fill:linear-gradient(180deg,#FBE3A1 0%,#E8B94A 100%);--uzh-gold-ink:#2A1C00;--uzh-gold-soft:rgba(232,185,74,.16);' +
    '--uzc-bg:#F3F6F9;--uzc-bg-grad:radial-gradient(ellipse at 0% 0%,rgba(20,184,166,.07),transparent 55%),radial-gradient(ellipse at 100% 100%,rgba(232,185,74,.07),transparent 55%),#F3F6F9;' +
    '--uzc-surface:#FFFFFF;--uzc-surface-2:#F1F5F8;--uzc-raised:#FFFFFF;--uzc-field:#F1F5F8;' +
    '--uzc-line:#E0E7EE;--uzc-line-strong:#C3CFDA;' +
    '--uzc-ink:#0B1726;--uzc-ink-2:#26374B;--uzc-muted:#56667A;' +
    '--uzc-primary:#0F766E;--uzc-primary-2:#0C625B;--uzc-primary-ink:#FFFFFF;--uzc-primary-soft:#E3F4F1;--uzc-primary-line:rgba(15,118,110,.30);' +
    '--uzc-accent:#0F766E;--uzc-brand:#0F766E;--uzc-focus:rgba(15,118,110,.36);--uzc-ring:#0F766E;' +
    '--uzc-hero-accent:#0F766E;--uzc-hero-ecg:#14B8A6;' +
    '--uzc-ok:#047857;--uzc-ok-soft:#E5F6EF;--uzc-info:#0F5F7A;--uzc-info-soft:#E6F3F6;' +
    '--uzc-c-qabul:#047857;--uzc-s-qabul:#E3F6EE;--uzc-c-protocols:#6D28D9;--uzc-s-protocols:#F1EAFE;--uzc-c-mkb:#0369A1;--uzc-s-mkb:#E2F1FB;' +
    '--uzc-c-drugs:#BE123C;--uzc-s-drugs:#FDECEF;--uzc-c-scores:#0F766E;--uzc-s-scores:#E1F5F2;--uzc-c-analysis:#A21CAF;--uzc-s-analysis:#FBE9FC;' +
    '--uzc-c-patients:#B45309;--uzc-s-patients:#FEF3DC;--uzc-c-legal:#8A5A00;--uzc-s-legal:#FBF1D6;--uzc-c-chat:#4338CA;--uzc-s-chat:#ECEBFE;' +
    '--uzc-c-templates:#C2410C;--uzc-s-templates:#FFEEE3;--uzc-c-history:#B91C1C;--uzc-s-history:#FEECEC;' +
    '--um-accent:#0F766E;--um-tint:#E3F4F1;' +
  '}' +
  /* ---------- 1b. TOKENLAR · tun (PRO sahifa: to'q ko'k + firuza + oltin) ---------- */
  T + DK + '{' +
    '--uzh-fill:linear-gradient(180deg,#0F8A7E 0%,#0B746A 100%);--uzh-fill-solid:#0D7F74;' +
    '--uzh-gold:#F6D27A;--uzh-gold-soft:rgba(246,210,122,.13);' +
    '--uzc-bg:#060A14;--uzc-bg-grad:radial-gradient(ellipse at 0% 0%,rgba(37,72,160,.30),transparent 55%),radial-gradient(ellipse at 100% 100%,rgba(110,24,52,.26),transparent 55%),#060A14;' +
    '--uzc-surface:#111A29;--uzc-surface-2:#172234;--uzc-raised:#172234;--uzc-field:#0D1523;' +
    '--uzc-line:#22304A;--uzc-line-strong:#34466A;' +
    '--uzc-ink:#EEF3FA;--uzc-ink-2:#C9D4E3;--uzc-muted:#9BAAC0;' +
    '--uzc-primary:#0F857B;--uzc-primary-2:#0C7067;--uzc-primary-ink:#FFFFFF;--uzc-primary-soft:rgba(45,212,191,.14);--uzc-primary-line:rgba(94,234,212,.34);' +
    '--uzc-accent:#5EEAD4;--uzc-brand:#5EEAD4;--uzc-focus:rgba(94,234,212,.40);--uzc-ring:#5EEAD4;' +
    '--uzc-hero-accent:#F6D27A;--uzc-hero-ecg:#5EEAD4;' +
    '--uzc-ok:#6EE7B7;--uzc-ok-soft:rgba(16,185,129,.14);--uzc-info:#7DD3E8;--uzc-info-soft:rgba(56,189,248,.12);' +
    '--uzc-c-qabul:#6EE7B7;--uzc-s-qabul:rgba(52,211,153,.14);--uzc-c-protocols:#C4B5FD;--uzc-s-protocols:rgba(167,139,250,.16);--uzc-c-mkb:#7DD3FC;--uzc-s-mkb:rgba(56,189,248,.14);' +
    '--uzc-c-drugs:#FDA4AF;--uzc-s-drugs:rgba(251,113,133,.15);--uzc-c-scores:#5EEAD4;--uzc-s-scores:rgba(45,212,191,.13);--uzc-c-analysis:#F0ABFC;--uzc-s-analysis:rgba(232,121,249,.14);' +
    '--uzc-c-patients:#FCD34D;--uzc-s-patients:rgba(251,191,36,.14);--uzc-c-legal:#F6D27A;--uzc-s-legal:rgba(246,210,122,.14);--uzc-c-chat:#A5B4FC;--uzc-s-chat:rgba(129,140,248,.16);' +
    '--uzc-c-templates:#FDBA74;--uzc-s-templates:rgba(251,146,60,.14);--uzc-c-history:#FCA5A5;--uzc-s-history:rgba(248,113,113,.14);' +
    '--um-accent:#3FD3BF;--um-tint:rgba(45,212,191,.14);' +
  '}' +

  /* ---------- 2. Bosh sahifa ---------- */
  // "Doktor!" — PRO sahifadagi kabi oltin ta'kid (tun), kun rejimida firuza
  PD + ' #uzmedNeonHome .unh-hero h1 em,' + PD + ' #uzmedNeonHome .unh-hero h1 span,' + PD + ' #uzmedNeonHome .unh-hero h1 b,' + PD + ' #uzmedNeonHome .unh-hello-accent{color:#F6D27A!important;-webkit-text-fill-color:#F6D27A!important;background:none!important}' +
  PL + ' #uzmedNeonHome .unh-hero h1 em,' + PL + ' #uzmedNeonHome .unh-hero h1 span,' + PL + ' #uzmedNeonHome .unh-hero h1 b,' + PL + ' #uzmedNeonHome .unh-hello-accent{color:#0F766E!important;-webkit-text-fill-color:#0F766E!important;background:none!important}' +
  // logotip yuragi
  P + ' #uzmedNeonHome .unh-brand-logo,' + P + ' #uzmedNeonHome .unh-brand-logo svg{color:var(--uzc-brand)!important}' +
  // ikonkalar: har bo'lim o'z yumshoq rangida (--t/--ts rang tizimidan), monoxrom chiziq, yumaloq badge
  P + ' #uzmedNeonHome .unh-grid-button svg{stroke:var(--t)!important;background:var(--ts)!important;box-shadow:0 0 0 5px var(--ts)!important;border-radius:50%!important;filter:none!important}' +
  // Chat va boshqa asosiy (ko'k) tugmalar
  P + ' #uzmedNeonHome .unh-chat,' + P + ' .unh-chat{background:var(--uzh-fill)!important;background-color:var(--uzh-fill-solid)!important;color:#fff!important}' +
  // PRO toj tugmasi kun rejimida o'qilsin (oq fonda och oltin ko'rinmasdi)
  PL + ' #uzmedProPill{color:#8A5A00!important;background:linear-gradient(135deg,rgba(232,185,74,.22),rgba(232,185,74,.10))!important;box-shadow:inset 0 0 0 1px rgba(160,110,10,.35)!important}' +
  PL + ' #uzmedProPill svg{stroke:#8A5A00!important;color:#8A5A00!important}' +

  /* ---------- 3. Tugmachalar (toggle) ---------- */
  P + ' input:checked + .soz-toggle-slider,' + P + ' input:checked ~ .soz-toggle-slider{background:var(--uzh-fill-solid)!important;background-color:var(--uzh-fill-solid)!important}' +
  PD + ' input:checked + .soz-toggle-slider,' + PD + ' input:checked ~ .soz-toggle-slider{background:#14A193!important;background-color:#14A193!important}' +
  P + ' .soz-profile-avatar{background:var(--uzh-fill)!important;color:#fff!important}' +

  /* ---------- 4. Dozalash ---------- */
  PD + ' #doza-screen .doza-hero{background:radial-gradient(ellipse at 100% 0%,rgba(246,210,122,.16),transparent 55%),linear-gradient(135deg,#0E3B44 0%,#0D5A55 55%,#0F766E 100%)!important;color:#fff!important}' +
  PL + ' #doza-screen .doza-hero{background:radial-gradient(ellipse at 100% 0%,rgba(232,185,74,.22),transparent 55%),linear-gradient(135deg,#0B5A54 0%,#0F766E 60%,#118A80 100%)!important;color:#fff!important}' +
  P + ' #doza-screen .doza-sec-num{background:var(--uzc-primary-soft)!important;color:var(--uzc-accent)!important}' +

  /* ---------- 5. Protokollar: PRO qulfi — binafsha emas, PRO oltini ---------- */
  P + ' .uzp-lock{background:var(--uzh-gold-soft)!important;border-color:rgba(232,185,74,.34)!important}' +
  P + ' .uzp-lock svg{stroke:var(--uzh-gold)!important;color:var(--uzh-gold)!important}' +
  P + ' .uzp-btn{background:linear-gradient(180deg,#FBE3A1 0%,#E8B94A 100%)!important;background-color:#E8B94A!important;color:#2A1C00!important;box-shadow:0 8px 20px -10px rgba(232,185,74,.6)!important}' +
  P + ' .uzp-badge-pro{background:var(--uzh-gold-soft)!important;color:var(--uzh-gold)!important}' +
  P + ' .uzp-badge-pro svg{stroke:var(--uzh-gold)!important}' +
  P + ' .upa-badge{background:var(--uzc-primary-soft)!important;color:var(--uzc-accent)!important}' +
  P + ' .upa-badge svg{stroke:var(--uzc-accent)!important}' +
  // oq matnli aksent pufakchalar/tugmalar — to'q firuza fon (oq matn o'qilsin)
  P + ' .upa-q,' + P + ' .upa-send,' + P + ' .uzt-act-pri{background:var(--uzh-fill)!important;background-color:var(--uzh-fill-solid)!important;border-color:var(--uzh-fill-solid)!important;color:#fff!important}' +
  P + ' .upa-send svg{stroke:#fff!important}' +


  /* ---------- 7. Fokus halqasi — firuza (ko'k emas) ---------- */
  P + ' :focus-visible{outline-color:var(--uzc-ring)!important}' +
  '';

  var st = null;
  function ensure() {
    if (!D.head && !D.documentElement) return;
    if (!st || !st.isConnected) {
      st = D.getElementById('uzmed-harmony-v2-style') || D.createElement('style');
      st.id = 'uzmed-harmony-v2-style';
      st.textContent = CSS;
      (D.head || D.documentElement).appendChild(st);
    }
  }
  ensure();
  // bundler DOM'ni almashtirsa — qayta qo'yiladi (arzon tekshiruv, faqat ulanganligi)
  var n = 0;
  (function loop() { ensure(); setTimeout(loop, ++n < 40 ? 1000 : 5000); })();
  W.UZMEDHarmony = { version: '2.0.0', css: function () { return CSS; } };
})(window, document);
