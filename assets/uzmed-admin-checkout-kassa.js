(function(){
'use strict';
const app=window.Telegram?.WebApp,init=app?.initData||'';
const form=document.querySelector('#kassaform'),key=document.querySelector('#kassakey'),price=document.querySelector('#kassaprice');
const button=document.querySelector('#kassasave'),status=document.querySelector('#kassastatus'),state=document.querySelector('#kassaState');
const say=m=>{status.textContent=m};
const fmt=n=>Number(n).toLocaleString('uz-UZ');
async function post(path,body){
 const r=await fetch('/api/admin-voice/'+path,{method:'POST',cache:'no-store',credentials:'same-origin',
  headers:{'Content-Type':'application/json','X-Telegram-Init-Data':init},body:JSON.stringify(body||{})});
 let j={};try{j=await r.json()}catch{}
 return {ok:r.ok&&j.ok,j};
}
async function loadState(){
 if(!init){state.textContent='Oynani faqat @uzmedadminbot ichidan oching.';return}
 try{
  const {ok,j}=await post('checkout-kassa-status');
  if(!ok){state.textContent='Holatni o‘qib bo‘lmadi.';return}
  if(j.connected){state.textContent='To‘lov yoqilgan. PRO narxi: '+fmt(j.price_uzs)+' so‘m / 30 kun.';price.value=j.price_uzs;key.required=false;}
  else{state.textContent='To‘lov hali yoqilmagan. Kassa kaliti va narxni kiriting.';key.required=true;}
 }catch{state.textContent='Holatni o‘qib bo‘lmadi.'}
}
if(init){button.disabled=false}
loadState();
form.addEventListener('submit',async e=>{
 e.preventDefault();
 if(!init||button.disabled)return;
 const k=key.value.trim(),p=Number(price.value);
 if(!Number.isInteger(p)||p<1000||p>10000000){say('Narx 1 000 dan 10 000 000 so‘mgacha butun son bo‘lishi kerak.');return}
 if(k&&!/^[A-Za-z0-9._:|+\/=-]{16,256}$/.test(k)){say('Kalit formati mos kelmayapti. Qayta nusxalang.');return}
 button.disabled=true;say('Kassa #83 tekshirilmoqda…');
 try{
  const {ok,j}=await post('checkout-kassa-install',{api_key:k,price_uzs:p});
  if(ok){key.value='';say('Ulandi. Endi zmed.uz’da PRO '+fmt(j.price_uzs)+' so‘mga Checkout.uz orqali to‘lanadi.');loadState();}
  else{
   const errors={invalid_key_format:'Kalit formati xato.',invalid_price:'Narx noto‘g‘ri.',
    checkout_kassa_key_validation_failed:'Checkout.uz kalitni tasdiqlamadi. Kassa API kalitini (Profil emas) tekshiring yoki IP ruxsatini oching: 193.181.216.54.',
    telegram_auth_required:'Telegram sessiyasi eskirgan. Botdan qayta oching.',too_many_attempts:'Ko‘p urinish. 15 daqiqadan keyin qayta urinib ko‘ring.',
    origin_required:'Ushbu oynani @uzmedadminbot ichidan oching.'};
   say(errors[j.error]||'Ulash amalga oshmadi. Oldingi sozlamalar saqlandi.');
  }
 }catch{say('Ulanish xatosi. Internetni tekshirib, qayta urinib ko‘ring.')}
 finally{button.disabled=false}
});
window.addEventListener('pagehide',()=>{key.value=''});
})();
