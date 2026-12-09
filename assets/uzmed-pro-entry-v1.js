/* UZMED PRO entry v2 (2026-12-04). Presentation only: header crown pill + sidebar menu item
 * linking to /assets/uzmed-pro-billing/. Reads /api/billing/plans and /api/billing/me.
 * Hidden inside Telegram Mini App (digital goods there must use Telegram Stars). */
(function(W,D){
'use strict';
if(W.__UZMED_PRO_ENTRY_V1__)return;W.__UZMED_PRO_ENTRY_V1__=true;
const URL_PRO='/assets/uzmed-pro-billing/index.html';
const inTelegram=!!(W.Telegram?.WebApp?.initData)||/Telegram/i.test(navigator.userAgent);
if(inTelegram)return;
const ic={
 crown:'<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 10H5L3 8Z"/><path d="M5 21h14"/>',
 mic:'<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 check:'<path d="M20 6 9 17l-5-5"/>',
 arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>'
};
const svg=(k,c)=>'<svg'+(c?' class="'+c+'"':'')+' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ic[k]+'</svg>';
const css=`
.uzpro-card{position:relative;overflow:hidden;display:flex;align-items:center;gap:16px;margin:0 0 14px;padding:16px 18px;border-radius:24px;
 background:radial-gradient(ellipse at 100% 0%,rgba(255,206,110,.22),transparent 55%),linear-gradient(125deg,#2a2208 0%,#14231d 48%,#062a2a 100%);
 border:1px solid rgba(240,196,92,.55);box-shadow:0 0 0 3px rgba(240,196,92,.07),inset 0 1px rgba(255,236,180,.12),0 10px 26px rgba(0,0,0,.25);color:#fff8e6;text-decoration:none;
 font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;-webkit-tap-highlight-color:transparent}
.uzpro-card:active{transform:scale(.985)}
.uzpro-card:focus-visible{outline:2px solid #f3c96a;outline-offset:3px}
.uzpro-badge{flex:none;display:grid;place-items:center;width:54px;height:54px;border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(255,226,150,.28),rgba(240,190,80,.1));border:1px solid rgba(243,201,106,.6);color:#f6cf74}
.uzpro-badge svg{width:27px;height:27px}
.uzpro-copy{flex:1;min-width:0}
.uzpro-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.uzpro-title{font-size:18px;font-weight:800;letter-spacing:-.2px;color:#fff3d1}
.uzpro-chip{font-size:11.5px;font-weight:700;padding:4px 9px;border-radius:999px;background:rgba(243,201,106,.14);border:1px solid rgba(243,201,106,.4);color:#f6d78e;white-space:nowrap}
.uzpro-chip.on{background:rgba(52,211,153,.16);border-color:rgba(52,211,153,.5);color:#8ff0c6}
.uzpro-sub{margin:5px 0 0;font-size:13px;line-height:1.45;color:#d8d2bd}
.uzpro-go{flex:none;display:inline-flex;align-items:center;gap:6px;padding:11px 15px;border-radius:14px;background:linear-gradient(135deg,#f6d27a,#e3a93b);color:#2a1d02;font-weight:800;font-size:14px;box-shadow:0 6px 16px rgba(227,169,59,.3);min-height:44px}
.uzpro-go svg{width:17px;height:17px}
.uzpro-card.active .uzpro-go{background:rgba(255,255,255,.08);color:#fff3d1;box-shadow:none;border:1px solid rgba(243,201,106,.45)}
.uzpro-pill{display:inline-flex;align-items:center;gap:6px;height:44px;padding:0 13px;border-radius:999px;border:1px solid rgba(243,201,106,.6);background:linear-gradient(135deg,rgba(246,210,122,.16),rgba(227,169,59,.08));color:#f6d27a;font:800 13px/1 Inter,-apple-system,sans-serif;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
.uzpro-pill svg{width:18px;height:18px}
.uzpro-pill.on{color:#8ff0c6;border-color:rgba(52,211,153,.55);background:rgba(52,211,153,.1)}
.uzpro-nav{color:#f6d27a!important;display:flex!important;align-items:center;gap:12px}.uzpro-nav svg{stroke:#f6d27a!important;fill:none!important;width:20px!important;height:20px!important;flex:none}.uzpro-nav .uxn-nav-label{flex:1;color:#f6d27a}
.uzpro-nav-tag{margin-left:auto;font-size:11px;font-weight:800;padding:3px 8px;border-radius:999px;border:1px solid rgba(243,201,106,.5);background:rgba(243,201,106,.12);color:#f6d27a;white-space:nowrap}
.uzpro-nav.on .uzpro-nav-tag{color:#8ff0c6;border-color:rgba(52,211,153,.55);background:rgba(52,211,153,.12)}
@media (max-width:520px){.uzpro-card{gap:12px;padding:14px;border-radius:20px}.uzpro-badge{width:46px;height:46px}.uzpro-badge svg{width:23px;height:23px}
 .uzpro-title{font-size:16px}.uzpro-sub{font-size:12.5px}.uzpro-go{padding:10px 12px;font-size:13px;flex-direction:column;gap:2px}.uzpro-pill span{display:none}.uzpro-pill{padding:0 12px}}
@media (min-width:1024px){.uzpro-card{padding:20px 26px;gap:20px}.uzpro-title{font-size:20px}.uzpro-sub{font-size:14px}}
@media (prefers-reduced-motion:reduce){.uzpro-card:active{transform:none}}
`;
/* Sessiya: avval asosiy UZMEDAuth (yangilanadigan token), keyin saqlangan sessiya, eski kalit — zaxira */
function storedToken(){try{for(const st of [localStorage,sessionStorage]){const v=JSON.parse(st.getItem('uzmed_supabase_session_v2')||'null');if(v?.access_token)return v.access_token;}const raw=JSON.parse(localStorage.getItem('sb-objvfxcuxtzirnsynxgs-auth-token')||'null');return raw?.access_token||raw?.currentSession?.access_token||'';}catch{return ''}}
function token(){try{const st=W.UZMEDAuth&&W.UZMEDAuth.getState&&W.UZMEDAuth.getState();if(st&&st.loggedIn===false)return '';}catch{}return storedToken();}
async function freshToken(){try{if(W.UZMEDAuth&&typeof W.UZMEDAuth.getAccessToken==='function'){const t=await W.UZMEDAuth.getAccessToken();if(t)return t;}}catch{}return token();}
async function get(url){const t=await freshToken();const r=await fetch(url,{cache:'no-store',credentials:'same-origin',headers:t?{Authorization:'Bearer '+t}:{}});if(!r.ok)throw Error(String(r.status));return r.json();}
const fmt=n=>Number(n).toLocaleString('uz-UZ').replace(/,/g,' ');
const day=s=>{const d=new Date(s);return isNaN(d)?'':String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+d.getFullYear();};
let state={price:null,enabled:false,active:false,until:null},last=0;
async function refresh(force){
 if(!force&&Date.now()-last<60000)return;last=Date.now();
 try{const p=await get('/api/billing/plans');state.enabled=!!p.enabled;state.price=p.plans?.[0]?.price_uzs||null;}catch{}
 if(token()){try{const m=await get('/api/billing/me');state.active=!!m.active;state.until=m.expires_at||null;}catch{}}
 paint();
}
function paint(){
 const card=D.getElementById('uzmedProCard'),pill=D.getElementById('uzmedProPill');
 if(card){
  card.classList.toggle('active',state.active);
  card.querySelector('.uzpro-chip').className='uzpro-chip'+(state.active?' on':'');
  card.querySelector('.uzpro-chip').textContent=state.active?('Faol · '+day(state.until)+' gacha'):(state.price?fmt(state.price)+' so‘m / 30 kun':'30 kun');
  card.querySelector('.uzpro-sub').textContent=state.active?'Obunangiz faol. Muddatni ko‘rish yoki uzaytirish.':'Ovozli qabul, anamnezni bo‘limlarga ajratish va hujjatga qo‘shish.';
  card.querySelector('.uzpro-go span').textContent=state.active?'Obuna':'PRO olish';
  card.setAttribute('aria-label',state.active?'UZMED PRO faol, obunani ko‘rish':'UZMED PRO sotib olish');
 }
 const nav=D.getElementById('uzmedNavPro');if(nav){nav.classList.toggle('on',state.active);const tg=nav.querySelector('.uzpro-nav-tag');tg.textContent=state.active?'Faol':'';tg.style.display=state.active?'':'none';}
 if(pill){pill.classList.toggle('on',state.active);pill.querySelector('span').textContent=state.active?'PRO faol':'PRO';}
}
const SHEET_CSS=`#uzmedProSheet{position:fixed;inset:0;z-index:2147483000;background:#050d14;transform:translateY(100%);transition:transform .32s cubic-bezier(.2,.8,.2,1)}
#uzmedProSheet.open{transform:none}
#uzmedProSheet iframe{width:100%;height:100%;border:0;display:block;background:#050d14}
@media (prefers-reduced-motion:reduce){#uzmedProSheet{transition:none}}`;
let sheetPushed=false;
function closePro(fromPop){
 const s=D.getElementById('uzmedProSheet');if(!s)return;
 s.classList.remove('open');D.documentElement.style.overflow='';
 W.setTimeout(()=>s.remove(),330);
 if(!fromPop&&sheetPushed&&history.state&&history.state.uzmedPro){sheetPushed=false;history.back();}else sheetPushed=false;
 refresh(true);
}
function openPro(e){
 if(e){if(e.metaKey||e.ctrlKey||e.shiftKey||e.button===1)return;e.preventDefault();}
 if(D.getElementById('uzmedProSheet'))return;
 if(!D.getElementById('uzmedProSheetCss')){const c=D.createElement('style');c.id='uzmedProSheetCss';c.textContent=SHEET_CSS;D.head.appendChild(c);}
 const s=D.createElement('div');s.id='uzmedProSheet';s.setAttribute('role','dialog');s.setAttribute('aria-label','UZMED PRO');
 const f=D.createElement('iframe');f.src=URL_PRO+'?embed=1';f.title='UZMED PRO';s.appendChild(f);D.body.appendChild(s);
 D.documentElement.style.overflow='hidden';
 W.requestAnimationFrame(()=>W.requestAnimationFrame(()=>s.classList.add('open')));
 try{history.pushState(Object.assign({},history.state||{},{uzmedPro:1}),'');sheetPushed=true;}catch{sheetPushed=false;}
}
W.addEventListener('message',e=>{if(e.origin===location.origin&&e.data&&e.data.type==='uzmed-pro-close')closePro(false);});
W.addEventListener('popstate',()=>{if(D.getElementById('uzmedProSheet'))closePro(true);});
D.addEventListener('keydown',e=>{if(e.key==='Escape'&&D.getElementById('uzmedProSheet'))closePro(false);});
function mount(){
 const home=D.getElementById('uzmedNeonHome');if(!home)return false;
 if(!D.getElementById('uzmedProEntryCss')){const s=D.createElement('style');s.id='uzmedProEntryCss';s.textContent=css;D.head.appendChild(s);}
 D.getElementById('uzmedProCard')?.remove();
 if(!D.getElementById('uzmedProPill')){
  const acts=home.querySelector('.unh-actions');
  if(acts){const b=D.createElement('a');b.id='uzmedProPill';b.className='uzpro-pill';b.href=URL_PRO;b.setAttribute('aria-label','UZMED PRO');b.innerHTML=svg('crown')+'<span>PRO</span>';b.addEventListener('click',openPro);acts.insertBefore(b,acts.firstChild);}
 }
 paint();refresh(true);return true;
}
function menu(){
 const sb=D.getElementById('uzmedSidebar');if(!sb)return false;if(D.getElementById('uzmedNavPro'))return true;
 if(!D.getElementById('uzmedProEntryCss')){const s=D.createElement('style');s.id='uzmedProEntryCss';s.textContent=css;D.head.appendChild(s);}
 const group=sb.querySelector('.uxn-nav .uxn-group');if(!group)return false;
 const b=D.createElement('button');b.type='button';b.id='uzmedNavPro';b.className='uxn-nav-button uzmed-nav-addon uzpro-nav';b.setAttribute('aria-label','UZMED PRO obunasi');b.title='UZMED PRO';
 b.innerHTML=svg('crown')+'<span class="uxn-nav-label">UZMED PRO</span><span class="uzpro-nav-tag" style="display:none"></span>';
 b.addEventListener('click',()=>openPro());
 const title=group.querySelector('.uxn-group-title');title?title.after(b):group.prepend(b);
 paint();return true;
}
function boot(){let m=mount(),k=menu();if(m&&k)return;let n=0;const t=W.setInterval(()=>{m=m||mount();k=k||menu();if((m&&k)||++n>300)W.clearInterval(t)},150);}
W.addEventListener('uzmed:auth-change',()=>{last=0;if(!D.getElementById('uzmedProPill'))boot();else refresh(true);});
W.addEventListener('focus',()=>refresh(false));
D.addEventListener('visibilitychange',()=>{if(!D.hidden)refresh(false)});
// Home may be re-rendered: re-mount if our nodes disappear.
let mo=false;new MutationObserver(()=>{if(mo)return;mo=true;W.setTimeout(()=>{mo=false;if(D.getElementById('uzmedNeonHome')&&!D.getElementById('uzmedProPill'))mount();if(D.getElementById('uzmedSidebar')&&!D.getElementById('uzmedNavPro'))menu();},400);}).observe(D.body||D.documentElement,{childList:true,subtree:true});
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',boot);else boot();
W.UZMEDProEntry={refresh:()=>refresh(true),open:()=>openPro(),close:()=>closePro(false),version:3};
})(window,document);
