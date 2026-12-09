/* UZMED UI tuzatishlari v3 — faqat CSS + passiv kuzatuvchi. Mavjud kodga tegmaydi.
 * A1–A8: Mutaxassislar DDX paneli stili (uia-mx-css) bundler documentElement.replaceWith() dan keyin
 *        yo'qoladi va qayta qo'shilmaydi -> asl CSS so'zma-so'z tiklanadi (manba: 8b00d…6374.js, function css()).
 * A9: light mavzuda kasallik kartasi (sheet) ranglari; A10: min shrift 11px; A11: >=900px da 2 ustunli chek-list
 *      (belgilangan simptom + modifikatorlari to'liq qator). Dizayn ritmi: radius/oraliq/ikonka tekislash.
 * B1: Onlayn holat qatoridagi JS funksiya matni olib tashlanadi (faqat matn tuguni; API/provayderga tegilmaydi).
 * D1: uzmed-voice-fix-css qoidasi tiklanadi. I1: .uia-src va #uss-cnt 10px -> 11px.
 */
(function (W, D) {
  'use strict';
  if (W.__UZMED_UI_FIXES_V3__) return;
  W.__UZMED_UI_FIXES_V3__ = true;

  /* 1) ASL uia-mx-css — so'zma-so'z (12 557 belgi). O'ZGARTIRILMAYDI. */
  var ORIG = ".uia-mx-seg{display:flex;gap:4px;padding:4px;margin:0 0 12px;border-radius:13px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09)}.uia-mx-seg button{flex:1;padding:8px 10px;border:0;border-radius:10px;background:transparent;color:#9fb0d4;font-size:12px;font-weight:700;cursor:pointer;transition:color .18s,transform .14s}.uia-mx-seg button.on{background:linear-gradient(150deg,rgba(124,58,237,.42),rgba(79,70,229,.34));color:#f2f5ff;box-shadow:0 6px 14px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.12)}.uia-mx-seg button:active{transform:scale(.97)}#uia-sp-panel.mx-pro>.uia-sp-sec,#uia-sp-panel.mx-pro>#uia-sp-run,#uia-sp-panel.mx-pro>#uia-sp-out,#uia-sp-panel.mx-pro>.uia-sp-emerg,#uia-sp-panel.mx-pro>.uia-sp-pending,#uia-sp-panel.mx-pro>.uia-sp-dx{display:none!important}#uia-mx-panel{display:none}#uia-mx-panel.on{display:block;position:relative;z-index:1}.uia-mx-sec{margin-bottom:12px;border-radius:16px;padding:12px;background:linear-gradient(150deg,rgba(255,255,255,.055),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.085);box-shadow:0 8px 18px rgba(0,0,0,.2),inset 0 1px 0 rgba(255,255,255,.06)}.uia-mx-sec>h5{margin:0 0 9px;font-size:11.5px;font-weight:800;color:#c3cee8;letter-spacing:.4px;text-transform:uppercase;display:flex;align-items:center;gap:6px}.uia-mx-sec>h5 svg{width:13px;height:13px;opacity:.75}.uia-mx-hint{font-size:10.5px;color:#8fa2c8;line-height:1.5;margin:0 0 8px}.uia-mx-chk{display:grid;gap:6px}.uia-mx-chk label{display:flex;align-items:flex-start;gap:8px;font-size:12.2px;color:#dfe6f7;line-height:1.35;padding:8px 9px;border-radius:11px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.06);cursor:pointer;transition:border-color .18s,background .18s}.uia-mx-chk label:has(input:checked){border-color:rgba(124,140,248,.45);background:rgba(124,140,248,.10)}.uia-mx-chk input{margin-top:2px;flex:0 0 auto;accent-color:#7c8cf8;width:15px;height:15px}.uia-mx-mods{display:none;margin:6px 0 4px 10px;padding:9px 10px;border-left:2px solid rgba(124,140,248,.42);border-radius:0 12px 12px 0;background:rgba(124,140,248,.055);animation:uiaMxSlide .22s cubic-bezier(.22,1,.36,1)}.uia-mx-mods.on{display:block}@keyframes uiaMxSlide{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}.uia-mx-mrow{margin-bottom:8px}.uia-mx-mrow:last-child{margin-bottom:0}.uia-mx-mlbl{font-size:10.5px;font-weight:700;color:#a9b8dc;margin-bottom:5px;display:block}.uia-mx-chips{display:flex;flex-wrap:wrap;gap:5px}.uia-mx-chip{padding:5px 9px;border-radius:9px;font-size:11px;font-weight:600;cursor:pointer;color:#b9c6e4;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09);transition:transform .12s,background .18s,color .18s,border-color .18s}.uia-mx-chip:active{transform:scale(.95)}.uia-mx-chip.on{background:linear-gradient(150deg,rgba(124,58,237,.5),rgba(79,70,229,.4));color:#fff;border-color:rgba(139,120,255,.5);box-shadow:0 4px 10px rgba(80,50,190,.3)}.uia-mx-num{width:64px;padding:5px 7px;border-radius:9px;font-size:11.5px;color:#e8eeff;background:rgba(0,0,0,.24);border:1px solid rgba(255,255,255,.1)}.uia-mx-vit{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:7px}.uia-mx-vit span{font-size:9.5px;color:#8fa2c8;display:block;margin-bottom:3px}.uia-mx-vit input{width:100%;padding:7px;border-radius:10px;font-size:12px;color:#eef2ff;background:rgba(0,0,0,.26);border:1px solid rgba(255,255,255,.1)}.uia-mx-vit input:focus{outline:0;border-color:rgba(124,140,248,.5)}.uia-mx-live{position:relative;margin-bottom:12px;border-radius:18px;padding:12px;background:linear-gradient(160deg,#28345a,#141b30);border:1px solid rgba(255,255,255,.1);box-shadow:0 14px 34px rgba(0,0,0,.44),inset 0 1px 0 rgba(255,255,255,.08)}.uia-mx-live h4{margin:0 0 8px;font-size:11px;font-weight:800;color:#c3cee8;letter-spacing:.5px;text-transform:uppercase}.uia-mx-empty{font-size:11.5px;color:#8fa2c8;line-height:1.5}.uia-mx-dx{display:block;width:100%;text-align:left;margin-bottom:6px;padding:8px 9px;border-radius:12px;cursor:pointer;background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.07);transition:border-color .18s,transform .12s}.uia-mx-dx:active{transform:scale(.99)}.uia-mx-dx:hover{border-color:rgba(124,140,248,.34)}.uia-mx-dx.emg{border-color:rgba(248,113,113,.42);background:rgba(248,113,113,.08)}.uia-mx-dxh{display:flex;align-items:center;gap:7px;margin-bottom:5px}.uia-mx-dxn{flex:1;font-size:12.2px;font-weight:700;color:#eef2ff;line-height:1.25}.uia-mx-pct{font-size:12.5px;font-weight:800;color:#a5b4fc;flex:0 0 auto;font-variant-numeric:tabular-nums}.uia-mx-bar{height:5px;border-radius:3px;background:rgba(255,255,255,.07);overflow:hidden}.uia-mx-bar>i{display:block;height:100%;border-radius:3px;background:linear-gradient(90deg,#6366f1,#a78bfa);transform-origin:left;transition:transform .4s cubic-bezier(.22,1,.36,1)}.uia-mx-dx.emg .uia-mx-bar>i{background:linear-gradient(90deg,#ef4444,#fb923c)}.uia-mx-meta{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px}.uia-mx-tag{font-size:9px;font-weight:700;padding:1px 6px;border-radius:6px;background:rgba(148,163,184,.14);color:#cbd5e1;border:1px solid rgba(148,163,184,.24)}.uia-mx-tag.hi{background:rgba(52,211,153,.16);color:#6ee7b7;border-color:rgba(52,211,153,.3)}.uia-mx-tag.md{background:rgba(251,191,36,.15);color:#fcd34d;border-color:rgba(251,191,36,.3)}.uia-mx-tag.em{background:rgba(248,113,113,.18);color:#fca5a5;border-color:rgba(248,113,113,.34)}.uia-mx-rf{margin-bottom:10px;border-radius:14px;padding:10px 11px;background:linear-gradient(150deg,rgba(220,38,38,.24),rgba(153,27,27,.16));border:1px solid rgba(248,113,113,.42);box-shadow:0 8px 20px rgba(120,10,10,.28)}.uia-mx-rf h5{margin:0 0 6px;font-size:11px;font-weight:800;color:#fecaca;letter-spacing:.5px;display:flex;align-items:center;gap:6px}.uia-mx-rf h5 svg{width:14px;height:14px;animation:uiaMxPulse 1.9s ease-in-out infinite}@keyframes uiaMxPulse{0%,100%{opacity:1}50%{opacity:.45}}.uia-mx-rf p{margin:0 0 4px;font-size:11.5px;color:#fee2e2;line-height:1.45}.uia-mx-rf p:last-child{margin:0}.uia-mx-rf b{color:#fff}@media(prefers-reduced-motion:reduce){.uia-mx-rf h5 svg{animation:none}.uia-mx-mods{animation:none}.uia-mx-bar>i{transition:none}}.uia-mx-qs{display:flex;flex-wrap:wrap;gap:5px}.uia-mx-q{display:inline-flex;align-items:center;gap:5px;padding:6px 9px;border-radius:10px;font-size:11px;font-weight:600;cursor:pointer;color:#c7d3ee;background:rgba(99,102,241,.13);border:1px solid rgba(124,140,248,.3);transition:transform .12s,background .18s}.uia-mx-q:active{transform:scale(.95)}.uia-mx-q:hover{background:rgba(99,102,241,.24)}.uia-mx-q svg{width:11px;height:11px;flex:0 0 auto;opacity:.8}.uia-mx-li{font-size:11.5px;color:#d5deef;line-height:1.5;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.05);display:flex;gap:7px}.uia-mx-li:last-child{border:0}.uia-mx-li b{color:#eef2ff;font-weight:700}.uia-mx-li i{font-style:normal;color:#8fa2c8;font-size:10px}.uia-mx-code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;padding:1px 5px;border-radius:5px;background:rgba(99,102,241,.16);color:#a5b4fc;border:1px solid rgba(124,140,248,.24)}.uia-mx-modebar{display:flex;align-items:center;gap:7px;margin:0 0 10px;font-size:10.5px;color:#9fb0d4}.uia-mx-dot{width:8px;height:8px;border-radius:50%;flex:0 0 auto;box-shadow:0 0 6px currentColor}.uia-mx-dot.on{color:#34d399;background:#34d399}.uia-mx-dot.off{color:#f87171;background:#f87171}.uia-mx-ai{margin-bottom:12px;border-radius:16px;padding:12px;background:linear-gradient(155deg,#1c2444,#131a30);border:1px solid rgba(124,140,248,.28);box-shadow:0 8px 20px rgba(0,0,0,.28)}.uia-mx-ai>h5{margin:0 0 8px;font-size:11.5px;font-weight:800;color:#c3cee8;letter-spacing:.4px;text-transform:uppercase;display:flex;align-items:center;gap:6px}.uia-mx-ai>h5 svg{width:14px;height:14px;opacity:.85}.uia-mx-aibtn{display:inline-flex;align-items:center;justify-content:center;gap:7px;width:100%;padding:11px;border:0;border-radius:12px;cursor:pointer;color:#fff;font-family:inherit;font-size:13px;font-weight:800;background:linear-gradient(135deg,#4f46e5,#7c3aed);box-shadow:0 6px 16px rgba(79,70,229,.4),inset 0 1px 0 rgba(255,255,255,.28);transition:transform .12s,filter .2s}.uia-mx-aibtn:active{transform:scale(.98)}.uia-mx-aibtn:hover{filter:brightness(1.07)}.uia-mx-aibtn[disabled]{opacity:.55;cursor:default;filter:none}.uia-mx-aibtn svg{width:15px;height:15px}.uia-mx-aimsg{margin-top:9px;padding:9px 10px;border-radius:11px;font-size:11px;line-height:1.5;color:#fcd9a6;background:rgba(251,146,60,.1);border:1px solid rgba(251,146,60,.28)}.uia-mx-aimsg.err{color:#fecaca;background:rgba(220,38,38,.14);border-color:rgba(248,113,113,.4)}.uia-mx-airesp{margin-top:10px}.uia-mx-airesp .rgrp{margin-bottom:10px}.uia-mx-airesp .rgrp:last-child{margin-bottom:0}.uia-mx-airesp h6{margin:0 0 5px;font-size:10px;font-weight:800;color:#9db0d6;letter-spacing:.5px;text-transform:uppercase}.uia-mx-airesp p{margin:0 0 6px;font-size:12px;color:#e2e8f7;line-height:1.55}.uia-mx-airesp ul{margin:0;padding-left:16px}.uia-mx-airesp li{font-size:11.5px;color:#dbe3f5;line-height:1.5;margin-bottom:3px}.uia-mx-airesp b{color:#eef2ff}.uia-mx-spin{display:inline-block;width:13px;height:13px;border:2px solid rgba(255,255,255,.35);border-top-color:#fff;border-radius:50%;animation:uiaMxSpin .7s linear infinite;vertical-align:-2px}@keyframes uiaMxSpin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.uia-mx-spin{animation-duration:1.4s}}.uia-mx-imgs{margin:8px 0 12px;border-radius:14px;padding:10px;background:linear-gradient(155deg,#141c34,#0f1526);border:1px solid rgba(255,255,255,.08)}.uia-mx-imgs>h6{margin:0 0 8px;font-size:10px;font-weight:800;color:#9db0d6;letter-spacing:.4px;text-transform:uppercase;display:flex;align-items:center;gap:6px}.uia-mx-imgs>h6 svg{width:13px;height:13px;opacity:.85}.uia-mx-imgrow{display:flex;gap:8px;overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:2px}.uia-mx-imgcell{flex:0 0 auto;width:104px;cursor:pointer}.uia-mx-imgcell img{width:104px;height:104px;object-fit:cover;border-radius:10px;border:1px solid rgba(255,255,255,.12);display:block;background:#0b0f1c}.uia-mx-imgcap{font-size:9px;color:#8a99bd;margin-top:3px;line-height:1.3;max-height:24px;overflow:hidden}.uia-mx-imgnote{font-size:9.5px;color:#7b88a8;margin-top:7px;font-style:italic}.uia-mx-lb{position:fixed;inset:0;z-index:99999;background:rgba(4,7,15,.94);display:flex;align-items:center;justify-content:center;padding:18px;flex-direction:column;gap:12px}.uia-mx-lb img{max-width:100%;max-height:78vh;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,.6)}.uia-mx-lb .cap{color:#cdd6ea;font-size:12px;text-align:center;max-width:600px;line-height:1.5}.uia-mx-lb .cls{position:absolute;top:16px;right:18px;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font-size:20px;cursor:pointer}.uia-mx-ov{position:fixed;inset:0;z-index:99999;display:none;background:rgba(6,9,20,.74);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);animation:uiaMxFade .2s}.uia-mx-ov.on{display:flex;align-items:flex-end;justify-content:center}@keyframes uiaMxFade{from{opacity:0}to{opacity:1}}.uia-mx-sheet{width:100%;max-width:620px;max-height:88vh;overflow:auto;border-radius:22px 22px 0 0;padding:16px 14px 26px;background:linear-gradient(170deg,#1a2140,#111731);border:1px solid rgba(255,255,255,.11);box-shadow:0 -18px 50px rgba(0,0,0,.6);animation:uiaMxUp .28s cubic-bezier(.22,1,.36,1)}@media(min-width:620px){.uia-mx-ov.on{align-items:center}.uia-mx-sheet{border-radius:22px}}@keyframes uiaMxUp{from{transform:translateY(26px);opacity:.4}to{transform:translateY(0);opacity:1}}.uia-mx-sh-top{display:flex;align-items:flex-start;gap:10px;margin-bottom:12px}.uia-mx-sh-top h3{flex:1;margin:0;font-size:14.5px;font-weight:800;color:#f2f5ff;line-height:1.3}.uia-mx-x{flex:0 0 auto;width:30px;height:30px;border-radius:9px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);color:#cdd8f2;font-size:15px;cursor:pointer;line-height:1}.uia-mx-fld{margin-bottom:11px}.uia-mx-fld>h6{margin:0 0 5px;font-size:10px;font-weight:800;color:#9db0d6;letter-spacing:.5px;text-transform:uppercase}.uia-mx-fld ul{margin:0;padding-left:16px}.uia-mx-fld li{font-size:11.5px;color:#dbe3f5;line-height:1.55;margin-bottom:3px}.uia-mx-note{margin-top:12px;padding:9px 10px;border-radius:11px;font-size:10.5px;line-height:1.5;color:#fcd9a6;background:rgba(251,146,60,.1);border:1px solid rgba(251,146,60,.28)}";

  var P = ':root:not(#uzf1):not(#uzf2):not(#uzf3)';
  var LIGHT = ':is(html[data-uzmed-ux-theme=light] body,html:not([data-uzmed-ux-theme]) body:not(.dark-mode))';
  var L = P + ' ' + LIGHT;

  /* 2) Ustidan tuzatishlar */
  var OVR = '' +
    /* A10 — mayda shriftlar (min 11px, matn 12px+) */
    P + ' .uia-mx-code{font-size:11px;padding:1px 6px}' +
    P + ' .uia-mx-tag{font-size:11px;padding:1px 7px}' +
    P + ' :is(.uia-mx-imgs>h6,.uia-mx-fld>h6,.uia-mx-airesp h6){font-size:11px}' +
    P + ' :is(.uia-mx-imgnote,.uia-mx-li i){font-size:11px}' +
    P + ' :is(.uia-mx-chip,.uia-mx-q){font-size:12px}' +
    P + ' .uia-mx-rf h5{font-size:12px}' +
    P + ' :is(.uia-mx-rf p,.uia-mx-airesp li){font-size:12px}' +
    P + ' .uia-mx-fld li{font-size:12.5px}' +
    /* A5/A8 — chip va savol tugmalari ixcham: global 44px tap-qoidasi o'rniga ilovaning o'z repair qiymati (36px),
       ko'p qatorli matn chapga tekislanadi */
    P + ' :is(.uia-mx-chip,.uia-mx-q){min-height:36px;line-height:1.3;text-align:left}' +
    P + ' .uia-mx-chip{padding:6px 11px;border-radius:10px}' +
    /* A3 — yorliq tepada turgani uchun input ichidagi takroriy placeholder yashiriladi */
    P + ' .uia-mx-vit input::placeholder{color:transparent!important;opacity:0!important}' +
    /* A11 — chek-list: 900px dan tor ekranda 1 ustun (asl dizayn). Keng ekranda 2 ustun; belgilangan simptom
       va uning modifikator bloki birga to'liq qatorni egallaydi (yonida bo'sh katak qolmaydi, bog'lanish aniq).
       dense ishlatilmaydi — boshqa simptom joyidan siljimaydi (barmoq ostidagi element o'zgarmaydi). */
    '@media (min-width:620px){' +
      P + ' body#uzmedMobile .uia-mx-vit{grid-template-columns:repeat(4,minmax(0,1fr))!important}' +
    '}' +
    '@media (min-width:900px){' +
      P + ' .uia-mx-chk{grid-template-columns:repeat(2,minmax(0,1fr))}' +
      P + ' .uia-mx-chk>.uia-mx-mods{grid-column:1/-1}' +
      P + ' .uia-mx-chk>label:has(input:checked):has(+.uia-mx-mods.on){grid-column:1/-1}' +
    '}' +
    /* Dizayn ritmi (faqat o'lcham/joylashuv; ranglar ilovaning repair qoidalarida qoladi).
       Radiuslar: konteyner 13px (ilova repair qiymati), ichki boshqaruv elementlari 10px, natija kartasi 12px. */
    P + ' .uia-mx-sec{padding:14px}' +
    P + ' :is(.uia-mx-sec,.uia-mx-ai)>h5{align-items:flex-start;gap:8px;margin-bottom:10px}' +
    P + ' :is(.uia-mx-sec,.uia-mx-ai)>h5 svg{flex:0 0 auto;width:16px;height:16px;margin-top:2px;opacity:.8}' +
    P + ' .uia-mx-hint{margin-bottom:10px}' +
    P + ' .uia-mx-chk{gap:8px}' +
    P + ' .uia-mx-chk label{align-items:flex-start;gap:10px;border-radius:10px}' +
    P + ' .uia-mx-chk input{width:16px;height:16px;margin:2px 0 0}' +
    P + ' .uia-mx-mods{margin:0 0 2px 12px;padding:10px 12px;border-radius:0 10px 10px 0}' +
    P + ' .uia-mx-mrow{margin-bottom:10px}' +
    P + ' .uia-mx-mlbl{margin-bottom:6px}' +
    P + ' :is(.uia-mx-chips,.uia-mx-qs){gap:6px}' +
    P + ' .uia-mx-q{flex:1 1 260px;padding:6px 11px;border-radius:10px;gap:8px}' +
    P + ' .uia-mx-q svg{width:13px;height:13px}' +
    '@media (max-width:619.98px){' + P + ' .uia-mx-chip{flex:1 1 auto}}' +
    P + ' .uia-mx-vit{gap:8px}' +
    P + ' .uia-mx-vit span{margin-bottom:4px}' +
    P + ' :is(.uia-mx-vit input,.uia-mx-num){border-radius:10px}' +
    P + ' :is(.uia-mx-rf,.uia-mx-imgs){border-radius:13px}' +
    P + ' body#uzmedMobile .uia-mx-live .uia-mx-dx{border-radius:12px!important;padding:10px 12px;margin-bottom:8px}' +
    P + ' .uia-mx-meta{gap:6px;margin-top:6px}' +
    /* A9 — light mavzu: kasallik kartasi va AI javobi ilova tokenlarida (sheet shaffof emas) */
    L + ' .uia-mx-ov{background:rgba(15,23,42,.42)}' +
    L + ' .uia-mx-sheet{background:var(--um-surface,#fff);border-color:var(--um-line,#e0e7ee);box-shadow:0 -18px 50px rgba(15,23,42,.18)}' +
    L + ' .uia-mx-sh-top h3{color:var(--um-ink,#0b1726)}' +
    L + ' .uia-mx-x{background:var(--um-soft,#f1f5f8);border-color:var(--um-line,#e0e7ee);color:var(--um-ink,#0b1726)}' +
    L + ' .uia-mx-fld>h6{color:var(--um-muted,#56667a)}' +
    L + ' .uia-mx-fld li{color:var(--um-ink,#0b1726)}' +
    L + ' .uia-mx-note{background:#fff7ed;border-color:#fed7aa}' +
    L + ' .uia-mx-imgs{background:var(--um-soft,#f1f5f8);border-color:var(--um-line,#e0e7ee)}' +
    L + ' :is(.uia-mx-imgs>h6,.uia-mx-imgnote,.uia-mx-li i,.uia-mx-airesp h6){color:var(--um-muted,#56667a)}' +
    L + ' :is(.uia-mx-airesp p,.uia-mx-airesp li,.uia-mx-airesp b){color:var(--um-ink,#0b1726)}' +
    L + ' .uia-mx-bar{background:var(--um-line,#e0e7ee)}' +
    /* D1 — ovoz tugmasining "o'chiq" holati (uzmed-voice-fix-v1.js dagi qoida, so'zma-so'z) */
    '.unh-voice[aria-pressed="false"] svg{opacity:.6}' +
    /* I1 — Immunologiya "Manba" va Aqlli qidiruv hisoblagichi */
    P + ' .uia-src{font-size:11px}' +
    P + ' #uss-cnt{font-size:11px}';

  var CSS = ORIG + OVR;
  var st = null;
  function ensure() {
    if (!D.head && !D.documentElement) return;
    if (!st || !st.isConnected) {
      st = D.getElementById('uzmed-ui-fixes-v3-style') || D.createElement('style');
      st.id = 'uzmed-ui-fixes-v3-style';
      if (st.textContent !== CSS) st.textContent = CSS;
      (D.head || D.documentElement).appendChild(st);
    }
  }

  /* B1 — holat qatori: "Onlayn — AI faol (function providerName() {...})" -> "Onlayn — AI faol".
     Faqat .uia-mx-modebar ichidagi matn span'i o'qiladi va kerak bo'lsa tozalanadi. */
  var FN_RE = /\s*\(\s*function\b[\s\S]*\}\s*\)\s*$/;
  function cleanBar(bar) {
    if (bar.textContent.indexOf('function') < 0) return;          /* arzon filtr: odatiy holatda shu yerda chiqadi */
    var sp = bar.querySelectorAll('span:not(.uia-mx-dot)');
    for (var i = 0; i < sp.length; i++) {
      var t = sp[i].textContent;
      if (t && t.indexOf('function') >= 0 && FN_RE.test(t)) sp[i].textContent = t.replace(FN_RE, '');
    }
  }
  function scan(n) {
    if (n.nodeType !== 1) return;                                  /* matn tugunlari (chat oqimi) — darhol chiqish */
    if (n.classList.contains('uia-mx-modebar')) { cleanBar(n); return; }
    if (!n.firstElementChild) return;                              /* bolasiz element — qidiruv yo'q */
    var b = n.getElementsByClassName('uia-mx-modebar');
    for (var i = 0; i < b.length; i++) cleanBar(b[i]);
  }
  var mo = null;
  function watch() {
    if (mo || !W.MutationObserver) return;
    /* Passiv kuzatuvchi: faqat addedNodes o'qiladi; hujjat bo'ylab so'rov yo'q (faqat qo'shilgan tugun ichida). */
    mo = new MutationObserver(function (ms) {
      if (!st || !st.isConnected) ensure();   /* bundler replaceWith() dan keyin darhol qayta ulash */
      for (var i = 0; i < ms.length; i++) {
        var a = ms[i].addedNodes;
        if (!a.length) continue;
        for (var j = 0; j < a.length; j++) scan(a[j]);
      }
    });
    mo.observe(D, { childList: true, subtree: true });
    if (D.documentElement) scan(D.documentElement);
  }

  ensure(); watch();
  var n = 0;
  (function loop() { ensure(); setTimeout(loop, ++n < 40 ? 1000 : 5000); })();
})(window, document);
