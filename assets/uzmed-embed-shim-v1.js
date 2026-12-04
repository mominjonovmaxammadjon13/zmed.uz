/* UZMED embed shim v1 (2026-12-04). Only active when this page runs inside the
 * main app's in-app sheet: "/" links close the sheet instead of reloading the app,
 * and in-section links replace the frame page so the phone's back button closes it. */
(function(W,D){
'use strict';
var emb=false;try{emb=W.self!==W.top&&W.parent.location.origin===W.location.origin;}catch(e){emb=false;}
if(!emb)return;
D.documentElement.classList.add('uzmed-embedded');
D.addEventListener('click',function(e){
 if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
 if(a.target&&a.target!=='_self')return;
 var u;try{u=new URL(a.getAttribute('href'),W.location.href);}catch(_){return;}
 if(u.origin!==W.location.origin)return;
 if(u.pathname==='/'&&!u.search){e.preventDefault();e.stopImmediatePropagation();W.parent.postMessage({type:'uzmed-sheet-close'},W.location.origin);return;}
 if(u.pathname===W.location.pathname&&u.search===W.location.search&&u.hash)return;
 e.preventDefault();e.stopImmediatePropagation();W.location.replace(u.href);
},true);
})(window,document);
