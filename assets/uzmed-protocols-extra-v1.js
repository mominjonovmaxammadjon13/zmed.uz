/* ============================================================================
   UZMED · Qo'shimcha protokollar v1  (uzmed-protocols-extra-v1)
   ----------------------------------------------------------------------------
   Yo'nalishlarda yetishmayotgan, amaliyotda eng ko'p uchraydigan 28 tashxis.
   Har bir yozuv rasmiy/ishonchli manbadan (NICE, WHO, CDC, UKHSA, RCOG, EAU,
   AAOS, ASCRS, NOGG, Global Consensus) olingan; manba havolasi yozuv ichida.
   Doza faqat manbada aniq ko'rsatilgan joyda yozildi; qolganida "yo'riqnoma
   bo'yicha" deyiladi. Barchasi _verified:false — shifokor tasdiqlaguncha.
   Faqat ma'lumot. Protokollar PRO moduli (uzmed-protocols-pro-v1) qo'shadi:
   PRO va Admin akkauntlarga ochiq.
   ========================================================================== */
(function (W) {
  'use strict';
  if (W.UZMED_PROTO_EXTRA) return;

  var NICE_HTN = 'NICE NG136 — Hypertension in adults (2019, yangilangan 2023): https://www.nice.org.uk/guidance/NG136/chapter/Recommendations';
  var NICE_PE = 'NICE NG133 — Hypertension in pregnancy (pre-eklampsiya bo‘limi): https://www.nice.org.uk/guidance/ng133/chapter/Recommendations';

  var X = [
    /* ───────────── KARDIOLOGIYA ───────────── */
    {
      id: 'gipertenziya', name: 'Arterial gipertenziya (birlamchi)', icd: 'I10', category: 'Kardiologiya',
      description: 'Qon bosimining doimiy ko‘tarilishi; ambulator yoki uy o‘lchovi bilan tasdiqlanadi.',
      definition: ['Klinikada ≥140/90 mm sim. ust. va kunduzgi ABPM yoki uy o‘lchovi (HBPM) o‘rtachasi ≥135/85 bo‘lsa — gipertenziya.'],
      symptoms: ['Ko‘pincha belgisiz kechadi; tasodifan o‘lchovda aniqlanadi.', 'Og‘ir ko‘tarilishda: bosh og‘rig‘i, ko‘rish buzilishi, ko‘krak og‘rig‘i, chalkashlik — nishon a’zo shikasti belgisi.'],
      criteria: [
        'Klinik QB ≥140/90 bo‘lsa qayta o‘lchang; ikki o‘lchovdan pastrog‘ini yozing.',
        'Klinik QB 140/90–180/120 oralig‘ida — ABPM (bo‘lmasa HBPM) bilan tasdiqlang.',
        '1-bosqich: klinik 140/90–159/99, ABPM/HBPM 135/85–149/94.',
        '2-bosqich: klinik 160/100–179/119, ABPM/HBPM ≥150/95.',
        'Og‘ir gipertenziya: klinik ≥180/120.',
        'Qo‘llar orasidagi farq >15 mm bo‘lsa qayta o‘lchang, saqlansa — yuqorisini oling.',
        'ABPM: uyg‘oq soatlarda soatiga ≥2 o‘lchov, kamida 14 ta. HBPM: kuniga 2 mahal × 2 o‘lchov, kamida 4 (ideal 7) kun, 1-kun hisobga olinmaydi.'
      ],
      laboratory: ['Siydikda albumin/kreatinin nisbati va gematuriya uchun test-poloska', 'HbA1c, elektrolitlar, kreatinin, eGFR, umumiy va HDL xolesterin', 'Ko‘z tubi (gipertonik retinopatiya)', '12 tarmoqli EKG'],
      differential: ['Oq xalat gipertenziyasi — klinik va ambulator o‘lchov farqi >20/10 mm', 'Feoxromotsitoma — labil QB, bosh og‘rig‘i, yurak urishi, rangparlik, terlash', '40 yoshdan kichikda — ikkilamchi sabablarni mutaxassis tekshiradi'],
      emergency: ['QB ≥180/120 + to‘r parda qon quyilishi yoki papilla shishi — shu kuni mutaxassisga.', 'QB ≥180/120 + yangi chalkashlik, ko‘krak og‘rig‘i, yurak yetishmovchiligi yoki o‘tkir buyrak shikasti — shu kuni yo‘llang.'],
      treatment: [
        'Barchaga turmush tarzi bo‘yicha maslahat (davriy takrorlanadi).',
        'Doimiy 2-bosqich — har qanday yoshda dori boshlang (zaif bemorda klinik baho).',
        '1-bosqich, <80 yosh — nishon a’zo shikasti, buyrak kasalligi, diabet yoki 10 yillik YuQT xavfi ≥10% bo‘lsa davoni muhokama qiling.',
        '1-qadam: 2-tip diabetda yoki <55 yosh (Afrika/Karib kelib chiqishi bo‘lmagan) — AAF ingibitori yoki ARB; ≥55 yosh yoki Afrika/Karib kelib chiqishi (diabetsiz) — kalsiy kanal blokatori (KKB).',
        'AAF ingibitori ko‘tarilmasa (yo‘tal) — ARB; KKB ko‘tarilmasa (shish) — tiazidsimon diuretik (indapamid afzal).',
        'AAF ingibitori + ARB birga BERILMAYDI.',
        '2-qadam: AAF/ARB + KKB yoki tiazidsimon diuretik.',
        '3-qadam: AAF/ARB + KKB + tiazidsimon diuretik. Kuchaytirishdan oldin dozani va dori ichishni tekshiring.',
        '4-qadam (rezistent): K ≤4,5 mmol/l — past dozada spironolakton (1 oy ichida Na, K, buyrak funksiyasi); K >4,5 — alfa- yoki beta-bloker. 4 dori bilan ham nazorat yo‘q — mutaxassis.'
      ],
      monitoring: ['Maqsad: <80 yosh — klinik <140/90 (ABPM/HBPM <135/85); ≥80 yosh — <150/90 (ABPM/HBPM <145/85).', 'Har yili ko‘rik; javobni klinik QB bilan kuzating.', '2-tip diabet, belgilar yoki ≥80 yoshda — ortostatik gipotenziyani tekshiring (turib 1 daqiqadan keyin sistolik ≥20 yoki diastolik ≥10 mm pasayish).', 'Gipertenziya tasdiqlanmasa — kamida 5 yilda bir marta qayta o‘lchang.'],
      sources: [NICE_HTN],
      _confirm: ['Klinik ≥140/90 + ABPM/HBPM ≥135/85'], _first: ['Turmush tarzi + 1-qadam dorisi (yosh va diabetga qarab)'],
      _referral: ['QB ≥180/120 + nishon a’zo belgisi — shu kuni; <40 yosh yoki 4 dori bilan nazoratsiz — mutaxassis']
    },
    {
      id: 'dislipidemiya', name: 'Dislipidemiya (giperxolesterinemiya) — YuQT profilaktikasi', icd: 'E78.5', category: 'Kardiologiya',
      description: 'Qonda lipidlar nomutanosibligi; yurak-qon tomir xavfini kamaytirish uchun statin bilan davolanadi.',
      definition: ['Birlamchi profilaktikada 10 yillik YuQT xavfi QRISK3 bilan baholanadi; ≥10% bo‘lsa statin taklif qilinadi.'],
      criteria: ['QRISK3 10 yillik xavfi ≥10% — statin taklif qilinadi.', 'Davodan oldin to‘liq lipid profili: umumiy xolesterin, HDL, triglitseridlar (non-HDL xolesterin hisoblanadi).'],
      laboratory: ['Lipid profili (non-HDL xolesterin, LDL)', 'Boshlashdan 3 oy keyin qayta lipid profili'],
      treatment: [
        'Turmush tarzi (ovqatlanish, jismoniy faollik, chekishni tashlash) — har bosqichda.',
        'Birlamchi profilaktika: atorvastatin 20 mg kuniga.',
        'Ikkilamchi profilaktika (yurak-qon tomir kasalligi bor): atorvastatin 80 mg kuniga.',
        '3 oydan keyin non-HDL ≥40% kamaymagan bo‘lsa — ezetimib 10 mg qo‘shishni ko‘rib chiqing; 2 va undan ortiq statin ko‘tarilmasa — ezetimib.'
      ],
      first_line: [{ drug: 'Atorvastatin', dose: '20 mg (birlamchi) / 80 mg (ikkilamchi)', route: 'og‘iz orqali', duration: 'kuniga 1 marta, doimiy' }],
      monitoring: ['Birlamchi profilaktika maqsadi: non-HDL >40% kamayishi.', 'Ikkilamchi profilaktika maqsadi: LDL ≤2,0 mmol/l yoki non-HDL ≤2,6 mmol/l.', 'Har yili ko‘rik: dori ichish, ovqatlanish, turmush tarzi.'],
      sources: ['NICE NG238 — CVD risk assessment and reduction, including lipid modification (2023): https://www.nice.org.uk/guidance/NG238/chapter/recommendations', 'NICE QS100 — Statins for primary prevention: https://nice.org.uk/guidance/qs100/chapter/Quality-statement-5-Statins-for-primary-prevention', 'BJGP 2024 (NG238 sharhi): https://bjgp.org/content/74/748/523'],
      _confirm: ['QRISK3 ≥10% yoki tasdiqlangan YuQT'], _first: ['Atorvastatin 20 mg (birlamchi) / 80 mg (ikkilamchi)'],
      _referral: ['Statin ko‘tarilmasligi yoki maqsadga yetilmasa — lipid mutaxassisi']
    },
    {
      id: 'revmatik_isitma', name: 'O‘tkir revmatik isitma', icd: 'I00–I01', category: 'Kardiologiya',
      description: 'A guruh streptokokk infeksiyasidan 1–5 hafta keyin rivojlanadigan autoimmun kasallik; yurak klapanlarini shikastlaydi.',
      definition: ['Revmatik yurak kasalligining oldini olish uchun asosiy yo‘l — uzoq muddatli penitsillin profilaktikasi.'],
      symptoms: ['Artrit yoki artralgiya, isitma', 'Kardit (klapan regurgitatsiyasi, yurak yetishmovchiligi)', 'Xoreya (Sidenxem), teri osti tugunlari, halqasimon eritema'],
      criteria: [
        'Revizyalangan Jones mezonlari (AHA 2015): oldingi A guruh streptokokk infeksiyasi dalili SHART (ASO yoki anti-DNaza B ko‘tarilgan/ortayotgan).',
        'Birlamchi epizod: 2 katta YOKI 1 katta + 2 kichik mezon.',
        'Qaytalanish: 2 katta, 1 katta + 2 kichik yoki 3 kichik mezon.',
        'Katta mezonlar: kardit (klinik yoki ExoKG), artrit, xoreya, teri osti tugunlari, halqasimon eritema.',
        'Kichik mezonlar: isitma (past xavfli aholi ≥38,5 °C; o‘rta/yuqori xavfli ≥38,0 °C), artralgiya, uzaygan PR, yallig‘lanish ko‘rsatkichlari (ECHT, CRB).'
      ],
      laboratory: ['ASO, anti-DNaza B', 'ECHT, CRB, leykotsitlar', 'EKG (PR uzayishi)', 'ExoKG (kardit)'],
      treatment: ['Streptokokkni yo‘qotish: benzatin penitsillin G mushak ichiga bir marta — bu ikkilamchi profilaktikaning birinchi inyeksiyasi hisoblanadi.', 'Yallig‘lanish va asoratlarni davolash mutaxassis nazoratida.'],
      first_line: [
        { drug: 'Benzatin benzilpenitsillin G (ikkilamchi profilaktika)', dose: '≤27 kg: 600 000 TB; >27 kg yoki katta: 1 200 000 TB', route: 'mushak ichiga', duration: 'har 4 haftada (yuqori xavfli aholida har 3 haftada)' },
        { drug: 'Fenoksimetilpenitsillin (muqobil)', dose: '250 mg', route: 'og‘iz orqali', duration: 'har 12 soatda' }
      ],
      prevention: ['Streptokokkli faringitni penitsillin bilan davolash revmatik isitmani kamaytiradi (birlamchi profilaktika).', 'Revmatik yurak kasalligida yuqori xavfli stomatologik/jarrohlik amalidan oldin amoksitsillin profilaktikasi.'],
      monitoring: ['Profilaktikani muntazam davom ettirish; kardiolog kuzatuvi va ExoKG.'],
      sources: ['WHO — Protocol for management of ARF (secondary prevention): https://extranet.who.int/ncdccs/Data/SDN_D1_Manual_2_Secondary_Prevention%20for%20RHD.pdf', 'Revised Jones Criteria (AHA 2015), Johns Hopkins ABX Guide: https://www.hopkinsguides.com/hopkins/view/Johns_Hopkins_ABX_Guide/540006/all/Acute_Rheumatic_Fever', 'Ikkilamchi profilaktika rejimlari: https://pmc.ncbi.nlm.nih.gov/articles/PMC6372451/table/tbl3', 'Australian Prescriber 2022: https://www.nps.org.au/assets/AP/pdf/p104-Ralph-Currie-v2.pdf'],
      _confirm: ['Streptokokk dalili + Jones mezonlari'], _first: ['Benzatin penitsillin G bir marta, so‘ng har 4 haftada'],
      _referral: ['Barcha shubhali holatlar — kardiolog (ExoKG)']
    },

    /* ───────────── AKUSHERLIK VA GINEKOLOGIYA ───────────── */
    {
      id: 'preeklampsiya', name: 'Pre-eklampsiya', icd: 'O14', category: 'Akusherlik va ginekologiya', _emerg: true,
      description: 'Homiladorlikning 20-haftasidan keyin yangi gipertenziya va proteinuriya yoki a’zo disfunksiyasi.',
      definition: ['20 haftadan keyin yangi gipertenziya (>140 sistolik yoki >90 diastolik) + quyidagilardan kamida bittasi: proteinuriya, ona a’zolari disfunksiyasi yoki bachadon-platsenta disfunksiyasi.'],
      criteria: [
        'Proteinuriya: siydik oqsil/kreatinin ≥30 mg/mmol, albumin/kreatinin ≥8 mg/mmol yoki test-poloska ≥1 g/l (2+).',
        'A’zo disfunksiyasi: kreatinin ≥90 mkmol/l; ALT yoki AST >40 TB/l; nevrologik belgilar (eklampsiya, skotomalar, kuchli bosh og‘rig‘i, insult, klonus); trombotsitlar <150 000/mkl, DVS yoki gemoliz.',
        'Bachadon-platsenta disfunksiyasi: homila o‘sishining sekinlashuvi, kindik arteriyasi dopplerida o‘zgarish yoki o‘lik tug‘ilish.',
        'Test-poloska 1+ va undan yuqori bo‘lsa — UPCR yoki ACR bilan miqdorini aniqlang; ertalabki birinchi siydik va muntazam 24 soatlik yig‘ishdan qoching.'
      ],
      laboratory: ['Siydik: UPCR yoki ACR', 'Trombotsitlar, ALT/AST, kreatinin', 'Homila holati: o‘sish, kindik arteriyasi dopleri, KTG'],
      emergency: [
        'Og‘ir gipertenziya (>160/110) — hammasi davolanadi.',
        'Og‘ir belgilar: davoga javob bermaydigan og‘ir gipertenziya, kuchli bosh og‘rig‘i, ko‘rish buzilishi, ko‘ngil aynishi/qusish, epigastral og‘riq, oliguriya, tahlillarning yomonlashuvi — statsionar.',
        'Magniy sulfat: eklamptik tutqanoq bo‘lgan bo‘lsa (hozir yoki oldin) — vena ichiga; yuklash 4 g 5–15 daqiqada, so‘ng 24 soat davomida 1 g/soat (oxirgi tutqanoqdan keyin 24 soat). Qayta tutqanoq: 2–4 g v/i.',
        'Diazepam, fenitoin yoki boshqa antikonvulsantlarni magniy o‘rniga ISHLATMANG.'
      ],
      treatment: [
        'QB doimiy >140/90 bo‘lsa davolang; maqsad ≤135/85.',
        '1-qator: labetalol; 2-qator: nifedipin; 3-qator: metildopa.',
        'Magniy sulfat QB ni pasaytirish uchun emas — faqat tutqanoq profilaktikasi uchun.',
        'Tug‘ish muddati: <34 hafta — ko‘rsatma bo‘lmasa kuzatuv (kortikosteroid va magniy); 34–36+6 — kuzatuv, kortikosteroidni ko‘rib chiqing; ≥37 hafta — 24–48 soat ichida tug‘ruqni boshlang. Qarorni katta akusher qabul qiladi.'
      ],
      first_line: [{ drug: 'Labetalol', dose: 'yo‘riqnoma bo‘yicha', route: 'og‘iz orqali yoki v/i', duration: 'QB maqsadga yetguncha' }, { drug: 'Magniy sulfat (tutqanoq profilaktikasi)', dose: '4 g v/i 5–15 daqiqada, so‘ng 1 g/soat', route: 'vena ichiga', duration: '24 soat' }],
      prevention: ['Aspirin 75–150 mg kuniga 12-haftadan tug‘ruqqacha — yuqori xavf: oldingi gipertonik homiladorlik, surunkali buyrak kasalligi, SLE/antifosfolipid sindrom, 1/2-tip diabet, surunkali gipertenziya.', 'O‘rta xavf omillaridan bittadan ko‘p bo‘lsa ham aspirin: birinchi homiladorlik, yosh ≥40, homiladorliklar orasi >10 yil, birinchi tashrifda TVI ≥35, oilaviy anamnez, ko‘p homilalik.'],
      monitoring: ['Tug‘ruqdan keyin: statsionarda QB kuniga ≥4 marta; dorisiz bo‘lsa 3–5-kunlarda kamida bir marta; QB ≥150/100 bo‘lsa davolang.', 'Trombotsit, transaminazalar, kreatinin — tug‘ruqdan 48–72 soat keyin; normal bo‘lsa takrorlanmaydi.', '6–8 haftada hammaga tibbiy ko‘rik va siydik test-poloskasi; proteinuriya 1+ va undan ko‘p bo‘lsa 3 oyda buyrak funksiyasi.'],
      complications: ['Eklampsiya, HELLP, platsenta ko‘chishi, o‘pka shishi, homila o‘sishining sekinlashuvi'],
      sources: [NICE_PE],
      _confirm: ['20 haftadan keyin yangi QB >140/90 + proteinuriya yoki a’zo disfunksiyasi'], _first: ['Labetalol; og‘ir belgilarda — statsionar va magniy sulfat'],
      _referral: ['Barcha pre-eklampsiya — akusherlik statsionari']
    },
    {
      id: 'gestatsion_diabet', name: 'Gestatsion qandli diabet', icd: 'O24.4', category: 'Akusherlik va ginekologiya',
      description: 'Homiladorlik davrida birinchi marta paydo bo‘lgan yoki aniqlangan qandli diabet.',
      definition: ['NICE bo‘yicha: 75 g glyukoza bilan OGTTda och qorindagi plazma glyukozasi ≥5,6 mmol/l yoki 2 soatlik ≥7,8 mmol/l.'],
      criteria: ['Skrining xavf omillari (NICE): TVI >30, oldingi makrosomiya (≥4500 g), oldingi gestatsion diabet, birinchi darajali qarindoshda diabet, diabet ko‘p uchraydigan millat (Janubiy Osiyo, Qora Karib, Yaqin Sharq).', 'Diagnostika: 75 g OGTT; och qorin ≥5,6 yoki 2 soatlik ≥7,8 mmol/l (NICE). Boshqa mezonlar (IADPSG/ADA): och qorin ≥5,1, 1 soat ≥10,0, 2 soat ≥8,5 — bitta qiymat yetarli.'],
      laboratory: ['75 g OGTT', 'Kapillyar glyukoza nazorati (och qorin va ovqatdan keyin)'],
      treatment: ['Individual ovqatlanish bo‘yicha maslahat va jismoniy faollik.', 'Maqsadga yetilmasa — metformin (insulinga qo‘shimcha yoki muqobil, foydasi xavfidan ustun bo‘lsa) yoki insulin; tez ta’sirli insulin analoglari (aspart, lispro) homila uchun salbiy ta’sir ko‘rsatmagan.'],
      monitoring: ['Glyukozani muntazam o‘zi o‘lchash; maqsadlar shifokor bilan kelishiladi.', 'Tug‘ruqdan keyin glyukoza tekshiruvi (2-tip diabet xavfi).'],
      complications: ['Katta homila (makrosomiya) — tug‘ruq jarohati, induksiya, operativ tug‘ruq xavfi'],
      sources: ['NICE NG3 — Diabetes in pregnancy: https://www.nice.org.uk/guidance/NG3/chapter/recommendations', 'SIGN 171 (Shotlandiya) — gestatsion diabet mezonlari jadvali: https://rightdecisions.scot.nhs.uk/management-of-diabetes-in-pregnancy-sign/gestational-diabetes', 'NICE diagnostika chegaralari jadvali: https://pmc.ncbi.nlm.nih.gov/articles/PMC7239519/table/T1'],
      _confirm: ['OGTT: och qorin ≥5,6 yoki 2 soat ≥7,8 mmol/l'], _first: ['Parhez va faollik; kerak bo‘lsa metformin/insulin'],
      _referral: ['Endokrinolog va akusher birgalikda kuzatadi']
    },
    {
      id: 'homiladorlik_qusishi', name: 'Homiladorlikda ko‘ngil aynishi va qusish / Hiperemezis', icd: 'O21', category: 'Akusherlik va ginekologiya',
      description: 'Homiladorlarning ko‘pchiligida uchraydi; eng og‘ir shakli — hiperemezis gravidarum.',
      definition: ['Hiperemezis gravidarum: to‘xtovsiz qusish natijasida homiladorlikdan oldingi vazndan ≥5% yo‘qotish, degidratatsiya va elektrolit buzilishi.'],
      criteria: ['Og‘irlikni PUQE (va HELP) shkalasi bilan baholang.', 'Siydikda keton degidratatsiya ko‘rsatkichi EMAS va og‘irlikni baholashda ishlatilmaydi.', 'Boshqa sabablarni istisno qiling.'],
      laboratory: ['Elektrolitlar, buyrak funksiyasi', 'Vazn dinamikasi'],
      treatment: [
        '1-qator antiemetiklar: H1-antigistaminlar (siklizin, prometazin), fenotiazinlar (proxlorperazin), doksilamin/piridoksin.',
        'Siklizin 50 mg og‘iz, m/i yoki v/i har 8 soatda; proxlorperazin 5–10 mg har 6–8 soatda og‘iz orqali (yoki 12,5 mg m/i).',
        '2-qator: ondansetron (1-qator samarasiz bo‘lsa qo‘llashdan qochmaslik kerak) yoki metoklopramid.',
        'Ahvolni og‘irlashtiradigan muhim bo‘lmagan dorilarni (masalan temir) vaqtincha to‘xtating.'
      ],
      first_line: [{ drug: 'Siklizin', dose: '50 mg', route: 'og‘iz, m/i yoki v/i', duration: 'har 8 soatda' }, { drug: 'Proxlorperazin', dose: '5–10 mg (m/i 12,5 mg)', route: 'og‘iz orqali / m/i', duration: 'har 6–8 soatda' }],
      emergency: ['Degidratatsiya, elektrolit buzilishi, vazn ≥5% yo‘qotish, og‘iz orqali dori ichib bo‘lmasa — statsionar/kunduzgi davolash.'],
      sources: ['RCOG Green-top Guideline No. 69 (2024): https://pubmed.ncbi.nlm.nih.gov/38311315/', 'NHS SPS — Nausea and vomiting in pregnancy: https://sps.nhs.uk/?p=71620', 'NHS Tayside (GTG69 asosida dozalar): https://www.nhstayside.scot.nhs.uk/WorkingWithUs/ReferralHelpSystem/PROD_364804'],
      _confirm: ['PUQE bo‘yicha og‘irlik; hiperemezisda vazn ≥5% yo‘qotish + degidratatsiya'], _first: ['1-qator antiemetik (siklizin yoki proxlorperazin)'],
      _referral: ['Og‘ir shakl — akusherlik statsionari']
    },
    {
      id: 'laktatsion_mastit', name: 'Laktatsion mastit', icd: 'O91.2', category: 'Akusherlik va ginekologiya',
      description: 'Emizish davrida sut bezining yallig‘lanishi; dimlanishdan bakterial mastit va abssessgacha bo‘lgan spektr.',
      definition: ['Mastit — sut bezining yallig‘lanishi; kanal yallig‘lanishi va stroma shishidan kelib chiqadigan holatlar spektri.'],
      treatment: [
        'Ko‘p belgilari konservativ davolash va qo‘llab-quvvatlash bilan o‘tadi.',
        'Bolani talab bo‘yicha emizishni davom ettiring; sog‘ish apparatidan ortiqcha foydalanmang.',
        'Bakterial mastitda antibiotik (mahalliy yo‘riqnoma bo‘yicha).',
        'Davom etayotgan emizish sog‘lom, muddatida tug‘ilgan bola uchun xavf tug‘dirmaydi; emiza olmasa sutni qo‘lda yoki apparat bilan chiqaring.'
      ],
      _referral: ['2 kun ichida antibiotikka javob bo‘lmasa, qaytalansa, kasalxonada orttirilgan bo‘lsa, odatiy antibiotiklarga allergiya yoki og‘ir holatda — sut ekmasi va mutaxassis.'],
      emergency: ['Abssess shubhasi, sepsis belgilari — jarroh/statsionar.'],
      sources: ['ABM Clinical Protocol #36: The Mastitis Spectrum (2022): https://abm.memberclicks.net/assets/ABM%20Protocol%20%2336.pdf', 'ABM Protocol #4: Mastitis (2014): https://pmc.ncbi.nlm.nih.gov/articles/PMC4048576'],
      _confirm: ['Klinik: emizuvchida ko‘krak og‘rig‘i, qizarish, isitma'], _first: ['Emizishni davom ettirish + konservativ choralar'],
    },

    /* ───────────── INFEKSION KASALLIKLAR ───────────── */
    {
      id: 'suvchechak', name: 'Suvchechak (varitsella)', icd: 'B01', category: 'Infeksion kasalliklar',
      description: 'Varitsella-zoster virusi keltiradigan yuqumli kasallik; pufakchali toshma.',
      symptoms: ['Inkubatsiya o‘rtacha 14–16 kun (10–21).', 'Toshmadan 1–2 kun oldin isitma va holsizlik (ayniqsa kattalarda); bolalarda toshma ko‘pincha birinchi belgi.', 'Toshma bosqichlari: dog‘ → papula → pufakcha → qaloq.'],
      criteria: ['Klinik; tasdiqlash uchun eng foydali test — PZR (VZV DNK).'],
      laboratory: ['Pufakcha suyuqligidan PZR'],
      complications: ['Bolalarda — teri va yumshoq to‘qimaning bakterial infeksiyasi; kattalarda — pnevmoniya.'],
      treatment: ['Simptomatik davolash.', 'Yuqori xavf guruhlarida antivirus davo shifokor qarori va yo‘riqnoma bo‘yicha.'],
      precautions: ['Yuqori xavf guruhlari: immuniteti yo‘q immunosupressiv bemorlar; immuniteti yo‘q homiladorlar; onasi tug‘ruqdan 5 kun oldin – 2 kun keyin suvchechak bilan og‘rigan yangi tug‘ilganlar; suvchechak/zosterga duch kelgan chala tug‘ilganlar.'],
      monitoring: ['Yuqumli davr: toshmadan 1–2 kun oldin barcha elementlar qaloqlangunicha. Emlanganlarda — 24 soat yangi element chiqmaguncha.', 'Statsionarda: standart, havo-tomchi (manfiy bosimli xona) va kontakt ehtiyoti — elementlar quriguncha.'],
      prevention: ['Immuniteti yo‘q bolalar, o‘smirlar va kattalarga 2 doza varitsella vaksinasi.'],
      sources: ['CDC — Clinical Overview of Chickenpox: https://www.cdc.gov/chickenpox/hcp/clinical-overview/index.html'],
      _confirm: ['Klinik toshma; kerak bo‘lsa PZR'], _first: ['Simptomatik; xavf guruhida — shifokor qarori'],
      _referral: ['Pnevmoniya, ensefalit, yuqori xavf guruhi — statsionar']
    },
    {
      id: 'skarlatina', name: 'Skarlatina', icd: 'A38', category: 'Infeksion kasalliklar',
      description: 'A guruh streptokokk keltiradigan infeksiya; tomoq og‘rig‘i, isitma va mayda qizil toshma.',
      symptoms: ['Tomoq og‘rig‘i, bosh og‘rig‘i, isitma, ko‘ngil aynishi va qusish.', '12–48 soatdan keyin mayda, qo‘lga g‘adir-budur seziladigan qizil toshma.'],
      treatment: ['Davo — 10 kunlik antibiotik, afzali fenoksimetilpenitsillin. Isitma odatda 24 soatda tushadi, ammo kursni oxirigacha ichish kerak.', 'Penitsillinga allergiyada — klaritromitsin (bolalarda) yoki azitromitsin 5 kun (6 oylikdan katta, homilador emas).'],
      first_line: [
        { drug: 'Fenoksimetilpenitsillin', dose: '1–5 yosh: 125 mg; 6–11 yosh: 250 mg; 12–18 yosh: 250–500 mg; kattalar: 500 mg', route: 'og‘iz orqali', duration: 'har 6 soatda, 10 kun' },
        { drug: 'Klaritromitsin (allergiyada)', dose: '1–12 yosh: 7,5 mg/kg/doza (maks. 250 mg)', route: 'og‘iz orqali', duration: 'kuniga 2 marta' }
      ],
      monitoring: ['Bolalar va kattalar antibiotik boshlangandan kamida 24 soat o‘tguncha bog‘cha, maktab yoki ishga bormaydi.', 'Davolanmasa 2–3 hafta yuqumli bo‘lishi mumkin.'],
      prevention: ['Idish, sochiq va choyshabni bo‘lishmaslik; qo‘lni tez-tez yuvish.', 'Bir guruhda 10 kun ichida 2 va undan ortiq holat — sanitariya xizmatiga xabar.'],
      sources: ['UKHSA — Scarlet fever: symptoms, diagnosis and treatment: https://www.gov.uk/government/publications/scarlet-fever-symptoms-diagnosis-treatment/scarlet-fever-factsheet', 'Pharmaceutical Journal (PHE dozalar jadvali): https://pharmaceutical-journal.com/?p=11644', 'BMJ Best Practice — Scarlet fever (UKHSA bilan mos): https://bestpractice-bmj-com.bibliotheek.ehb.be/topics/en-us/3000301/treatment-algorithm'],
      _confirm: ['Klinik: tomoq og‘rig‘i + xos toshma'], _first: ['Fenoksimetilpenitsillin 10 kun'],
      _referral: ['Invaziv streptokokk belgilari (sepsis, nafas qisishi) — shoshilinch statsionar']
    },
    {
      id: 'kokyotal', name: 'Ko‘kyo‘tal (pertussis)', icd: 'A37', category: 'Infeksion kasalliklar',
      description: 'Bordetella pertussis keltiradigan xurujli yo‘tal; go‘daklar uchun xavfli.',
      symptoms: [
        'Kataral bosqich: tumov, past isitma, asta kuchayadigan yo‘tal; go‘daklarda apnoe bo‘lishi mumkin.',
        'Xurujli bosqich: tez-tez yo‘tal xurujlari, ko‘pincha "xirillash" (whoop), sianoz, holsizlik, yo‘taldan keyin qusish; sutkada o‘rtacha 15 ta xuruj, ko‘pi tunda; 1–2 hafta kuchayadi, 2–3 hafta saqlanadi.',
        'Tiklanish bosqichi: xurujlar 2–3 haftada yo‘qoladi; keyingi nafas infeksiyalarida oylab qaytalanishi mumkin.',
        'Go‘daklarda apnoe yagona belgi bo‘lishi mumkin; yo‘tal kam yoki yo‘q.'
      ],
      complications: ['<12 oylik go‘daklarning ~uchdan biri statsionarga yotqiziladi (ko‘pi <6 oylik).', 'Go‘daklarda eng ko‘p: apnoe (68%) va pnevmoniya (22%).', 'Og‘ir: ensefalopatiya, tutqanoq, pnevmotoraks, subdural gematoma, qovurg‘a sinishi, o‘limgacha.'],
      treatment: ['Birinchi 1–2 haftada boshlangan davo og‘irlikni kamaytiradi.', 'Klinik shubha kuchli bo‘lsa yoki bemor/uning yaqini og‘ir kasallik xavfida bo‘lsa — natijani kutmasdan davolang.', 'Makrolidlar (azitromitsin, klaritromitsin, eritromitsin) yoki trimetoprim-sulfametoksazol.', '<1 oylikda azitromitsin afzal; makrolid olgan <1 oylik go‘dakni pilorik stenozga kuzating.'],
      first_line: [
        { drug: 'Azitromitsin', dose: '<6 oy: 10 mg/kg/kun; ≥6 oy: 1-kun 10 mg/kg (maks. 500 mg), 2–5-kun 5 mg/kg (maks. 250 mg); kattalar: 1-kun 500 mg, 2–5-kun 250 mg', route: 'og‘iz orqali', duration: '5 kun' }
      ],
      prevention: ['Yaqin kontaktlarga ta’sirdan keyingi profilaktika (bemor yo‘tali boshlanganidan 21 kun ichida) — davolash rejimi bilan; ayniqsa <12 oylik go‘daklar va 3-trimestrdagi homiladorlar atrofida.', 'Statsionarda tomchi ehtiyoti.'],
      sources: ['CDC — Clinical signs of pertussis: https://www.cdc.gov/pertussis/hcp/clinical-signs/index.html', 'CDC — Treatment of pertussis: https://www.cdc.gov/pertussis/hcp/clinical-care/index.html', 'CDC 2005 MMWR RR-14 (dozalar), AAFP sharhi: https://aafp.org/afp/2006/0715/p333.html', 'North Dakota HHS (CDC dozalar jadvali): https://www.hhs.nd.gov/sites/www/files/documents/DHS%20Legacy/Pertussis-Treatment.pdf'],
      _confirm: ['Klinik + PZR (nazofarinks)'], _first: ['Azitromitsin 5 kun'],
      _referral: ['<6 oylik go‘dak, apnoe, sianoz — statsionar']
    },
    {
      id: 'parotit', name: 'Epidemik parotit (tepki)', icd: 'B26', category: 'Infeksion kasalliklar',
      description: 'Paramiksovirus keltiradigan infeksiya; quloq oldi so‘lak bezining shishi.',
      symptoms: ['Inkubatsiya odatda 16–18 kun (12–25).', 'Bir necha kun oldin: past isitma (3–4 kun), mialgiya, ishtahasizlik, holsizlik, bosh og‘rig‘i.', 'Parotit bir yoki ikki tomonlama, o‘rtacha 5 kun; ko‘pi 10 kunda o‘tadi.'],
      laboratory: ['Lunj surtmasi va siydikdan RT-PZR; qon zardobida IgM (asoratlarda). Manfiy natija tepkini istisno qilmaydi.'],
      complications: ['Orxit (balog‘atdan keyingi erkaklarda: emlanmaganlarda ~30%, emlanganlarda ~6%), ooforit, mastit, pankreatit, eshitishning pasayishi, meningit, ensefalit.'],
      treatment: ['Simptomatik davolash.'],
      monitoring: ['Yuqumli davr: parotitdan 2 kun oldin — 5 kun keyingacha.', 'Bemor parotit boshlanganidan 5 kun o‘tguncha uyda (alohida xonada) qoladi; parotitsiz bo‘lsa — birinchi belgidan 5 kun.'],
      prevention: ['2 doza QPQ (MMR) vaksinasi tepkini ~88% oldini oladi.'],
      sources: ['CDC — Clinical Overview of Mumps: https://www.cdc.gov/mumps/hcp/clinical-overview/index.html', 'CDC — Mumps clinical diagnosis: https://www.cdc.gov/mumps/communication-resources/mumps-clinical-diagnosis.html', 'CDC Pink Book, Chapter 15: https://cdc.gov/pinkbook/hcp/table-of-contents/chapter-15-mumps.html'],
      _confirm: ['Klinik parotit; kerak bo‘lsa RT-PZR'], _first: ['Simptomatik + 5 kun izolyatsiya'],
      _referral: ['Meningit/ensefalit, orxit, pankreatit belgilari — statsionar']
    },
    {
      id: 'askaridoz', name: 'Askaridoz', icd: 'B77', category: 'Infeksion kasalliklar',
      description: 'Ascaris lumbricoides — tuproq orqali yuqadigan gelmint; tuxum ifloslangan ovqat, suv va tuproq orqali yutiladi.',
      symptoms: ['Ko‘pincha belgisiz.', 'Migratsiya davrida o‘pka infiltrati va eozinofiliya (Lyoffler sindromi).', 'Katta yuklamada ichak tutilishi; gijja o‘t yo‘llariga o‘tib sariqlik, jigar abssessi yoki peritonit berishi mumkin.'],
      laboratory: ['Najasda tuxumlarni parazitologik tekshirish', 'Migratsiya davrida qonda eozinofiliya'],
      treatment: ['Doza bolalar va kattalarda bir xil (CDC).'],
      first_line: [
        { drug: 'Albendazol', dose: '400 mg (MSF: 6 oylikdan katta, <10 kg bolada 200 mg)', route: 'og‘iz orqali', duration: 'bir marta' },
        { drug: 'Mebendazol', dose: '100 mg kuniga 2 marta yoki 500 mg bir marta', route: 'og‘iz orqali', duration: '3 kun / bir marta' },
        { drug: 'Ivermektin', dose: '150–200 mkg/kg', route: 'og‘iz orqali, och qoringa', duration: 'bir marta' }
      ],
      contraindications: ['Ivermektinning <15 kg bolalarda xavfsizligi aniqlanmagan.', 'Homiladorlikda faqat foyda xavfdan ustun bo‘lsa; JSST ommaviy dasturlarda mebendazolga 2–3-trimestrda ruxsat beradi.'],
      sources: ['CDC — Clinical care of soil-transmitted helminths: https://www.cdc.gov/sth/hcp/clinical-care/index.html', 'CDC — Ascariasis, resources for health professionals: https://www.cdc.gov/parasites/ascariasis/health_professionals/', 'MSF Clinical guidelines — Nematode infections: https://medicalguidelines.msf.org/en/viewport/CG/english/nematode-infections-16689807.html'],
      _confirm: ['Najasda tuxum'], _first: ['Albendazol 400 mg bir marta'],
      _referral: ['Ichak tutilishi, sariqlik, qorin og‘rig‘i kuchli — jarroh']
    },

    /* ───────────── PEDIATRIYA ───────────── */
    {
      id: 'bola_gastroenterit_degidratatsiya', name: 'Bolalarda o‘tkir gastroenterit va degidratatsiya (<5 yosh)', icd: 'A09 / E86', category: 'Pediatriya',
      description: 'Najas birdan suyuqlashishi va/yoki qusish; asosiy xavf — degidratatsiya va shok.',
      definition: ['Najas konsistensiyasining to‘satdan suyuq/suvsimon bo‘lishi va/yoki birdan qusish boshlansa — gastroenteritni o‘ylang (14 kungacha).'],
      criteria: [
        'Degidratatsiya xavfi yuqori: <1 yosh (ayniqsa <6 oy), kam vaznli tug‘ilganlar, 24 soatda >5 marta ich ketishi, >2 marta qusish, qo‘shimcha suyuqlik ichmagan, emizish to‘xtagan, ozg‘inlik belgilari.',
        'Xavf belgilari (qizil bayroq): javob reaksiyasining o‘zgarishi (bezovta, letargik), ko‘zlarning botishi, taxikardiya, taxipnoe, teri turgori pasayishi.',
        'Shok: ong pasayishi, rangpar/marmar teri, sovuq qo‘l-oyoq, kuchsiz periferik puls, kapillyar to‘lishi uzaygan, gipotenziya.'
      ],
      laboratory: ['Antibiotik berilsa — qon ekmasi', 'Shiga-toksin E. coli (STEC) — gemolitik-uremik sindrom bo‘yicha mutaxassis maslahati'],
      treatment: [
        'Degidratatsiyasiz: emizish va boshqa sut ovqatlanishini davom ettiring, suyuqlikni ko‘paytiring; xavf guruhiga qo‘shimcha ORS.',
        'Klinik degidratatsiya (shu jumladan gipernatriyemik): past osmolyar ORS (240–250 mOsm/l) — 4 soat ichida 50 ml/kg defitsit + saqlovchi suyuqlik; ichmasa yoki qusaversa — nazogastral zond orqali.',
        'Meva sharbatlari va gazli ichimliklar ich ketishi to‘xtaguncha berilmaydi.'
      ],
      emergency: ['Shok shubhasi yoki qizil bayroqli bola ORS ga qaramay yomonlashsa — vena ichiga suyuqlik.', 'Shok bilan kelgan bolaga: bolus(lar)dan so‘ng defitsit uchun 100 ml/kg + saqlovchi; shoksiz bo‘lsa — 50 ml/kg + saqlovchi; javobni kuzating.'],
      sources: ['NICE CG84 — Diarrhoea and vomiting caused by gastroenteritis in under 5s: https://www.nice.org.uk/guidance/cg84/chapter/recommendations', 'NICE CG84 — Key priorities: https://www.nice.org.uk/guidance/CG84/chapter/key-priorities-for-implementation', 'NCBI Bookshelf CG84 (ORS 50 ml/kg 4 soatda): https://ncbi.nlm.nih.gov/books/n/nicecg84/ch2'],
      _confirm: ['Klinik: suyuq najas/qusish + degidratatsiya darajasi jadval bo‘yicha'], _first: ['ORS 50 ml/kg 4 soatda + saqlovchi'],
      _referral: ['Shok, qizil bayroq belgilari, ORS samarasiz — statsionar']
    },
    {
      id: 'enterobioz', name: 'Enterobioz (ostritsa)', icd: 'B80', category: 'Pediatriya',
      description: 'Enterobius vermicularis; asosan maktab yoshidagi bolalarda, oilada to‘planib uchraydi.',
      symptoms: ['Ko‘pincha belgisiz; asosiy belgi — anus atrofida qichishish (kechasi).', 'Kamdan-kam: qizlarda vulvovaginit.'],
      criteria: ['Eng ko‘p qo‘llanadigan test — "skotch-test" (ertalab yuvinishdan oldin); kerak bo‘lsa 3 kun ketma-ket. Najas tekshiruvi tavsiya etilmaydi (tuxum kam). Qon testi yo‘q.'],
      treatment: ['Ikki doza: birinchisi va 2 haftadan keyin ikkinchisi (dori tuxumni o‘ldirmaydi).', 'Butun oila a’zolari bir vaqtda davolanadi; jamoada bir vaqtda ommaviy davolash samarali.', 'Qo‘l gigiyenasi — yuqishning oldini olishda eng samarali usul.'],
      first_line: [
        { drug: 'Mebendazol', dose: '100 mg', route: 'og‘iz orqali', duration: 'bir marta, 2 haftadan keyin takror' },
        { drug: 'Albendazol', dose: '400 mg (och qoringa)', route: 'og‘iz orqali', duration: 'bir marta, 2 haftadan keyin takror' },
        { drug: 'Pirantel pamoat', dose: '11 mg/kg (maks. 1 g)', route: 'og‘iz orqali', duration: 'bir marta, 2 haftadan keyin takror' }
      ],
      ageRestrictions: ['<2 yoshda foyda va xavfni tortib ko‘ring.'],
      pregnancy: ['Homiladorlikda xavfsizligi o‘rganilmagan; homiladorlikka ta’sir qilsa ham davolashni 3-trimestrgacha qoldirish mumkin.'],
      sources: ['CDC — Clinical overview of pinworm: https://www.cdc.gov/pinworm/hcp/clinical-overview/index.html', 'CDC Yellow Book 2024 — Enterobiasis: https://wwwnc.cdc.gov/travel/yellowbook/2024/infections-diseases/enterobiasis-pinworm', 'Merck Manual — Pinworm infestation: https://www.merckmanuals.com/professional/infectious-diseases/nematodes-roundworms/pinworm-infestation'],
      _confirm: ['Skotch-test'], _first: ['Mebendazol 100 mg, 2 haftadan keyin takror, butun oilaga'],
    },
    {
      id: 'raxit', name: 'Nutritiv raxit (D vitamini va kalsiy tanqisligi)', icd: 'E55.0', category: 'Pediatriya',
      description: 'O‘sish zonasining mineralizatsiyasi buzilishi; D vitamini tanqisligi va/yoki kalsiy kam iste’moli sababli.',
      definition: ['Tashxis anamnez, ko‘rik va biokimyoviy tekshiruv asosida qo‘yiladi va rentgenda tasdiqlanadi.'],
      criteria: ['12 oylikdan katta bolada kalsiy iste’moli: >500 mg/kun — yetarli; 300–500 — yetarli emas; <300 — tanqislik.', 'D vitamini toksikligi: giperkalsiyemiya + 25(OH)D >250 nmol/l, giperkalsiuriya va PTG pasayishi.'],
      laboratory: ['Kalsiy, fosfat, ishqoriy fosfataza, PTG, 25(OH)D', 'Bilak/tizza rentgenogrammasi'],
      treatment: ['Davolash dozasi kamida 2000 XB/kun, 12 hafta (90 kun); kuniga kamida 500 mg kalsiy iste’moli ta’minlanadi.', '3 oydan keyin javobni qayta baholang.'],
      first_line: [
        { drug: 'D vitamini (xolekalsiferol) — <3 oy', dose: '2000 XB/kun', route: 'og‘iz orqali', duration: '90 kun, so‘ng 400 XB/kun' },
        { drug: 'D vitamini — 3–12 oy', dose: '2000 XB/kun yoki bir marta 50 000 XB', route: 'og‘iz orqali', duration: '90 kun, so‘ng 400 XB/kun' },
        { drug: 'D vitamini — 12 oy – 12 yosh', dose: '3000–6000 XB/kun yoki bir marta 150 000 XB', route: 'og‘iz orqali', duration: '90 kun, so‘ng 600 XB/kun' },
        { drug: 'D vitamini — >12 yosh', dose: '6000 XB/kun yoki bir marta 300 000 XB', route: 'og‘iz orqali', duration: '90 kun, so‘ng 600 XB/kun' }
      ],
      prevention: ['12 oylikdan keyin barcha bolalar va kattalar kamida 600 XB/kun D vitamini oladi (ovqat va/yoki qo‘shimcha).', 'Homiladorlar 600 XB/kun D vitamini oladi (temir va foliy kislotasi bilan birga afzal).'],
      monitoring: ['12 haftada: elektrolitlar, Ca, P, ishqoriy fosfataza, PTG.', 'Javob yomon, biokimyo normallashmasa yoki deformatsiya saqlansa — endokrinolog.'],
      sources: ['Global Consensus Recommendations on Nutritional Rickets (Munns va hamk., 2016): https://pmc.ncbi.nlm.nih.gov/articles/PMC4880117', 'Davolash dozalari jadvali: https://pmc.ncbi.nlm.nih.gov/articles/PMC4880117/table/T3', 'NHS GGC — Vitamin D deficiency in children: https://www.clinicalguidelines.scot.nhs.uk/ggc-paediatric-guidelines/ggc-paediatric-guidelines/endocrinology/nutritional-vitamin-d-deficiency-in-children-adolescents-guidelines-for-the-management-of/'],
      _confirm: ['Klinik + biokimyo + rentgen'], _first: ['D vitamini (yoshga qarab) 12 hafta + kalsiy ≥500 mg/kun'],
      _referral: ['Javob bo‘lmasa yoki tashxis shubhali — bolalar endokrinologi']
    },
    {
      id: 'qol_oyoq_ogiz', name: 'Qo‘l-oyoq-og‘iz kasalligi (enterovirus)', icd: 'B08.4', category: 'Pediatriya',
      description: 'Enteroviruslar (koksaki A16, A6, enterovirus A71) keltiradigan, odatda yengil, juda yuqumli kasallik; ko‘pincha <5 yoshda.',
      symptoms: ['Yuqqandan 3–5 kun keyin isitma va grippsimon belgilar: tomoq og‘rig‘i, ishtahasizlik, holsizlik.', 'Og‘iz ichida (til, lunj) og‘riqli qizil dog‘lar → pufakchalar.', 'Kaft, tovon, dumba va jinsiy a’zolarda toshma.', 'Ko‘pchilikda belgilar 7–10 kun davom etadi va o‘zi o‘tadi.'],
      criteria: ['Klinik tashxis.'],
      treatment: ['Qo‘llab-quvvatlovchi davo (og‘riq va isitmani tushirish, suyuqlik).', 'Yutish og‘riqli bo‘lsa (ovqat/suv ichmaslik, so‘lak oqishi) — degidratatsiyaga e’tibor.'],
      complications: ['Asoratlar kam; enterovirus A71 kamdan-kam hollarda nevrologik kasallik (aseptik meningit, ensefalit, o‘tkir flaksid falaj) va o‘pka shishiga olib keladi.'],
      prevention: ['Qo‘l yuvish va yuzalarni dezinfeksiya — eng yaxshi profilaktika.', 'Birinchi haftada eng yuqumli; virus najasda uzoq saqlanishi mumkin.'],
      sources: ['CDC — About Hand, Foot, and Mouth Disease: https://www.cdc.gov/hand-foot-mouth/', 'CDC — HFMD symptoms and complications: https://www.cdc.gov/hand-foot-mouth/signs-symptoms/index.html', 'Health Canada — non-polio enterovirus (mutaxassislar uchun): https://www.canada.ca/en/public-health/services/diseases/non-polio-enterovirus-infections/health-professionals-non-polio-enterovirus-infections.html', 'AAFP 2019 — HFMD Rapid Evidence Review: https://www.aafp.org/afp/2019/1001/p408.html'],
      _confirm: ['Klinik: og‘iz yaralari + kaft/tovon toshmasi'], _first: ['Qo‘llab-quvvatlovchi davo, suyuqlik'],
      _referral: ['Letargiya, tutqanoq, meningeal belgilar, nafas qisishi, degidratatsiya — statsionar']
    },
    {
      id: 'enurez', name: 'Tungi enurez (siydik tutolmaslik, bolalar)', icd: 'N39.44 / F98.0', category: 'Pediatriya',
      description: 'Uyquda beixtiyor siyib qo‘yish; bolalar odatda 5 yoshgacha quruq bo‘ladi.',
      definition: ['Bolalar rivojlanish bo‘yicha 5 yoshda quruq bo‘lishi kutiladi.'],
      treatment: [
        'Bola va ota-onaga: siyib qo‘yish bolaning aybi emas, jazolash usullari ishlatilmaydi.',
        'Kichik bolalarni (masalan <7 yosh) faqat yoshi sababli davolashdan chetlatmang.',
        'Suyuqlik, ovqat va hojatxonaga borish odatlari bo‘yicha maslahat; kunlik ichimlik hajmi yoshga qarab (4–8 yosh: 1000–1400 ml).',
        'Asosiy davo: enurez signalizatori (alarm) yoki desmopressin — bola va oila uchun mosini tanlang.',
        'Signalizatorga javob belgilari: dog‘ kichrayishi, signalga uyg‘onish, signal kechroq va kamroq chalinishi, quruq tunlar ko‘payishi.'
      ],
      monitoring: ['Takroriy dori kurslarida dorilarni muntazam qayta ko‘rib chiqing.'],
      sources: ['NICE CG111 — Bedwetting in under 19s: https://www.nice.org.uk/guidance/CG111/chapter/recommendations', 'NICE CG111 sharhi (BJGP): https://pmc.ncbi.nlm.nih.gov/articles/PMC3080223', 'NICE QS70 briefing: https://nice.org.uk/guidance/qs70/documents/nocturnal-enuresis-in-children-and-young-people-briefing-paper2'],
      _confirm: ['Anamnez (kunduzgi belgilar, ich qotishi, siydik infeksiyasi istisno)'], _first: ['Signalizator yoki desmopressin + maslahat'],
      _referral: ['Kunduzgi belgilar, ikkilamchi enurez, javob yo‘qligi — bolalar urologi/nefrologi']
    },

    /* ───────────── UROLOGIYA ───────────── */
    {
      id: 'fimoz', name: 'Fimoz (bolalarda)', icd: 'N47', category: 'Urologiya',
      description: 'Kertmak terisini olatning boshidan orqaga sura olmaslik; tug‘ilganda fiziologik.',
      definition: ['Fiziologik fimoz tug‘ilganda bo‘ladi va ko‘pincha 3–4 yoshgacha o‘zi o‘tadi.', 'Patologik (ikkilamchi) fimoz — chandiqli halqa; balanitis xerotica obliterans uning maxsus shakli.'],
      treatment: [
        'Birlamchi fimozda konservativ davo: 0,05–0,1% kortikosteroid surtmasi kuniga 2 marta, 4–8 hafta (muvaffaqiyat >80%).',
        'Surtma torayishi halqasiga, terini sekin orqaga tortgan holda surtiladi; davodan keyin qaytalanmasligi uchun har kuni ehtiyotkorlik bilan surish davom ettiriladi.',
        'Ikkilamchi (chandiqli) fimoz — sunnat uchun mutlaq ko‘rsatma.'
      ],
      first_line: [{ drug: 'Topik kortikosteroid (0,05–0,1%, masalan betametazon)', dose: 'yupqa qatlam', route: 'mahalliy', duration: 'kuniga 2 marta, 4–8 hafta' }],
      sources: ['EAU Guidelines on Paediatric Urology — Phimosis: https://uroweb.org/guidelines/paediatric-urology/chapter/phimosis-and-other-abnormalities-of-the-penile-skin', 'Cochrane (AAFP 2025) — Topical corticosteroids for phimosis: https://www.aafp.org/afp/2025/0200/cochrane-topical-corticosteroids-phimosis'],
      _confirm: ['Klinik ko‘rik'], _first: ['Kortikosteroid surtmasi 4–8 hafta'],
      _referral: ['Chandiqli fimoz, takroriy balanit, siydik chiqarish qiyinligi — bolalar urologi']
    },

    /* ───────────── ENDOKRINOLOGIYA ───────────── */
    {
      id: 'semizlik', name: 'Semizlik va ortiqcha vazn', icd: 'E66', category: 'Endokrinologiya',
      description: 'Sog‘liqqa zarar yetkazishi mumkin bo‘lgan ortiqcha yog‘ to‘planishi; surunkali kasallik.',
      definition: ['Kattalar: ortiqcha vazn — TVI ≥25; semizlik — TVI ≥30 (TVI = vazn kg / bo‘y m²).', '5–19 yosh: ortiqcha vazn — yoshga mos TVI JSST medianasidan >1 SD; semizlik — >2 SD.', '<5 yosh: ortiqcha vazn — bo‘yga nisbatan vazn JSST standart medianasidan >2 SD.'],
      criteria: ['Vazn va bo‘yni o‘lchab TVI hisoblang; bolalarda JSST o‘sish jadvallari bo‘yicha baholang.'],
      treatment: ['Jismoniy faollik: bolalar kuniga 60 daqiqa, kattalar haftasiga 150 daqiqa.', 'Ovqatlanishni o‘zgartirish va xulq-atvor yordami; hamroh kasalliklarni (diabet, gipertenziya) aniqlash.'],
      prevention: ['Tug‘ilgandan 6 oygacha faqat ko‘krak suti bilan boqish ortiqcha vazn xavfini kamaytiradi.'],
      complications: ['Erta yoshda 2-tip diabet va yurak-qon tomir kasalliklari; bolalikdagi semizlik ko‘pincha kattalikda davom etadi.'],
      sources: ['WHO — Obesity and overweight fact sheet: https://www.who.int/News-Room/Fact-Sheets/Detail/Obesity-and-Overweight', 'WHO — Obesity health topic: https://www.who.int/health-topics/obesity/14', 'WHO — Childhood overweight and obesity: https://www.who.int/dietphysicalactivity/childhood/en/'],
      _confirm: ['TVI ≥30 (kattalar) yoki yoshga mos TVI >2 SD (bolalar)'], _first: ['Faollik + ovqatlanish + xulq-atvor yordami'],
      _referral: ['Og‘ir semizlik, hamroh kasalliklar, bolalarda tez vazn ortishi — endokrinolog']
    },
    {
      id: 'osteoporoz', name: 'Osteoporoz (postmenopauzal va ≥50 yoshli erkaklarda)', icd: 'M81', category: 'Endokrinologiya',
      description: 'Suyak massasi kamayib, mo‘rt sinish xavfi ortadigan holat.',
      criteria: [
        'Mo‘rt sinish uchun klinik xavf omili bor postmenopauzal ayol va ≥50 yoshli erkakda FRAX bilan baholang.',
        'Oraliq xavfda (FRAX — sariq) — densitometriya (BMD) bilan aniqlashtiring; yuqori va juda yuqori xavfda (qizil) — dori tanlash va kuzatuv uchun BMD.',
        'Juda yuqori xavf: so‘nggi 2 yildagi umurtqa sinishi, ≥2 umurtqa sinishi, BMD T-ball ≤−3,5, yuqori dozali glyukokortikoid (≥7,5 mg/kun prednizolon 3 oy), bir nechta xavf omili va yaqinda sinish.',
        'Kvantitativ UZT va shu kabi usullar osteoporoz tashxisi uchun tavsiya etilmaydi.'
      ],
      laboratory: ['DXA densitometriya (BMD)', 'D vitamini (parenteral davodan oldin tanqislik tuzatiladi)'],
      treatment: [
        'Yuqori va juda yuqori xavfda dori davosi taklif qilinadi.',
        'Ko‘pchilik bemorlarda — og‘iz orqali bisfosfonat (antirezorbtiv).',
        'Juda yuqori xavfda (ayniqsa umurtqa sinishi) — teriparatid yoki romosozumab birinchi qator sifatida ko‘rib chiqiladi.',
        'Yosh postmenopauzal ayollarda, nojo‘ya ta’sir xavfi past bo‘lsa — gormon o‘rinbosar terapiyasi birinchi qator variant (NOGG 2024).',
        'Ovqatdagi kalsiy kam bo‘lsa kalsiy, D vitamini yetishmovchiligi xavfi bo‘lsa D vitamini — dori davosiga qo‘shimcha.'
      ],
      sources: ['NOGG — Summary of main recommendations: https://www.nogg.org.uk/full-guideline/summary-main-recommendations', 'NOGG — Pharmacological treatment options: https://nogg.org.uk/full-guideline/section-6-pharmacological-treatment-options', 'NOGG 2024 update (Arch Osteoporos 2025): https://link.springer.com/article/10.1007/s11657-025-01588-3'],
      _confirm: ['FRAX + DXA'], _first: ['Og‘iz orqali bisfosfonat + kerak bo‘lsa kalsiy/D vitamini'],
      _referral: ['Juda yuqori xavf — endokrinolog/revmatolog (anabolik davo)']
    },

    /* ───────────── GASTROENTEROLOGIYA ───────────── */
    {
      id: 'gemorroy', name: 'Gemorroy', icd: 'K64', category: 'Gastroenterologiya',
      description: 'Anus atrofidagi tomir tuzilmalarining kattalashishi; tishsimon chiziqqa nisbatan ichki va tashqi bo‘ladi.',
      symptoms: ['Ichki gemorroy: ko‘pincha og‘riqsiz qon ketishi (defekatsiyada), ba’zan tushib chiqish.', 'Trombozlangan tashqi gemorroy: anus chetida og‘riqli, kiritib bo‘lmaydigan tugun.'],
      criteria: ['Tashxis klinik: shikoyatlar va ko‘rik.', 'Barmoq bilan rektal tekshiruv — boshqa anorektal patologiyani istisno qilish va sfinkter tonusini baholash uchun; kerak bo‘lsa anoskopiya.', 'Ichki gemorroy tushib chiqish darajasi bo‘yicha I–IV darajaga bo‘linadi.'],
      differential: ['Anus yorig‘i, absess, oqma — og‘riq, yiring', 'Kolorektal o‘sma — xavf guruhida rektal qon ketishini tekshirish'],
      treatment: [
        'Ich qotishini aniqlang va davolang — bu belgilarni sezilarli kamaytiradi.',
        'Suyuqlik va kletchatkani ko‘paytirish belgilarni >50% kamaytiradi; defekatsiya odatlari bo‘yicha maslahat.',
        'Gidrokortizon, fenilefrin yoki pramoksin saqlovchi mahalliy vositalar yoki flavonoidli preparatlar og‘riq va qichishishni kamaytiradi.',
        'I–III darajali ichki gemorroyda ofis amallari (rezina halqa bilan bog‘lash, skleroterapiya, infraqizil koagulyatsiya) jarrohlikdan afzal.',
        'Trombozlangan tashqi gemorroyni birinchi 2–3 kunda kesib olib tashlash og‘riqni ancha kamaytiradi.'
      ],
      sources: ['ASCRS Clinical Practice Guidelines for Hemorrhoids (2018): https://pubmed.ncbi.nlm.nih.gov/29420423/', 'AAFP 2025 — Management of Hemorrhoids: Guidelines From the ASCRS: https://www.aafp.org/afp/2025/1200/practice-guidelines-hemorrhoids.html', 'AAFP 2018 — Hemorrhoids: Diagnosis and Treatment Options: https://www.aafp.org/afp/2018/0201/p172'],
      _confirm: ['Klinik ko‘rik + barmoq bilan rektal tekshiruv'], _first: ['Kletchatka va suyuqlik, ich qotishini davolash'],
      _referral: ['Xavf belgilari (vazn yo‘qotish, anemiya, yosh/oilaviy anamnez) — kolonoskopiya; III–IV daraja — koloproktolog']
    },
    {
      id: 'giardioz', name: 'Lyamblioz (giardioz)', icd: 'A07.1', category: 'Gastroenterologiya',
      description: 'Giardia duodenalis keltiradigan ichak infeksiyasi; najas-og‘iz yo‘li bilan, ko‘pincha suv orqali yuqadi.',
      symptoms: ['Belgisizdan surunkali malabsorbsiyagacha: vaqti-vaqti bilan meteorizm, sassiq ich ketishi, qorin dam bo‘lishi, vazn yo‘qotish, holsizlik.', 'Bolalarda surunkali giardioz ba’zan o‘sishdan orqada qolishga olib keladi.'],
      laboratory: ['Yangi najasda parazit, Giardia antigeni yoki molekulyar (DNK) test'],
      treatment: ['Belgili giardiozda: tinidazol, metronidazol, nitazoksanid (yoki seknidazol). Har biri bilan samarasizlik va rezistentlik bo‘lishi mumkin.', 'Degidratatsiya va elektrolit buzilishini tuzating.', 'Davodan keyin belgilar qolsa — boshqa dorini oxirgi dozadan kamida 2 hafta keyin; kombinatsiya ham mumkin.'],
      first_line: [
        { drug: 'Tinidazol (≥3 yosh)', dose: '50 mg/kg (maks. 2 g), ovqat bilan', route: 'og‘iz orqali', duration: 'bir marta' },
        { drug: 'Nitazoksanid', dose: '1–3 yosh: 100 mg; 4–11 yosh: 200 mg; ≥12 yosh: 500 mg', route: 'og‘iz orqali, ovqat bilan', duration: 'har 12 soatda, 3 kun' },
        { drug: 'Metronidazol (muqobil)', dose: '5 mg/kg', route: 'og‘iz orqali', duration: 'har 8 soatda, 5–7 kun' }
      ],
      prevention: ['Gigiyena, tez-tez qo‘l yuvish; zararlangan bo‘lishi mumkin bo‘lgan suvni ichmaslik.'],
      sources: ['CDC — Patient care for Giardia infection: https://cdc.gov/giardia/hcp/clinical-care/index.html', 'NIH ClinicalInfo — Giardiasis (bolalar dozalari): https://pmc.ncbi.nlm.nih.gov/articles/PMC4169043/table/T20', 'Merck Manual — Giardiasis: https://merckmanuals.com/professional/infectious-diseases/intestinal-protozoa-and-microsporidia/giardiasis'],
      _confirm: ['Najasda antigen/DNK yoki parazit'], _first: ['Tinidazol bir marta yoki nitazoksanid 3 kun'],
    },

    /* ───────────── NEVROLOGIYA ───────────── */
    {
      id: 'ishias', name: 'Ishias (bel og‘rig‘i va radikulopatiya)', icd: 'M54.1 / M54.3', category: 'Nevrologiya',
      description: 'Bel og‘rig‘i bilan birga oyoqqa tarqaluvchi nerv ildizi og‘rig‘i. O‘tkir — <3 oy, surunkali — ≥3 oy.',
      criteria: ['Xavfni tabaqalashtiring (masalan STarT Back) va shunga qarab boshqaring.', 'Nomutaxassis sharoitida muntazam tasvir tekshiruvi buyurilmaydi.'],
      emergency: ['Ot dumi sindromi belgilari (siydik/najas tutilishi, egar sohasida uyushish, ikki tomonlama kuchsizlik) — shoshilinch jarroh.'],
      treatment: [
        'Faol bo‘lish va mashqlar; qo‘lda terapiya faqat mashqlar bilan birga.',
        'Og‘iz orqali NYQV — eng past samarali dozada, eng qisqa muddatga.',
        'Ishiasda gabapentinoidlar, boshqa antiepileptiklar, og‘iz orqali kortikosteroidlar va benzodiazepinlar BERILMAYDI (foyda yo‘q, zarar bor).',
        'Surunkali ishiasda opioidlar berilmaydi; bel og‘rig‘ida yolg‘iz paratsetamol berilmaydi.',
        'Traksiya, akupunktura, UZT, TENS/PENS, ortopedik ichtagliklar tavsiya etilmaydi.',
        'O‘tkir og‘ir ishiasda epidural (mahalliy anestetik + steroid) inyeksiya; tasvir natijasi klinik belgilarga mos va konservativ davo samarasiz bo‘lsa — dekompressiya uchun jarroh.'
      ],
      sources: ['NICE NG59 — Low back pain and sciatica in over 16s: https://www.nice.org.uk/guidance/ng59/chapter/Recommendations', 'NICE NG59 — Rationale (2020 yangilanish): https://www.nice.org.uk/guidance/NG59/chapter/rationale-and-impact'],
      _confirm: ['Klinik: oyoqqa tarqaluvchi radikulyar og‘riq'], _first: ['Faollik, mashqlar, qisqa muddat NYQV'],
      _referral: ['Ot dumi sindromi — shoshilinch; progressiv nevrologik defitsit yoki konservativ davo samarasiz — neyrojarroh']
    },
    {
      id: 'karpal_tunnel', name: 'Karpal tunnel sindromi', icd: 'G56.0', category: 'Nevrologiya',
      description: 'Bilak sohasida ko‘ndalang karpal boylam ostida o‘rta nervning siqilishi; kattalarning ~20 tadan birida uchraydi.',
      criteria: ['CTS-6 klinik bashorat vositasi tashxisda UZT, ENMG va elektromiografiya kabi samarali (AAOS kuchli tavsiya).', 'MRT va yuqori qo‘l neyrodinamik testlari tashxis uchun tavsiya etilmaydi.'],
      treatment: [
        'Nojarrohlik davo kursi — variant; o‘rta nerv denervatsiyasi belgilari bo‘lsa yoki bemor xohlasa — erta jarrohlik.',
        'Tungi shina (ortez) va kortikosteroid inyeksiyasi belgilarni kamaytiradi; inyeksiya faqat qisqa muddatli yengillik beradi.',
        'Jarrohlik bo‘shatish 6 va 12 oyda shina, NYQV va bitta inyeksiyaga nisbatan ko‘proq foyda beradi.',
        'Operatsiyadan keyin immobilizatsiya va muntazam fizioterapiya foyda bermaydi.'
      ],
      sources: ['AAOS — Management of Carpal Tunnel Syndrome CPG (2024): https://aaos.org/cts2cpg', 'AAFP 2025 — AAOS guidelines summary: https://www.aafp.org/afp/2025/0900/practice-guidelines-carpal-tunnel-syndrome', 'AAOS CPG 2008 summary: https://pmc.ncbi.nlm.nih.gov/articles/PMC6882524/'],
      _confirm: ['CTS-6 shkalasi; kerak bo‘lsa ENMG/UZT'], _first: ['Tungi shina; qisqa muddatga steroid inyeksiyasi'],
      _referral: ['Mushak atrofiyasi/denervatsiya yoki konservativ davo samarasiz — qo‘l jarrohi']
    },

    /* ───────────── DERMATOLOGIYA ───────────── */
    {
      id: 'pedikulyoz', name: 'Bosh bitlashi (pedikulyoz)', icd: 'B85.0', category: 'dermatologiya',
      description: 'Bosh biti bilan zararlanish; asosan bolalarda.',
      criteria: ['Tashxis kamida bitta tirik bitni ko‘rish bilan qo‘yiladi (yorug‘ chiroq, lupa va mayda taroq yordam beradi).', 'Faqat sirkalar (tuxumlar) faol zararlanish belgisi emas.'],
      treatment: [
        'Birinchi qator: permetrin 1% loson yoki shampun (2 oylikdan); permetrin ikki marta samarasiz bo‘lmaguncha boshqa vositaga o‘tilmaydi.',
        'Permetrin va piretrinlar tuxumni o‘ldirmaydi — mahsulot yo‘riqnomasiga ko‘ra 9–10 kunda takrorlash kerak bo‘lishi mumkin.',
        'Benzil spirt 5% losoni — tuxumni o‘ldirmaydi, 7 kundan keyin takrorlanadi.',
        'Ivermektin 0,5% losoni — odatda takrorlash shart emas.',
        'To‘liq kurs va takrordan keyin ham tirik bit bo‘lsa — boshqa vositaga o‘ting.'
      ],
      first_line: [{ drug: 'Permetrin 1% loson', dose: 'quruq-sochiqda artilgan sochga, 10 daqiqa, so‘ng yuviladi', route: 'mahalliy', duration: 'kerak bo‘lsa 9–10 kunda takror' }],
      precautions: ['Maktab uchun "sirkasiz qaytish" talabi tavsiya etilmaydi — muvaffaqiyatli davodan keyin ham sirkalar qolishi mumkin.', 'Barcha dorilar faqat yo‘riqnoma bo‘yicha ishlatiladi (teri orqali so‘riladi).', 'Oila a’zolarini tekshiring.'],
      sources: ['CDC — Clinical care of head lice: https://www.cdc.gov/lice/hcp/clinical-care/index.html', 'AAFP 2019 — Lice and Scabies: Treatment Update: https://www.aafp.org/afp/2019/0515/p635'],
      _confirm: ['Tirik bit topilishi'], _first: ['Permetrin 1%'],
    },
    {
      id: 'sugal', name: 'Teri so‘gallari (virusli siğil)', icd: 'B07', category: 'dermatologiya',
      description: 'Papillomavirus keltiradigan yaxshi sifatli teri o‘simtalari.',
      treatment: [
        'Davolamaslik — yaxshi birinchi variant: yangi so‘gallarning ~50% bir yilda, ~67% ikki yilda o‘zi o‘tadi (bolalarda ko‘proq).',
        'Eng ko‘p ishlatiladiganlari: mahalliy salitsil kislotasi va suyuq azot (krioterapiya); ikkalasi bilan 3 oyda tuzalish 50–70%.',
        'Salitsil kislotasi har kuni, avval so‘galni yupqalab (qirib) — kamida bir necha oy; tovondagi chuqur so‘gallarda ham shunday.',
        'Krioterapiyadan oldin so‘galni yupqalash samarani oshiradi va pufak chiqish xavfini kamaytiradi.'
      ],
      precautions: ['Tirnoq atrofidagi so‘gallarda tirnoq apparatini shikastlamaslik kerak.', 'Immunosupressiv bemorlar va genital so‘gallar alohida yo‘riqnomaga muvofiq.'],
      sources: ['Primary Care Dermatology Society — Warts: https://www.pcds.org.uk/clinical-guidance/warts', 'British Association of Dermatologists — Guidelines for cutaneous warts (2014): https://academic.oup.com/bjd/article/171/4/696/6615605', 'NHS SWL Wart Guidelines 2024: https://swlimo.southwestlondon.icb.nhs.uk/wp-content/uploads/SWL-guidelines-Wart-Guidelines-Final-V1-Oct24.pdf'],
      _confirm: ['Klinik ko‘rinish'], _first: ['Kuzatuv yoki salitsil kislotasi'],
    },
    {
      id: 'mollyusk', name: 'Kontagioz mollyusk', icd: 'B08.1', category: 'dermatologiya',
      description: 'Poksvirus keltiradigan teri infeksiyasi; markazi botiq, teri rangidagi yoki pushti papulalar.',
      symptoms: ['Markazi kindiksimon botiq papulalar; atrofida ekzema bo‘lishi mumkin.', 'Immunosupressiv bemorlarda keng tarqalgan bo‘ladi.'],
      treatment: ['Ko‘pchilik holatda davolash shart emas — 12–24 oyda o‘zi o‘tadi.', 'Xohishga ko‘ra: kyuretaj, krioterapiya (odatda 6 yoshdan kichikda qo‘llanmaydi), mahalliy vositalar (vodorod peroksid 1% krem, salitsil kislotasi, kaliy gidroksid) — dalillar cheklangan.'],
      sources: ['NHS Scotland Right Decisions — Molluscum contagiosum: https://rightdecisions.scot.nhs.uk/dermatology-pathways/molluscum-contagiosum', 'AAFP — Molluscum Contagiosum and Warts: https://www.aafp.org/afp/2003/0315/p1233'],
      _confirm: ['Klinik ko‘rinish'], _first: ['Kuzatuv (o‘zi o‘tadi)'],
      _referral: ['Immunosupressiya, ko‘z qovog‘i chetida joylashuv, keng tarqalgan holat — dermatolog']
    },

    /* ───────────── OFTALMOLOGIYA ───────────── */
    {
      id: 'arpacha_xalyazion', name: 'Arpacha (gordeolum) va xalyazion', icd: 'H00.0 / H00.1', category: 'Oftalmologiya',
      description: 'Qovoqning to‘satdan paydo bo‘lgan mahalliy shishi. Arpacha — odatda stafilokokk infeksiyasi; xalyazion — meybomiy bezining infeksiyasiz tiqilishi.',
      symptoms: ['Ikkalasida ham boshida qovoq qizarishi, shishi va og‘riq.', 'Xalyazion keyinchalik qovoq o‘rtasida og‘riqsiz tugunga aylanadi; arpacha og‘riqli qoladi va qovoq chetida joylashadi.', 'Arpachada 2–4 kunda yiringli nuqta paydo bo‘lib yoriladi va og‘riq kamayadi.'],
      criteria: ['Tashxis klinik.', 'Isitma yoki tizimli belgilar arpachaga xos emas — sellyulitni o‘ylang.'],
      treatment: [
        'Iliq kompress 5–10 daqiqa, kuniga 2–3 marta — xalyazion va tashqi arpacha tezroq o‘tadi.',
        'Kompressga javob bermagan tashqi arpacha — kesib ochiladi.',
        'Arpacha bilan preseptal sellyulit bo‘lsa — tizimli antibiotik (masalan doksitsiklin yoki eritromitsin).',
        'Ichki arpacha — og‘iz orqali antibiotik, kerak bo‘lsa kesish; mahalliy antibiotiklar odatda samarasiz.',
        'Xalyazion: kichik va belgisiz bo‘lsa davolash shart emas; qovoq massaji va gigiyena; uzoq saqlansa — ichiga glyukokortikoid inyeksiyasi yoki jarrohlik.'
      ],
      sources: ['Merck/MSD Manual — Chalazion and Hordeolum: https://www.msdmanuals.com/en-au/professional/eye-disorders/eyelid-and-lacrimal-disorders/chalazion-and-hordeolum-stye', 'AAO EyeWiki — Stye: https://eyewiki.aao.org/Stye', 'AAO EyeWiki — Chalazion: https://eyewiki.aao.org/Chalazion', 'StatPearls — Hordeolum: https://www.ncbi.nlm.nih.gov/books/NBK459349/'],
      _confirm: ['Klinik ko‘rik'], _first: ['Iliq kompress kuniga 2–3 marta'],
      _referral: ['Orbital/preseptal sellyulit belgilari, ko‘rish buzilishi, qaytalanuvchi xalyazion (o‘smani istisno) — oftalmolog']
    }
  ];

  X.forEach(function (p) {
    p.id = 'pro__x_' + p.id;
    p.subcategory = p._emerg ? 'Shoshilinch holatlar' : 'Asosiy kasalliklar';
    p.emoji = '';
    p._origin = 'UZMED qo‘shimcha protokollar (rasmiy manbalar asosida, 2026-12)';
    p._pro = true;
    p._verified = false;
    p._emerg = !!p._emerg;
    if (!p._referral) p._referral = [];
  });
  W.UZMED_PROTO_EXTRA = X;
})(window);
