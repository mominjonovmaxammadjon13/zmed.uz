/* UZMED in-app sheet v1 (2026-12-04).
 * Opens separate UZMED pages (Tibbiy huquq) over the main app in a full-screen
 * same-origin iframe, so the heavy main app is never unloaded and needs no reload
 * when the user comes back. Presentation only: no auth, API or data changes. */
(function(W,D){
'use strict';
if(W.UZMEDSheet)return;
const ROUTES={'#uzmedNavLegal20261023':{url:'/assets/uzmed-tibbiy-huquq/index.html',title:'Tibbiy huquq'}};
const CSS=`.uzmed-sheet{position:fixed;inset:0;z-index:2147482900;background:#050d14;transform:translateY(100%);transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.uzmed-sheet.open{transform:none}
.uzmed-sheet iframe{width:100%;height:100%;border:0;display:block;background:transparent}
@media (prefers-reduced-motion:reduce){.uzmed-sheet{transition:none}}`;
let cur=null,pushed=false;
function close(fromPop){
 const s=cur;if(!s)return;cur=null;
 s.classList.remove('open');D.documentElement.style.overflow='';
 W.setTimeout(()=>s.remove(),320);
 if(!fromPop&&pushed&&history.state&&history.state.uzmedSheet){pushed=false;history.back();}else pushed=false;
}
function open(url,opts){
 if(cur)return true;
 let u;try{u=new URL(url,location.href);}catch{return false}
 if(u.origin!==location.origin)return false;
 if(!D.getElementById('uzmedSheetCss')){const c=D.createElement('style');c.id='uzmedSheetCss';c.textContent=CSS;D.head.appendChild(c);}
 try{W.closeMenu?.();}catch{}
 const s=D.createElement('div');s.className='uzmed-sheet';s.setAttribute('role','dialog');s.setAttribute('aria-label',(opts&&opts.title)||'UZMED');
 const f=D.createElement('iframe');f.src=u.pathname+u.search+u.hash;f.title=(opts&&opts.title)||'UZMED';s.appendChild(f);D.body.appendChild(s);cur=s;
 D.documentElement.style.overflow='hidden';
 W.requestAnimationFrame(()=>W.requestAnimationFrame(()=>s.classList.add('open')));
 try{history.pushState(Object.assign({},history.state||{},{uzmedSheet:1}),'');pushed=true;}catch{pushed=false;}
 return true;
}
W.addEventListener('message',e=>{if(e.origin===location.origin&&e.data&&e.data.type==='uzmed-sheet-close'&&cur&&e.source===cur.querySelector('iframe')?.contentWindow)close(false);});
W.addEventListener('popstate',()=>{if(cur)close(true);});
D.addEventListener('keydown',e=>{if(e.key==='Escape'&&cur)close(false);});
// Menu items that used to leave the app: open them in the sheet instead.
D.addEventListener('click',e=>{
 if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 for(const sel in ROUTES){
  const el=e.target.closest&&e.target.closest(sel);
  if(!el)continue;
  if(open(ROUTES[sel].url,ROUTES[sel])){e.preventDefault();e.stopImmediatePropagation();}
  return;
 }
},true);
W.UZMEDSheet={open,close:()=>close(false),version:1};
})(window,document);
