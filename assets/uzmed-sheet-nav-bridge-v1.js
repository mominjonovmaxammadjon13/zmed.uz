/* UZMED sheet nav bridge v1 (2026-12-13).
 * Tibbiy huquq kabi iframe sahifalardagi yon menyudan tanlangan bo'limni asosiy ilovada ochadi.
 * Faqat qo'shimcha: mavjud navigatsiya (UZMEDNavigation.activate) chaqiriladi, hech narsa o'zgartirilmaydi. */
(function(W,D){
'use strict';
if(W.UZMEDSheetNavBridge)return;
var KEYS={home:1,chat:1,calculate:1,analysis:1,differential:1,specialists:1,mkb:1,drugs:1,interactions:1,protocols:1,derma:1,scores:1,growth:1,patients:1,qabul:1,prices:1,history:1,models:1,search:1,profile:1,settings:1,sources:1};
function fromSheet(e){
 if(e.origin!==W.location.origin||!e.data||e.data.type!=='uzmed-sheet-nav')return false;
 var f=D.querySelector('.uzmed-sheet iframe');return !!(f&&e.source===f.contentWindow);
}
function launch(key){
 try{
  if(key==='qabul'){var q=D.getElementById('uzmedNavQabul20261023');if(q){q.click();return true;}W.dispatchEvent(new Event('uzmed:qabul-open'));return true;}
  if(key==='sources'){var s=D.getElementById('uzmedNavSources20261023');if(s&&!s.disabled){s.click();return true;}if(W.UZMEDSourcesUI&&W.UZMEDSourcesUI.open){W.UZMEDSourcesUI.open();return true;}return false;}
  if(key==='profile'&&W.UZMEDAuth&&W.UZMEDAuth.open){W.UZMEDAuth.open();return true;}
  var nav=W.UZMEDNavigation;
  if(nav&&nav.activate)return nav.activate(key)!==false;
 }catch(err){}
 return false;
}
function go(key){
 var tries=0;
 (function step(){if(launch(key)||++tries>=12)return;W.setTimeout(step,250);})();
}
W.addEventListener('message',function(e){
 if(!fromSheet(e))return;
 var key=String(e.data.key||'');if(!KEYS[key])return;
 try{if(W.UZMEDSheet&&W.UZMEDSheet.close)W.UZMEDSheet.close();}catch(err){}
 W.setTimeout(function(){go(key);},400); // sheet yopilib, history.back() tugagach
});
/* Mustaqil sahifadan /?uzmed_target=qabul bilan kelganda (route-section bu kalitni bilmaydi). */
try{
 var u=new URL(W.location.href);
 if(u.searchParams.get('uzmed_target')==='qabul'){
  var n=0,t=W.setInterval(function(){
   if(D.getElementById('uzmedNavQabul20261023')||++n>40){W.clearInterval(t);
    try{u.searchParams.delete('uzmed_target');W.history.replaceState(W.history.state,'',u.pathname+u.search+u.hash);}catch(err){}
    go('qabul');}
  },250);
 }
}catch(err){}
W.UZMEDSheetNavBridge={version:1};
})(window,document);
