/* UZMED prerecorded interface guidance. No dynamic TTS or patient text leaves the browser. */
(function(W,factory){'use strict';const api=factory();if(typeof module==='object'&&module.exports){module.exports=api;return;}if(!W.UZMEDVoiceGuide)W.UZMEDVoiceGuide=api.install(W);})(typeof window==='object'?window:globalThis,function(){'use strict';
const CLIPS={"home":{"text":"UZMED. Kerakli bo‘limni menyudan tanlang. Ovozli yordamni istalgan payt o‘chirishingiz yoki qayta tinglashingiz mumkin.","url":"/assets/uzmed-voice-guide-v1/welcome.adam.20261102.mp3"},"chat":{"text":"Bu UZMED Chat bo‘limi. Savol bering. Klinik holatni men bilan muhokama qiling. Yordam berishga tayyorman, doktor.","url":"/assets/uzmed-voice-guide-v1/chat.adam.20261102.mp3"},"qabul":{"text":"Shifokor qabuli. Shikoyat, anamnez va ko‘rik ma’lumotlarini kiriting. Hujjatni saqlashdan oldin ko‘rib chiqing.","url":"/assets/uzmed-voice-guide-v1/qabul.xurshid.20261102.mp3"},"patients":{"text":"Bemorlarim. Bu yerda bemor qo‘shish, qidirish va uning oldingi qabul yozuvlarini ko‘rish mumkin.","url":"/assets/uzmed-voice-guide-v1/patients.xurshid.20261102.mp3"},"analysis":{"text":"Tahlil bo‘limi. Rasm yoki hujjatni tanlang, shaxsiy ma’lumotlarni berkiting, keyin tahlilni boshlang.","url":"/assets/uzmed-voice-guide-v1/analysis.xurshid.20261102.mp3"},"protocols":{"text":"Tashxis va protokollar. Kerakli kasallikni toping. Tavsiyaning manbasi va bemorga mosligini tekshiring.","url":"/assets/uzmed-voice-guide-v1/protocols.xurshid.20261102.mp3"},"calculate":{"text":"Hisoblash bo‘limi. So‘ralgan qiymatlarni to‘g‘ri birliklarda kiriting. Hisob natijasini tekshirib qo‘llang.","url":"/assets/uzmed-voice-guide-v1/calculate.xurshid.20261102.mp3"},"drugs":{"text":"Dorilar bo‘limi. Dori nomi, tarkibi va yo‘riqnomasini qidiring. O‘xshash nomli preparatlarni farqlang.","url":"/assets/uzmed-voice-guide-v1/drugs.xurshid.20261102.mp3"},"prices":{"text":"Dorixona va narxlar. Hudud hamda preparatni tanlang. Narx va mavjudlikni dorixonadan tasdiqlang.","url":"/assets/uzmed-voice-guide-v1/prices.xurshid.20261102.mp3"},"mkb":{"text":"Kasalliklar kodlari. Kasallik nomi yoki MKB kodini yozib qidiring. Topilgan kodning ta’rifini tekshiring.","url":"/assets/uzmed-voice-guide-v1/mkb.xurshid.20261102.mp3"},"derma":{"text":"Dermatologiya bo‘limi. Kasalliklar va teri holatlari haqidagi ma’lumotlarni ko‘ring.","url":"/assets/uzmed-voice-guide-v1/derma.xurshid.20261102.mp3"},"specialists":{"text":"Mutaxassislar bo‘limi. Kerakli yo‘nalishni tanlab, shu sohaga oid savolni kiriting.","url":"/assets/uzmed-voice-guide-v1/specialists.xurshid.20261102.mp3"},"differential":{"text":"Differensial tahlil. Bemorning belgilari va muhim ma’lumotlarini kiriting. Natija yakuniy tashxis o‘rnini bosmaydi.","url":"/assets/uzmed-voice-guide-v1/differential.xurshid.20261102.mp3"},"interactions":{"text":"Dorilarning o‘zaro ta’siri. Preparatlar nomini aniq kiriting va aniqlangan ogohlantirishlarni ko‘rib chiqing.","url":"/assets/uzmed-voice-guide-v1/interactions.xurshid.20261102.mp3"},"scores":{"text":"Klinik shkalalar. Kerakli shkalani tanlab, mezonlarni to‘ldiring. Hisoblangan ballni klinik holat bilan baholang.","url":"/assets/uzmed-voice-guide-v1/scores.xurshid.20261102.mp3"},"growth":{"text":"Bolalar o‘sishi. Yosh, jins va o‘lchovlarni to‘g‘ri kiriting. Natijani bolaning rivojlanishi bilan birga baholang.","url":"/assets/uzmed-voice-guide-v1/growth.xurshid.20261102.mp3"},"legal":{"text":"Tibbiy huquq. Mavzuni tanlang yoki savol yozing. Javobdagi rasmiy manba va hujjat sanasini tekshiring.","url":"/assets/uzmed-voice-guide-v1/legal.xurshid.20261102.mp3"},"sources":{"text":"Bo‘lim manbalari. UZMED foydalanadigan ma’lumotnoma va rasmiy havolalarni shu yerdan ko‘rishingiz mumkin.","url":"/assets/uzmed-voice-guide-v1/sources.xurshid.20261102.mp3"},"history":{"text":"Suhbatlar tarixi. Kerakli suhbatni tanlab, oldingi yozishmalarni ko‘ring.","url":"/assets/uzmed-voice-guide-v1/history.xurshid.20261102.mp3"},"settings":{"text":"Sozlamalar. Til, ko‘rinish va boshqa imkoniyatlarni o‘zingizga moslang.","url":"/assets/uzmed-voice-guide-v1/settings.xurshid.20261102.mp3"},"profile":{"text":"Akkaunt va profil. Shaxsiy akkauntingiz va obuna holatini tekshiring.","url":"/assets/uzmed-voice-guide-v1/profile.xurshid.20261102.mp3"},"models":{"text":"Model tanlash. Tarifingizda mavjud imkoniyatlarni ko‘ring va vazifaga mos modelni tanlang.","url":"/assets/uzmed-voice-guide-v1/models.xurshid.20261102.mp3"},"search":{"text":"Qidiruv bo‘limi. Izlayotgan dori, kasallik yoki ma’lumot nomini yozing.","url":"/assets/uzmed-voice-guide-v1/search.xurshid.20261102.mp3"},"admin":{"text":"Admin boshqaruvi. O‘zgarishlarni qo‘llashdan oldin ularning ta’sirini tekshiring.","url":"/assets/uzmed-voice-guide-v1/admin.xurshid.20261102.mp3"},"login":{"text":"Akkauntingizga kiring. Kirish ma’lumotlaringizni boshqalarga bermang.","url":"/assets/uzmed-voice-guide-v1/login.xurshid.20261102.mp3"},"pro":{"text":"Pro tarifi kengaytirilgan modellar va imkoniyatlarni ochadi. Obuna narxi hamda muddatini ko‘rib chiqing.","url":"/assets/uzmed-voice-guide-v1/pro.xurshid.20261102.mp3"},"new_patient":{"text":"Yangi bemor. Bemor ma’lumotlarini tekshirib kiriting va qabul yozuvini to‘ldiring.","url":"/assets/uzmed-voice-guide-v1/new_patient.xurshid.20261102.mp3"},"new_chat":{"text":"Yangi suhbat. Savolingizni yozing. Oldingi suhbatdan kerakli ma’lumotni alohida kiriting.","url":"/assets/uzmed-voice-guide-v1/new_chat.xurshid.20261102.mp3"},"upload":{"text":"Rasm yoki faylni tanlang. Yuborishdan oldin undagi shaxsiy ma’lumotlarni tekshiring.","url":"/assets/uzmed-voice-guide-v1/upload.xurshid.20261102.mp3"},"camera":{"text":"Varaqni to‘liq va yaxshi yorug‘likda suratga oling. Yozuvlar tiniq ko‘rinsin.","url":"/assets/uzmed-voice-guide-v1/camera.xurshid.20261102.mp3"},"redact":{"text":"Shaxsiy ma’lumotlarni berkitish. Avtomatik aniqlash ayrim yozuvlarni o‘tkazishi mumkin. Natijani ko‘rib chiqing.","url":"/assets/uzmed-voice-guide-v1/redact.xurshid.20261102.mp3"},"unmasked":{"text":"Berkitmasdan yuborishda ko‘rinib turgan shaxsiy ma’lumotlar tashqi xizmatga ketishi mumkin.","url":"/assets/uzmed-voice-guide-v1/unmasked.xurshid.20261102.mp3"},"analyze":{"text":"Tahlilni boshlash. Tayyorlangan fayl va savolni tekshiring. Natija kelguncha kuting yoki bekor qiling.","url":"/assets/uzmed-voice-guide-v1/analyze.xurshid.20261102.mp3"},"argon":{"text":"Murakkab tahlil pullik. Argon faqat adminning shu so‘rovga alohida tasdig‘i bilan chaqiriladi.","url":"/assets/uzmed-voice-guide-v1/argon.xurshid.20261102.mp3"},"send":{"text":"Savolni yuborish. Savolingizni aniq yozing va keraksiz shaxsiy ma’lumotlarni qo‘shmang.","url":"/assets/uzmed-voice-guide-v1/send.xurshid.20261102.mp3"},"save":{"text":"Saqlashdan oldin kiritgan ma’lumotlaringizni tekshiring. Natija haqidagi xabarni kuting.","url":"/assets/uzmed-voice-guide-v1/save.xurshid.20261102.mp3"},"print":{"text":"Chop etish. Hujjat ko‘rinishi va sahifalarni tekshirib, kerakli printerni tanlang.","url":"/assets/uzmed-voice-guide-v1/print.xurshid.20261102.mp3"},"copy":{"text":"Nusxalash. Olingan matnni kerakli joyga qo‘yishdan oldin tekshiring.","url":"/assets/uzmed-voice-guide-v1/copy.xurshid.20261102.mp3"},"download":{"text":"Yuklab olish. Faylni qurilmangizdagi xavfsiz joyga saqlang.","url":"/assets/uzmed-voice-guide-v1/download.xurshid.20261102.mp3"},"delete":{"text":"O‘chirishdan oldin aynan kerakli yozuv tanlanganini tekshiring. Tasdiqlash oynasiga e’tibor bering.","url":"/assets/uzmed-voice-guide-v1/delete.xurshid.20261102.mp3"},"reset":{"text":"Tozalashda kiritilgan ma’lumot yo‘qolishi mumkin. Kerakli yozuvni avval saqlang.","url":"/assets/uzmed-voice-guide-v1/reset.xurshid.20261102.mp3"},"back":{"text":"Oldingi oynaga qaytish.","url":"/assets/uzmed-voice-guide-v1/back.xurshid.20261102.mp3"},"next":{"text":"Keyingi qadamga o‘tish. Majburiy maydonlar to‘ldirilganini tekshiring.","url":"/assets/uzmed-voice-guide-v1/next.xurshid.20261102.mp3"},"close":{"text":"Oynani yopish. Saqlanmagan o‘zgarishlar bo‘lsa, ularni tekshiring.","url":"/assets/uzmed-voice-guide-v1/close.xurshid.20261102.mp3"},"template":{"text":"Shablonlar. Mos shaklni tanlab, uni bemorning haqiqiy ma’lumotlari bilan to‘ldiring.","url":"/assets/uzmed-voice-guide-v1/template.xurshid.20261102.mp3"},"microphone":{"text":"Ovozli kiritishda aniq va qisqa gapiring. Yozuv vaqtida ovozli yo‘riqnoma to‘xtaydi.","url":"/assets/uzmed-voice-guide-v1/microphone.xurshid.20261102.mp3"},"cancel":{"text":"Jarayonni bekor qilish. Holat haqidagi xabarni tekshiring.","url":"/assets/uzmed-voice-guide-v1/cancel.xurshid.20261102.mp3"},"zoom":{"text":"Rasm ko‘rinishini kattalashtirish yoki kichraytirish.","url":"/assets/uzmed-voice-guide-v1/zoom.xurshid.20261102.mp3"},"rotate":{"text":"Rasmni aylantirish. Yozuvlarni o‘qish qulay bo‘lgan holatni tanlang.","url":"/assets/uzmed-voice-guide-v1/rotate.xurshid.20261102.mp3"},"page":{"text":"Hujjat sahifalari orasida o‘tish. Kerakli sahifani ko‘rib chiqing.","url":"/assets/uzmed-voice-guide-v1/page.xurshid.20261102.mp3"},"theme":{"text":"Ilovaning yorug‘ yoki qorong‘i ko‘rinishini tanlash.","url":"/assets/uzmed-voice-guide-v1/theme.xurshid.20261102.mp3"},"internet":{"text":"Internet manbalari. Topilgan ma’lumotning manbasi va yangiligini tekshiring.","url":"/assets/uzmed-voice-guide-v1/internet.xurshid.20261102.mp3"},"knowledge":{"text":"UZMED bazasi. Ichki tibbiy manbalardan foydalanish rejimi.","url":"/assets/uzmed-voice-guide-v1/knowledge.xurshid.20261102.mp3"},"preview":{"text":"Hujjat ko‘rinishi. Matn, maydonlar va sahifa joylashuvini tekshiring.","url":"/assets/uzmed-voice-guide-v1/preview.xurshid.20261102.mp3"},"menu":{"text":"Menyudan kerakli bo‘limni tanlang.","url":"/assets/uzmed-voice-guide-v1/menu.xurshid.20261102.mp3"},"button":{"text":"Ochilgan oynadagi ko‘rsatmalarga amal qilib, kerakli tanlovni bajaring.","url":"/assets/uzmed-voice-guide-v1/button.xurshid.20261102.mp3"},"free_plan":{"text":"Siz bepul tarifdasiz. Bepul tahlildan foydalanishingiz mumkin. Pro obunasi kengaytirilgan modellarni ochadi. Tarif shartlarini ko‘rib chiqing.","url":"/assets/uzmed-voice-guide-v1/free_plan.xurshid.20261102.mp3"},"free_unavailable":{"text":"Bepul tahlil hozir yakunlanmadi. Keyinroq qayta urinishingiz yoki Pro tarifini ko‘rib chiqishingiz mumkin.","url":"/assets/uzmed-voice-guide-v1/free_unavailable.xurshid.20261102.mp3"},"pro_required":{"text":"Bu imkoniyat uchun faol Pro obunasi kerak. Tarif shartlarini ko‘rib, o‘zingizga mosini tanlang.","url":"/assets/uzmed-voice-guide-v1/pro_required.xurshid.20261102.mp3"},"login_required":{"text":"Davom etish uchun o‘z akkauntingizga kiring. Boshqa odamning kirish ma’lumotlarini ishlatmang.","url":"/assets/uzmed-voice-guide-v1/login_required.xurshid.20261102.mp3"},"required":{"text":"Ayrim ma’lumotlar yetishmayapti. Belgilangan maydonlarni to‘ldirib, qayta urinib ko‘ring.","url":"/assets/uzmed-voice-guide-v1/required.xurshid.20261102.mp3"},"privacy":{"text":"Yuborishdan oldin hujjatdagi ism, telefon va boshqa shaxsiy ma’lumotlarni tekshiring.","url":"/assets/uzmed-voice-guide-v1/privacy.xurshid.20261102.mp3"},"unavailable":{"text":"Amal hozir yakunlanmadi. Ekrandagi xabarni o‘qing va keyinroq qayta urinib ko‘ring.","url":"/assets/uzmed-voice-guide-v1/unavailable.xurshid.20261102.mp3"},"payment":{"text":"Tarif narxi va muddatini tekshiring. To‘lov holati tasdiqlangach, obuna holatini ko‘ring.","url":"/assets/uzmed-voice-guide-v1/payment.xurshid.20261102.mp3"},"logout":{"text":"Akkauntdan chiqish. Saqlanmagan ma’lumotlaringizni avval tekshiring.","url":"/assets/uzmed-voice-guide-v1/logout.xurshid.20261102.mp3"},"password":{"text":"Parolni xavfsiz saqlang. Uni boshqalarga yubormang.","url":"/assets/uzmed-voice-guide-v1/password.xurshid.20261102.mp3"},"retry":{"text":"Qayta urinishdan oldin ekrandagi xabarni tekshiring.","url":"/assets/uzmed-voice-guide-v1/retry.xurshid.20261102.mp3"},"permission":{"text":"Bu amal uchun akkauntingizda kerakli ruxsat tasdiqlanmagan. Ekrandagi ko‘rsatmani tekshiring.","url":"/assets/uzmed-voice-guide-v1/permission.xurshid.20261102.mp3"},"welcome":{"text":"Salom doktor. Sizni ko‘rganimdan xursandman.","url":"/assets/uzmed-voice-guide-v1/welcome.adam.20261102.mp3"},"qabul_complaints":{"text":"Shikoyatlar. Bemorning asosiy shikoyatlari va qachondan boshlanganini kiriting.","url":"/assets/uzmed-voice-guide-v1/qabul_complaints.d5a5e7ff453a.mp3"},"qabul_history":{"text":"Anamnez. Kasallik kechishi, oldingi kasalliklar, dorilar va allergiya haqida yozing.","url":"/assets/uzmed-voice-guide-v1/qabul_history.4cdda56e55bf.mp3"},"qabul_exam":{"text":"Ko‘rik. Obyektiv ko‘rik va zarur holatlarda nevrologik hamda mahalliy belgilarni kiriting.","url":"/assets/uzmed-voice-guide-v1/qabul_exam.7621c08dedd4.mp3"},"qabul_tests":{"text":"Tekshiruvlar. Tekshiruv rejasini yoki natijalarni kiriting. Qiymat, birlik va laboratoriya me’yorini tekshiring.","url":"/assets/uzmed-voice-guide-v1/qabul_tests.dbb3ec6a3e16.mp3"},"qabul_diagnosis":{"text":"Tashxis. Klinik tashxisni kiriting va MKB kodini tekshiring. Hamroh kasalliklar hamda asoratlarni alohida yozing.","url":"/assets/uzmed-voice-guide-v1/qabul_diagnosis.8c7aaaec4de4.mp3"},"qabul_treatment":{"text":"Davolash. Shablon yoki dori guruhini tanlang. Tayinlovning dozasi, qabul tartibi va xavfsizligini tekshiring.","url":"/assets/uzmed-voice-guide-v1/qabul_treatment.d4773e581d6c.mp3"},"qabul_advice":{"text":"Tavsiyalar. Bemor uchun ko‘rsatmalar va qayta ko‘rik muddatini yozing.","url":"/assets/uzmed-voice-guide-v1/qabul_advice.2c9d6ff001ac.mp3"},"legal_doctor":{"text":"Shifokor huquqlari. Kasbiy faoliyat, mehnat va mas’uliyatga oid hujjatlarni shu yerdan toping.","url":"/assets/uzmed-voice-guide-v1/legal_doctor.bff404e71a79.mp3"},"legal_patient":{"text":"Bemor huquqlari. Rozilik, tibbiy sir va huquqlarni himoya qilishga oid rasmiy hujjatlarni ko‘ring.","url":"/assets/uzmed-voice-guide-v1/legal_patient.d5ca166ca805.mp3"},"legal_sources":{"text":"Rasmiy manbalar. Kerakli qonun yoki Sog‘liqni saqlash vazirligi hujjatini tanlab, asl manbasini oching.","url":"/assets/uzmed-voice-guide-v1/legal_sources.66ea4c69a541.mp3"},"patient_search":{"text":"Bemorni qidirish. Ism, familiya yoki bemor identifikatorini yozing. Natijadan kerakli bemorni tanlang.","url":"/assets/uzmed-voice-guide-v1/patient_search.d5216d901ac1.mp3"}};
const normalize=s=>String(s||'').toLowerCase().replace(/[‘’ʻʼ`]/g,"'").replace(/\s+/g,' ').trim();
const SECTIONS={home:'home',chat:'chat',doktor:'chat',qabul:'qabul',patients:'patients',analysis:'analysis',tahlil:'analysis',protocols:'protocols',tashxis:'protocols',calculate:'calculate',dose:'calculate',drugs:'drugs',dorilar:'drugs',prices:'prices',mkb:'mkb',derma:'derma',specialists:'specialists',differential:'differential',interactions:'interactions',scores:'scores',growth:'growth',legal:'legal',sources:'sources',history:'history',settings:'settings',sozlamalar:'settings',models:'models',search:'search',profile:'profile',pro:'pro',admin:'admin'};
const SCREENS={'uzmed-home-screen':'home','assosi-screen':'protocols','doktor-screen':'chat','dorilar-screen':'drugs','derma-screen':'derma','sozlamalar-screen':'settings','mkb-db-screen':'mkb','ai-tarix-screen':'history','search-screen':'search','cat-screen':'protocols','drug-screen':'drugs','doza-screen':'calculate','patients-screen':'patients','doseCalcPanel':'calculate','tahlilPanel':'analysis','uia-sp-panel':'specialists','uzmed-hisoblash-panel':'calculate','uzmed-specialist-panel':'specialists','uzQabulEntry':'qabul'};
const IDS={nav_assosi:'protocols',nav_dorilar:'drugs',nav_doktor:'chat',nav_derma:'derma',nav_sozlamalar:'settings',uzmeduxlabmenu:'analysis',urmenuspecialist:'specialists',uia_sp_tab:'specialists',uzdx2tab:'differential',uzddxtab:'differential',upmenulink:'patients',uzbemorlarmenu:'patients',uphomelink:'patients',uzmednavqabul20261023:'qabul',uzmedqabulmenuentry:'qabul',uzmednavlegal20261023:'legal',uzmednavsources20261023:'sources',uzpricemenu:'prices',aimbtnchat:'chat',aibtnchat:'chat',aibtndose:'calculate',aibtntahlil:'analysis',uzdplaunch:'interactions',uzmhubbtn:'models',ummodelbutton:'models',uzmedv5modelbtn:'models',uzmedworkspaceaction:'new_chat',aichatfileinput:'upload',aiattachbtn:'upload',uzimgfab:'camera',docalcbtn:'calculate',dccalcbtn:'calculate',showfinalpreview:'preview',previewtoggle:'preview',legalaskbutton:'send'};
function sectionFromLocation(raw){let u;try{u=new URL(raw,'https://zmed.uz');}catch{return null;}const p=u.pathname;if(p.includes('/uzmed-qabul-pilot/'))return 'qabul';if(p.includes('/uzmed-tibbiy-huquq/'))return 'legal';if(p.includes('/uzmed-pro-billing/'))return 'pro';if(/uzmed-core-webapp|admin-(?:checkout|voice|speech)/.test(p))return 'admin';return SECTIONS[u.searchParams.get('section')]||null;}
function controlKey(info={}){
 const id=normalize(info.id).replace(/-/g,'_'),simple=id.replace(/_/g,''),action=normalize(info.action),label=normalize(info.label),onclick=String(info.onclick||'');
 if(/voice(start|pause|stop)|micbtn|micbutton|manualmic|microphone|yozishni|mikrofon|jonli suhbat|ovozli suhbat|suhbatni (boshlash|yakunlash)/.test(simple+' '+label))return /stop|to'xtat|pause|pauza|yakunlash/.test(simple+' '+label)?'@stop-mic':'@mic';
 const section=SECTIONS[info.section];if(section)return section;
 const route=onclick.match(/(?:showNav|menuGoNav|menuGoScreen|switchAiMode)\(['"]([^'"]+)/);if(route)return SECTIONS[route[1]]||SCREENS[route[1]]||null;
 if(/menuGoDoseCalc/.test(onclick))return 'calculate';
 if(IDS[id]||IDS[simple])return IDS[id]||IDS[simple];
 const hrefSection=info.href&&sectionFromLocation(info.href);if(hrefSection)return hrefSection;
 if(action){const actions={automask:'redact',nomask:'unmasked',analyze:'analyze',argon:'argon',camera:'camera',pick:'upload',more:'upload',paint:'redact',rotate:'rotate',zoomin:'zoom',zoomout:'zoom',pdfprev:'page',pdfnext:'page',pdfcheck:'privacy',prev:'back',next:'next',reset:'reset',resetimage:'reset',remove:'delete','cancel-analysis':'cancel',lang:'settings'};if(actions[action])return actions[action];}
 if(/admin/.test(id+' '+label))return 'admin';
 if(/logout|chiqish/.test(id+' '+label))return 'logout';
 if(/password|parol/.test(id+' '+label))return 'password';
 if(/google|login|register|ro'yxat|akkaunt.*kir|^kirish/.test(id+' '+label))return 'login';
 if(/obuna|\bpro\b|checkout|to'lov|tarif/.test(label+' '+id))return /sotib|to'la|buy|purchase/.test(label+' '+id)?'payment':'pro';
 if(/yangi bemor|newpatient|addpatient/.test(label+' '+simple))return 'new_patient';
 if(/yangi chat|newchat/.test(label+' '+simple))return 'new_chat';
 if(/shablon|template/.test(label+' '+id))return 'template';
 if(/qidir|search|finddrug/.test(label+' '+simple))return 'search';
 if(/nusxa|copy/.test(label+' '+id))return 'copy';
 if(/chop|print|^pdf$/.test(label+' '+id))return 'print';
 if(/yuklab|download|word|\.doc|\.ics/.test(label+' '+id))return 'download';
 if(/saqla|save/.test(label+' '+id))return 'save';
 if(/o'chir|delete|olib tash/.test(label+' '+id))return 'delete';
 if(/tozala|reset|clear|asliga/.test(label+' '+id))return 'reset';
 if(/suratga|camera/.test(label+' '+id))return 'camera';
 if(/fayl|biriktir|upload|attach/.test(label+' '+id))return 'upload';
 if(/berkit|bo'yash|redact/.test(label+' '+id))return 'redact';
 if(/tahlil|analy|uzc_run/.test(label+' '+id))return 'analyze';
 if(/hisobla|calculate/.test(label+' '+id))return 'calculate';
 if(/yubor|send|javob olish/.test(label+' '+id))return 'send';
 if(/qayta urin|retry/.test(label+' '+id))return 'retry';
 if(/bekor|cancel/.test(label+' '+id))return 'cancel';
 if(/oldingi|orqaga|back/.test(label+' '+id))return 'back';
 if(/keyingi|davom et|next/.test(label+' '+id))return 'next';
 if(/yopish|close/.test(label+' '+id))return 'close';
 if(/ko'rib chiq|ko'rinish|preview/.test(label+' '+id))return 'preview';
 if(/zoom|kattalasht|kichrayt|^＋$|^－$/.test(label+' '+id))return 'zoom';
 if(/aylantir|rotate/.test(label+' '+id))return 'rotate';
 if(/sahifa|pdfprev|pdfnext/.test(label+' '+id))return 'page';
 if(/tun rejimi|kun.*tun|theme/.test(label+' '+id))return 'theme';
 if(/internet|mdnet/.test(label+' '+id))return 'internet';
 if(/bazasi|bilim|mdkb/.test(label+' '+id))return 'knowledge';
 if(/menyu|menu|sidebar/.test(label+' '+id))return 'menu';
 return 'button';
}
function warningKey(text,{paid=null}={}){const t=normalize(text).slice(0,700);if(!t)return null;
 if(/berkit|shaxsiy ma'lumot|sahifa.*tasdiq/.test(t))return 'privacy';
 if(/akkaunt.*kir|qayta kir|avval.*kir|login|tizimga kir/.test(t))return 'login_required';
 if(/ruxsat|huquq.*tasdiq/.test(t))return 'permission';
 if(/\bpro\b|obuna|premium/.test(t)&&/kerak|talab|sotib|faollashtir|mavjud emas/.test(t))return 'pro_required';
 if(/to'ldir|majburiy|yetishmay|bo'sh|avval.*tanlang/.test(t))return 'required';
 if(/yakunlanmadi|javob.*olinmadi|unavailable|limit|xato|bajarilmadi|ochilmadi|uzilish/.test(t))return paid===false&&/tahlil|model|bepul/.test(t)?'free_unavailable':'unavailable';
 return null;
}
function createPlayer(W,{onState=()=>{},canPlay=()=>true,onEnded=()=>{}}={}){
 const audio=new W.Audio();audio.preload='auto';let sequence=0,last=null,at=0,busy=false,enabled=true;
 try{enabled=W.localStorage.getItem('uzmed.voice-guide.enabled.v1')!=='0';}catch{}
 const emit=state=>onState({state,key:last,enabled,text:last?CLIPS[last].text:''});
 function stop(){sequence++;audio.pause();try{audio.currentTime=0;}catch{}emit('idle');}
 async function play(key,{force=false}={}){if(!CLIPS[key]||!enabled||busy||!canPlay())return false;const now=Date.now();if(!force&&last===key&&(!audio.paused||now-at<1000))return false;
  stop();const own=++sequence;last=key;at=now;audio.src=CLIPS[key].url;emit('loading');
  try{await audio.play();if(own!==sequence)return false;emit('playing');return true;}catch(e){if(own===sequence)emit(e?.name==='NotAllowedError'?'blocked':'error');return false;}
 }
 audio.addEventListener('ended',()=>{emit('idle');onEnded();});audio.addEventListener('error',()=>emit('error'));
 function setEnabled(value,persist=true){enabled=value===true;if(!enabled)stop();if(persist)try{W.localStorage.setItem('uzmed.voice-guide.enabled.v1',enabled?'1':'0');}catch{}emit('idle');}
 return {play,stop,setEnabled,enabled:()=>enabled,last:()=>last,replay:()=>last?play(last,{force:true}):Promise.resolve(false),setBusy:value=>{busy=value===true;if(busy)stop();},audio};
}
function install(W){
 try{if(W.parent!==W&&W.top.document){const top=W.top;if(!top.UZMEDVoiceGuide)top.UZMEDVoiceGuide=install(top);top.UZMEDVoiceGuide.attachDocument(W.document,W);return top.UZMEDVoiceGuide;}}catch{}
 const D=W.document,docs=new WeakSet(),roots=new WeakSet(),frames=new WeakSet(),observedRoots=new Set(),recording=new Set();
 let host,shadow,toggle,status,current=null,access=null,seenWarnings=new Set(),micHold=false,lastState='idle',welcomePending=true,welcomePlaying=false,queuedSection=null,navigationUntil=0,welcomeAutoAttempted=false,welcomeGestureRetried=false;
 let sectionTimer=null,sectionCandidate=null;
 const scheduled=new WeakSet(),welcomeKey='uzmed.voice-guide.welcome.adam.verified.v2';
 try{welcomePending=W.sessionStorage.getItem(welcomeKey)!=='1';}catch{}
 let standaloneAccess=null,accessRevision=0;
 function standaloneToken(){
  if(W.UZMEDAuth||!['legal','pro'].includes(sectionFromLocation(W.location.href)))return '';
  try{
   if(W.localStorage.getItem('uzmed_explicit_signout_v1'))return '';
   const raw=W.localStorage.getItem('uzmed_supabase_session_v2')||W.sessionStorage.getItem('uzmed_supabase_session_v2');
   const session=JSON.parse(raw||'null');
   return session&&Number(session.expires_at)>Date.now()/1000&&typeof session.access_token==='string'?session.access_token:'';
  }catch{return '';}
 }
 function authUserId(){try{const a=W.UZMEDAuth?.getState?.();if(W.UZMEDAuth)return a?.loggedIn&&a.user?.id?String(a.user.id):'';return standaloneAccess&&standaloneAccess.token===standaloneToken()?'verified-standalone':'';}catch{return '';}}
 async function restoreVoiceAccess(){
  if(W.UZMEDAuth)return;
  const revision=++accessRevision,token=standaloneToken();standaloneAccess=null;
  if(!token){player.stop();ensureControl();return;}
  // Existing authenticated read verifies narration access without changing app identity.
  try{
   const response=await W.fetch('/api/billing/me',{headers:{Authorization:'Bearer '+token},credentials:'omit',cache:'no-store',redirect:'error',signal:W.AbortSignal.timeout(10000)});
   const result=await response.json();
   if(response.ok&&result.ok===true&&revision===accessRevision&&token===standaloneToken()){
    standaloneAccess={token};schedule(D,W);
   }
  }catch{}
 }
 let lastAuthenticatedUser=authUserId();
 const speaker='<path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" stroke="currentColor" stroke-linejoin="round"/>';
 const waves='<path d="M15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
 const silent='<path d="m16 9 5 6m0-6-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
 const visible=n=>{if(!n?.isConnected)return false;const view=n.ownerDocument.defaultView;for(let p=n;p?.nodeType===1;p=p.parentElement){const s=view.getComputedStyle(p);if(p.hidden||s.display==='none'||s.visibility==='hidden')return false;}return !!n.getClientRects().length;};
 function mediaBusy(){for(const root of observedRoots){const doc=root.ownerDocument||root;for(const m of doc.querySelectorAll('audio,video'))if(!m.paused&&!m.ended)return true;}return false;}
 const player=createPlayer(W,{canPlay:()=>!!authUserId()&&!recording.size&&!micHold&&!mediaBusy(),onState:update,onEnded:()=>{if(welcomePlaying){welcomePlaying=false;const next=detect(D,W)||queuedSection||current||'home';queuedSection=null;if(next&&next!=='home'&&CLIPS[next])player.play(next,{force:true});}}});
 function update(info){lastState=info.state;if(!info.enabled)welcomePlaying=false;if(!toggle)return;const on=info.enabled;toggle.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+speaker+(on?waves:silent)+'</svg>';toggle.setAttribute('aria-pressed',String(on));toggle.setAttribute('data-on',String(on));toggle.setAttribute('data-playback',info.state);const waiting=on&&welcomePending&&player.audio.paused;const label=waiting?'Kutib olishni tinglash':on&&['idle','blocked','error'].includes(info.state)?'Ovozli yordamni tinglash':on?'Ovozli yordamni o‘chirish':'Ovozli yordamni yoqish';toggle.setAttribute('aria-label',label);toggle.title=label;status.textContent=info.state==='blocked'?'Ovozli yordamni boshlash uchun karnay belgisini bosing.':info.state==='error'?'Ovoz ochilmadi. '+info.text:'';}
 function ensureControl(){
  if(!D.body)return;const stale=D.getElementById('uzmedVoiceGuide');if(stale&&stale!==host)stale.remove();
  if(!host){host=D.createElement('span');host.id='uzmedVoiceGuide';shadow=host.attachShadow({mode:'open'});shadow.innerHTML='<style>:host{display:inline-flex;width:40px;height:40px;flex:0 0 40px;vertical-align:middle}button{box-sizing:border-box;display:grid;place-items:center;width:40px;height:40px;padding:9px;border:1px solid transparent;border-radius:13px;background:#a0a6bf26;color:#a5adc5;cursor:pointer;touch-action:manipulation}button[data-on="true"]{background:#8e81ff25;color:#8075f4}button:focus-visible{outline:2px solid #8e81ff;outline-offset:2px}svg{width:22px;height:22px;pointer-events:none}.sr-only{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}@media print{:host{display:none!important}}</style><button type="button" id="toggle" aria-pressed="true"></button><span class="sr-only" id="status" role="status" aria-live="polite"></span>';toggle=shadow.getElementById('toggle');status=shadow.getElementById('status');toggle.onclick=()=>{if(player.enabled()&&(lastState==='playing'||lastState==='loading')){player.setEnabled(false);return;}if(!player.enabled())player.setEnabled(true);welcomePlaying=false;const key=detect(D,W)||current||'home';speakSection(key,{force:true});};}
  if(!D.getElementById('uzmedVoiceGuideLayout')){const style=D.createElement('style');style.id='uzmedVoiceGuideLayout';style.textContent='#uzmedWorkspaceHeader:has(> #uzmedVoiceActions){grid-template-columns:44px minmax(0,1fr) auto!important}#uzmedVoiceActions{display:flex;align-items:center;justify-content:flex-end;gap:8px;min-width:0}#uzmedVoiceActions>#uzmedWorkspaceAction{flex-shrink:0}#uzmedVoiceTopbar{box-sizing:border-box;display:flex;justify-content:flex-end;align-items:center;min-height:44px;padding:2px 12px;flex:0 0 auto}@media print{#uzmedVoiceTopbar{display:none!important}}';(D.head||D.documentElement).appendChild(style);}
  const action=D.getElementById('uzmedWorkspaceAction'),header=action?.closest('#uzmedWorkspaceHeader');
  if(header){let group=D.getElementById('uzmedVoiceActions');if(!group||!header.contains(group)){group=D.createElement('div');group.id='uzmedVoiceActions';action.before(group);group.appendChild(action);}if(host.parentElement!==group||host.nextElementSibling!==action)group.insertBefore(host,action);D.getElementById('uzmedVoiceTopbar')?.remove();}
  else{let bar=D.getElementById('uzmedVoiceTopbar');if(!bar){bar=D.createElement('div');bar.id='uzmedVoiceTopbar';D.body.prepend(bar);}if(host.parentElement!==bar)bar.appendChild(host);}
  host.style.display=authUserId()?'':'none';
  for(const button of D.querySelectorAll('[data-unh-action="voice"]')){
   if(button.getAttribute('aria-pressed')!==String(player.enabled()))button.setAttribute('aria-pressed',String(player.enabled()));
   button.title=player.enabled()?'Ovozli yordamchi yoqilgan':'Ovozli yordamchi o‘chirilgan';
  }
  if(!toggle.hasAttribute('aria-label'))update({enabled:player.enabled(),key:player.last(),text:player.last()?CLIPS[player.last()].text:'',state:lastState});
 }
 function speakSection(key,options){if(!authUserId())return;if(welcomePlaying){if(key!=='home'&&key!=='welcome')queuedSection=key;return;}if(key==='chat'){queuedSection=null;if(welcomePending){welcomePending=false;try{W.sessionStorage.setItem(welcomeKey,'1');}catch{}}return player.play('chat',{force:true});}if(welcomePending&&CLIPS.welcome){if(key!=='home'&&key!=='welcome')queuedSection=key;welcomePlaying=true;player.play('welcome',{force:true}).then(ok=>{if(ok){welcomePending=false;try{W.sessionStorage.setItem(welcomeKey,'1');}catch{}}else welcomePlaying=false;});}else if(key==='home')player.play('home',options);else player.play(key,options);}
 function stopGuide(){welcomePlaying=false;queuedSection=null;W.clearTimeout(sectionTimer);sectionTimer=null;sectionCandidate=null;player.stop();}
 function recordingState(active){if(active){welcomePlaying=false;queuedSection=null;}micHold=active;player.setBusy(active||recording.size>0);}
 function announce(key){if(!key||!authUserId()||key===current)return;current=key;seenWarnings.clear();speakSection(key);}
 function detect(doc,win){
  // An open overlay owns narration, rather than its covered background screen.
  const overlays=[['#uzmedProSheet','pro'],['#uzcoreRoot.open','admin'],['#uzmedSourcesView:not([hidden])','sources'],['#uzmedSourceDialog20261023[open]','sources'],['#uzmedV5Modal[aria-hidden="false"]','models'],['#uzPriceDialog[open]','prices'],['#uzdp-panel.on','interactions'],['#uzdx2Wrap.on','differential'],['.ucs-ov.open','scores'],['.ugr-ov.open','growth'],['#allergyTemplateDialog[open],#templateDialog[open]','template'],['#documentDialog[open]','preview']];
  for(const [selector,key]of overlays)if([...doc.querySelectorAll(selector)].some(visible))return key;
  if(doc===D){
   const frame=doc.querySelector('#uzBemorlarHub.ubh-visit-mode.active iframe.ubh-frame');
   if(frame&&visible(frame)&&sectionFromLocation(frame.getAttribute('src')||'')==='qabul'){
    try{return detect(frame.contentDocument,frame.contentWindow)||'qabul';}catch{return 'qabul';}
   }
  }
  const route=sectionFromLocation(win.location.href);
  if(route==='qabul'){
   const editor=doc.getElementById('qabulFocus');
   if(editor&&!editor.classList.contains('uv5-home-mode')){
    const step=win.QabulFocus?.current?.(),key='qabul_'+step;if(CLIPS[key])return key;
   }
   return 'qabul';
  }
  if(route==='legal'){
   const category=new URL(win.location.href).searchParams.get('tur');
   return ({shifokor:'legal_doctor',bemor:'legal_patient',manbalar:'legal_sources',hujjat:'legal_sources'})[category]||'legal';
  }
  const entry=doc.getElementById('uzQabulEntry');
  if(entry?.classList.contains('active')&&visible(entry)){
   if(visible(doc.getElementById('qpIntakeForm')))return 'new_patient';
   if(entry.querySelector('[data-choice="mine"][aria-pressed="true"],[data-action="mine"][aria-pressed="true"]'))return 'patients';
   if(entry.querySelector('[data-choice="search"][aria-pressed="true"],[data-action="search"][aria-pressed="true"]'))return 'patient_search';
   return 'qabul';
  }
  for(const id of ['tahlilPanel','doseCalcPanel','uia-sp-panel','uzmed-specialist-panel','uzmed-hisoblash-panel']){
   const node=doc.getElementById(id);if(node&&visible(node))return SCREENS[id];
  }
  if(doc.getElementById('sozlamalar-screen')?.classList.contains('active')&&win.UZMEDNavigation?.current?.().section==='profile')return 'profile';
  const nodes=[...doc.querySelectorAll('.screen.active')].filter(visible);
  for(const n of nodes.reverse())if(SCREENS[n.id])return SCREENS[n.id];
  if(route)return route;
  const selected=doc.querySelector('[data-uzmed-section][aria-current="page"],[data-ux-rail][aria-current="page"]');
  if(selected)return SECTIONS[selected.getAttribute('data-uzmed-section')||selected.getAttribute('data-ux-rail')]||null;
  return null;
 }
 function queueSection(doc,win,key){if(sectionCandidate===key)return;W.clearTimeout(sectionTimer);sectionCandidate=key;sectionTimer=W.setTimeout(()=>{sectionTimer=null;sectionCandidate=null;const stable=detect(doc,win);if(stable===key)announce(key);else if(stable)queueSection(doc,win,stable);},180); }
 function schedule(doc,win){if(win.frameElement&&!visible(win.frameElement)||scheduled.has(doc))return;scheduled.add(doc);W.requestAnimationFrame(()=>{scheduled.delete(doc);ensureControl();if(!authUserId())return;const key=detect(doc,win);if(doc===D&&welcomePending&&!welcomeAutoAttempted){welcomeAutoAttempted=true;if(key!=='chat')speakSection('home');}if(key&&key!==current&&Date.now()>=navigationUntil)queueSection(doc,win,key);});}
 function notice(node){if(!node?.querySelectorAll)return;const frameEl=node.ownerDocument?.defaultView?.frameElement;if(frameEl&&!visible(frameEl))return;const selector='.error,[role="alert"],.uz-auth-error,.qstart-status.error';const list=[...(node.matches?.(selector)?[node]:[]),...node.querySelectorAll(selector)];for(const n of list){if(!visible(n))continue;const key=warningKey(n.textContent,{paid:access});if(key&&!seenWarnings.has(key)){seenWarnings.add(key);if(lastState!=='playing'&&lastState!=='loading'&&!welcomePlaying)player.play(key);}}}
 function attachRoot(root,doc,win){if(roots.has(root))return;roots.add(root);observedRoots.add(root);
  const observer=new win.MutationObserver(changes=>{let changed=false;for(const m of changes){if(host&&(m.target===host||host.contains(m.target)||m.target.getRootNode()===shadow)||m.target.id==='uzmedVoiceGuideLayout')continue;changed=true;if(m.type==='childList'){for(const n of m.addedNodes)if(n.nodeType===1)scan(n,doc,win);notice(m.target);}else if(m.type==='characterData')notice(m.target.parentElement);else if(m.target.matches?.('.error,[role="alert"],.uz-auth-error,.qstart-status.error'))notice(m.target);}if(changed)schedule(doc,win);});
  observer.observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','style','hidden','aria-current','aria-pressed']});notice(root);
 }
 function scan(node,doc,win){if(node===host)return;if(node.shadowRoot)attachRoot(node.shadowRoot,doc,win);for(const n of node.querySelectorAll?.('*')||[]){if(n===host)continue;if(n.shadowRoot)attachRoot(n.shadowRoot,doc,win);if(n.tagName==='IFRAME')attachFrame(n);}if(node.tagName==='IFRAME')attachFrame(node);}
 function attachFrame(frame){if(frames.has(frame))return;frames.add(frame);const ready=()=>{try{if(frame.contentDocument&&frame.contentWindow.document===frame.contentDocument)attachDocument(frame.contentDocument,frame.contentWindow);}catch{}};frame.addEventListener('load',ready);ready();}
 // A browser-blocked welcome may retry once after a trusted user gesture.
 // Never replay an old clip when a user taps, types, searches or saves.
 function startFromGesture(event){
  if(!authUserId()||!event.isTrusted||!welcomePending||welcomeGestureRetried||lastState!=='blocked'||!player.enabled()||micHold||recording.size||welcomePlaying)return false;
  const path=event.composedPath?.()||[event.target];
  if(path.includes(host)||path.includes(toggle)||path.some(n=>n?.matches?.('input,textarea,select,[contenteditable="true"],[contenteditable=""],[role="textbox"]')))return false;
  if(path.some(n=>n?.matches?.('#uzmedProPill,#uzmedNavPro,#uzmedProCard,.uzpro-pill,.uzpro-nav,.uzpro-card,a[href*="uzmed-pro-billing"]')))return false;
  const button=path.find(n=>n?.matches?.('button,a,[role="button"],input[type="submit"]'));
  if(button){const key=controlKey({id:button.id,label:button.getAttribute('aria-label')||button.textContent||''});if(key==='@mic'||key==='@stop-mic')return false;}
  welcomeGestureRetried=true;
  speakSection(current||detect(D,W)||'home',{force:true});
  return true;
 }
 function attachDocument(doc,win=doc.defaultView){if(docs.has(doc))return;docs.add(doc);
  // Ordinary keyboard input is never a narration trigger.
  doc.addEventListener('click',event=>{
   const resumed=startFromGesture(event);
   const path=event.composedPath?.()||[event.target];
   if(path.includes(host)||path.includes(toggle)||resumed)return;
   const button=path.find(n=>n?.matches?.('button,a,[role="button"],input[type="submit"]'));
   if(!button||button.disabled||button.getAttribute('aria-disabled')==='true')return;
   const key=controlKey({id:button.id,action:button.getAttribute('data-a')||button.getAttribute('data-action'),section:button.getAttribute('data-uzmed-section')||button.getAttribute('data-ux-rail')||button.getAttribute('data-workspace-tool'),label:button.getAttribute('aria-label')||button.textContent||'',onclick:button.getAttribute('onclick'),href:button.getAttribute('href')});
   if(key==='@mic'){micHold=true;welcomePlaying=false;player.stop();return;}
   if(key==='@stop-mic'){micHold=false;player.stop();return;}
   // Only actual active-screen changes (via MutationObserver) announce a section.
   // Save/search/back actions do not play audio.
   if(event.isTrusted&&authUserId()&&!micHold)schedule(doc,win);
  },true);
  doc.addEventListener('play',()=>player.stop(),true);win.addEventListener('qabul:voice-state',e=>{if(e.detail?.active)recording.add(win);else recording.delete(win);recordingState(recording.size>0);});
  win.addEventListener('pagehide',()=>{recording.delete(win);recordingState(recording.size>0);stopGuide();});win.addEventListener('uzmed:auth-change',()=>{
   const uid=authUserId();
   // Profile/session refreshes for the same user must not cut a spoken sentence.
   if(uid&&uid===lastAuthenticatedUser){ensureControl();return;}
   if(lastAuthenticatedUser&&uid!==lastAuthenticatedUser){
    welcomePending=true;welcomeAutoAttempted=false;welcomeGestureRetried=false;try{W.sessionStorage.removeItem(welcomeKey);}catch{}
   }
   lastAuthenticatedUser=uid;access=null;seenWarnings.clear();welcomePlaying=false;queuedSection=null;current=null;navigationUntil=0;player.stop();schedule(doc,win);
  });win.addEventListener('popstate',()=>{navigationUntil=0;schedule(doc,win);});win.addEventListener('hashchange',()=>schedule(doc,win));
  const ready=()=>{attachRoot(doc,doc,win);scan(doc.documentElement,doc,win);schedule(doc,win);if(doc===D)restoreVoiceAccess();};if(doc.body)ready();else doc.addEventListener('DOMContentLoaded',ready,{once:true});
 }
 const api={play:key=>{welcomePlaying=false;return player.play(key);},stop:stopGuide,setEnabled:player.setEnabled,enabled:player.enabled,replay:player.replay,attachDocument,setAccess:paid=>{access=paid===true;},setRecording:value=>recordingState(value===true)};
 W.addEventListener('storage',e=>{if(e.key==='uzmed.voice-guide.enabled.v1')player.setEnabled(e.newValue!=='0',false);if(e.key==='uzmed_supabase_session_v2'||e.key==='uzmed_explicit_signout_v1'||e.key===null){stopGuide();restoreVoiceAccess();}});attachDocument(D,W);return api;
}
return {CLIPS,SECTIONS,SCREENS,controlKey,warningKey,sectionFromLocation,createPlayer,install};
});
