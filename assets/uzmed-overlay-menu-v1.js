/* UZMED overlay menu v1 (2026-12-13).
 * To'liq ekranli panellar (Klinik shkalalar, WHO o'sish, Dori narxlari, Differensial, DDI Pro, AI modellar)
 * asosiy menyu tugmasini qoplab qo'yadi. Har bir panel sarlavhasiga o'sha yon menyuni ochadigan tugma qo'shiladi.
 * Faqat qo'shimcha: mavjud UZMEDNavigation.open() chaqiriladi; panel mantig'i va ma'lumotlar o'zgarmaydi. */
(function(W,D){
'use strict';
if(W.UZMEDOverlayMenu)return;
var NS='http://www.w3.org/2000/svg',MARK='data-uzmed-ovm';
var HEADERS=['.ucs-hd','.ugr-hd','.uz-price-head','.uzdx2-top','.uzdp-hd'];
var CSS=
'html.uzmed-ovm-on .uxn-backdrop{z-index:2147483200!important}html.uzmed-ovm-on .uxn-sidebar{z-index:2147483201!important}'+
 'html.uzmed-ovm-on .uzmed-sheet{z-index:2147483100!important}'+
 'html.uzmed-ovm-on #uzmedSourcesView{z-index:2147483100!important}'+
 'html body:not(#_a):not(#_b):not(#_c):not(#_d) #ugReturn{display:none!important}'+
'html:root{--uzs-top:env(safe-area-inset-top,0px)}'+
'html body:not(#_a):not(#_b):not(#_c):not(#_d) #uzmedSectionBar{display:none!important}'+
'html body:not(#_a):not(#_b):not(#_c):not(#_d) #uzmedSourcesView .usv-top{display:block!important}html body:not(#_a):not(#_b):not(#_c):not(#_d) #uzmedSourcesView .usv-back{display:none!important}'+
'html body:not(#_a):not(#_b):not(#_c):not(#_d) .uzmed-ovm-btn[data-uzmed-ovm]{display:inline-flex!important;width:44px!important;height:44px!important;min-width:44px!important;margin:0 10px 0 0!important;padding:0!important;border-radius:12px!important;border:1px solid #0f766e!important;background:#0f766e!important;color:#fff!important;box-shadow:none!important;opacity:1!important}'+
'.usv-bar>.uzmed-ovm-btn{margin:0 10px 0 0}'+
'html body:not(#_a):not(#_b):not(#_c):not(#_d) :is(.uzdp-hd,.ucs-hd,.ugr-hd,.uz-price-head,.uzdx2-top){box-sizing:border-box!important;min-height:64px!important;padding:10px 14px!important;align-items:center!important}'+
'html body:not(#_a):not(#_b):not(#_c):not(#_d) :is(.ucs-hd,.ugr-hd)>b{font-size:16px!important;font-weight:700!important}'+
'html body:not(#_a):not(#_b):not(#_c):not(#_d) .uz-price-status{margin:0 auto 16px!important;width:calc(100% - 40px)!important;max-width:680px!important;border-radius:12px!important}'+
'html body:not(#_a):not(#_b):not(#_c):not(#_d) #uzPriceDialog>.uz-price-head{max-width:none!important}'+
'html body:not(#_a):not(#_b):not(#_c):not(#_d) #uzPriceDialog .uzmed-ovm-btn:focus{outline:none!important}'+
'html body:not(#_a):not(#_b):not(#_c):not(#_d) #uzmedSourcesView .usv-brand{margin-left:0!important}'+
'html body:not(#_a):not(#_b):not(#_c):not(#_d) #uzmedV5Modal{padding:0!important}'+
'html body:not(#_a):not(#_b):not(#_c):not(#_d) #uzmedV5Panel{max-width:none!important;border-radius:0!important;border:0!important;box-shadow:none!important;min-height:100%!important;padding:10px 14px 16px!important}'+
'html body:not(#_a):not(#_b):not(#_c):not(#_d) #uzmedV5Panel>.uzmed-ovm-btn{top:10px!important;left:14px!important}'+
'html body:not(#_a):not(#_b):not(#_c):not(#_d) #uzmedV5Panel.uzmed-ovm-has>h2{display:flex!important;align-items:center!important;min-height:44px!important;margin:0 0 12px!important;padding-left:58px!important;font-size:16px!important;font-weight:700!important}'+
'.uzmed-ovm-btn{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;width:40px;height:40px;margin:0 10px 0 0;padding:0;border-radius:12px;border:1px solid #0f766e;background:#0f766e;color:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent}'+
'.uzmed-ovm-btn svg{width:22px;height:22px;display:block}.uzmed-ovm-btn:focus-visible{outline:2px solid #5eead4;outline-offset:2px}'+
'#uzmedV5Panel>.uzmed-ovm-btn{position:absolute;top:12px;left:12px;margin:0;z-index:3}#uzmedV5Panel.uzmed-ovm-has>h2{padding-left:52px}';
function icon(){
 var s=D.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.setAttribute('fill','none');
 s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','2');s.setAttribute('stroke-linecap','round');
 var p=D.createElementNS(NS,'path');p.setAttribute('d','M4 6h16M4 12h16M4 18h16');s.appendChild(p);return s;
}
function make(){
 var b=D.createElement('button');b.type='button';b.className='uzmed-ovm-btn';b.setAttribute(MARK,'1');b.setAttribute('data-uzm-lg-skip','');
 b.setAttribute('aria-label','Menyuni ochish');b.appendChild(icon());
 b.addEventListener('click',function(e){
  e.preventDefault();e.stopPropagation();
  ensureCss();
  /* <dialog> (Dori narxlari) brauzerning top-layer'ida: z-index uni oshira olmaydi, shuning uchun avval yopiladi. */
  var dlg=b.closest&&b.closest('dialog[open]'),wait=0;
  if(dlg){try{var cb=dlg.querySelector('#uzPriceClose');if(cb)cb.click();else dlg.close();}catch(err){}wait=60;}
  W.setTimeout(function(){try{if(W.UZMEDNavigation&&W.UZMEDNavigation.open)W.UZMEDNavigation.open();}catch(err){}},wait);
 });
 return b;
}
/* Yon menyudan Tibbiy huquq / Manbalar / Qabul / PRO tanlanganda telefondagi menyu yopiladi.
   drawer belgisi oldin olinadi: aks holda close() history.back() qilib, ochilayotgan bo'limni yopadi. */
W.addEventListener('click',function(e){
 if(!e.target.closest||!e.target.closest('#uzmedNavSources20261023,#uzmedNavLegal20261023,#uzmedNavQabul20261023,#uzmedNavPro'))return;
 try{
  var k='uzmedWorkspaceV12',st=Object.assign({},W.history.state);
  if(st[k]&&st[k].drawer){st[k]=Object.assign({},st[k],{drawer:false});W.history.replaceState(st,'');}
  W.UZMEDNavigation.close();
 }catch(err){}
},true);
function ensureCss(){
 if(!D.getElementById('uzmedOverlayMenuCss')){var st=D.createElement('style');st.id='uzmedOverlayMenuCss';st.textContent=CSS;(D.head||D.documentElement).appendChild(st);}
 D.documentElement.classList.add('uzmed-ovm-on');
}
function ensure(){
 ensureCss();
 HEADERS.forEach(function(sel){
  D.querySelectorAll(sel).forEach(function(h){
   if(h.querySelector(':scope > ['+MARK+']'))return;
   h.insertBefore(make(),h.firstChild);
  });
 });
 var sb=D.querySelector('#uzmedSourcesView .usv-bar');
 if(sb&&!sb.querySelector(':scope > ['+MARK+']'))sb.insertBefore(make(),sb.firstChild);
 var panel=D.getElementById('uzmedV5Panel');
 if(panel&&!panel.querySelector(':scope > ['+MARK+']')){panel.classList.add('uzmed-ovm-has');panel.insertBefore(make(),panel.firstChild);}
}
function schedule(){[60,250,700,1500].forEach(function(ms){W.setTimeout(ensure,ms);});}
function boot(){
 ensure();
 /* Panellar bosish/navigatsiya orqali ochiladi: shundan keyin qisqa vaqt tekshiramiz (doimiy observer yo'q). */
 D.addEventListener('click',schedule,true);
 W.addEventListener('popstate',schedule);
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
W.UZMEDOverlayMenu={version:1,ensure:ensure};
})(window,document);
