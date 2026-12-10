/* ============================================================================
   UZMED · Protokol AI — yangi chat ko'rinishi v1  (uzmed-protocol-ai-ui-v1)
   ----------------------------------------------------------------------------
   "Protokol AI — klinik savol berish" bloki oddiy yig'iladigan qator edi,
   javob esa bitta yaxlit matn bo'lib chiqardi. Endi:
     • bitta shaffof (glass) qator: belgi, savol maydoni, yuborish tugmasi
     • savol — javob ko'rinishi (suhbat), javob bo'limlarga ajratilgan;
       sarlavha va tozalash tugmasi faqat suhbat boshlanganda chiqadi
     • Enter bilan yuborish, javobdan nusxa olish (v2: ortiqcha misol,
       chip va izohlar olib tashlandi)
   Javobni ASL dvigatel beradi (#v784q → #v784go → #v784out); bu modul faqat
   ko'rinish. Asl blok yashirin holda ishlashda davom etadi.
   Additive; o'chirish uchun index.html dagi bitta qatorni olib tashlang.
   ========================================================================== */
(function (W, D) {
  'use strict';
  if (W.__UZMED_PROTO_AI_UI_V1__) return;
  W.__UZMED_PROTO_AI_UI_V1__ = true;

  var P = {
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2V5Z"/><path d="M4 20a2 2 0 0 0 2 2h13v-4"/><path d="M9 8h6M12 5v6"/>',
    send: '<path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    alert: '<path d="M12 4 2.8 19.5h18.4L12 4Z"/><path d="M12 10v4M12 17h.01"/>'
  };
  function ic(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[n] + '</svg>'; }
  function el(t, c, x) { var e = D.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }

  var ui = null, busy = false, outObs = null;

  /* ── Javob matnini bo'limlarga ajratish ── */
  var HEAD_RE = /^(davolash|kattalar|bolalar|xuruj|shoshilinch|davoni|monitoring|muhim|manbalar|tashxis|diagnostika|laborator|differensial|asoratlar|profilaktika|prognoz|qarshi|dozalash|klinik|simptom|belgilar|etiologiya|ta.rif|tekshiruv|eslatma|ogohlantirish|xavf)/i;
  function renderAnswer(text, box) {
    box.replaceChildren();
    var lines = String(text || '').replace(/\r/g, '').split('\n').map(function (s) { return s.trim(); });
    while (lines.length && !lines[0]) lines.shift();
    if (!lines.length) return;
    var title = lines.shift();
    box.appendChild(el('div', 'upa-a-title', title));
    var sec = null, ul = null;
    function newSec(h) {
      sec = el('section', 'upa-a-sec' + (/shoshilinch|xuruj|xavf|ogohlantir|muhim/i.test(h) ? ' is-alert' : ''));
      if (h) sec.appendChild(el('h5', '', h));
      box.appendChild(sec); ul = null;
    }
    lines.forEach(function (l) {
      if (!l) { ul = null; return; }
      var bullet = /^[-•–*]\s+/.test(l);
      if (bullet) {
        if (!sec) newSec('');
        if (!ul) { ul = el('ul'); sec.appendChild(ul); }
        ul.appendChild(el('li', '', l.replace(/^[-•–*]\s+/, '')));
      } else if (l.length <= 60 && (HEAD_RE.test(l) || /:$/.test(l))) {
        newSec(l.replace(/:$/, ''));
      } else {
        if (!sec) newSec('');
        sec.appendChild(el('p', '', l)); ul = null;
      }
    });
  }

  function orig() {
    return { q: D.getElementById('v784q'), go: D.getElementById('v784go'), out: D.getElementById('v784out'), det: D.querySelector('.uzmed-protocol-ai-details') };
  }

  function ask(text) {
    text = String(text || '').trim();
    var o = orig();
    if (!text || busy || !o.q || !o.go || !o.out) return;
    busy = true; ui.send.disabled = true;
    ui.card.classList.add('has-thread');
    var turn = el('div', 'upa-turn');
    turn.appendChild(el('div', 'upa-q', text));
    var a = el('div', 'upa-a');
    var ah = el('div', 'upa-a-head');
    ah.innerHTML = '<span class="upa-av">' + ic('book') + '</span><b>Protokol AI</b>';
    var copyBtn = el('button', 'upa-copy'); copyBtn.type = 'button'; copyBtn.innerHTML = ic('copy') + '<span>Nusxa</span>'; copyBtn.hidden = true;
    ah.appendChild(copyBtn);
    a.appendChild(ah);
    var body = el('div', 'upa-a-body');
    var dots = el('div', 'upa-typing'); dots.innerHTML = '<i></i><i></i><i></i><span>Protokol qidirilmoqda…</span>';
    body.appendChild(dots);
    a.appendChild(body);
    turn.appendChild(a);
    ui.thread.appendChild(turn);
    try { turn.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) {}

    var before = o.out.textContent, lastText = '', settle = null, finished = false, started = Date.now();
    function finish() {
      if (finished) return; finished = true;
      if (outObs) { outObs.disconnect(); outObs = null; }
      busy = false; ui.send.disabled = !ui.input.value.trim();
      if (!lastText) {
        body.replaceChildren(el('p', 'upa-err', 'Javob olinmadi. Savolni boshqacha yozib, qayta urinib ko‘ring.'));
        return;
      }
      copyBtn.hidden = false;
      copyBtn.onclick = function () {
        var done = function (ok) { copyBtn.querySelector('span').textContent = ok ? 'Olindi' : 'Xato'; W.setTimeout(function () { copyBtn.querySelector('span').textContent = 'Nusxa'; }, 1500); };
        try { navigator.clipboard.writeText(lastText).then(function () { done(true); }, function () { done(false); }); } catch (e) { done(false); }
      };
    }
    function capture() {
      var t = (o.out.textContent || '').trim();
      if (!t || (t === before.trim() && Date.now() - started < 1500)) return;
      if (t.length < 80 && /(tekshirilmoqda|qidirilmoqda|yuklanmoqda|kutilmoqda)/i.test(t)) return;
      if (t !== lastText) {
        lastText = t;
        renderAnswer(t, body);
        W.clearTimeout(settle);
        settle = W.setTimeout(finish, 1600);
      }
    }
    if (outObs) outObs.disconnect();
    outObs = new MutationObserver(capture);
    outObs.observe(o.out, { childList: true, subtree: true, characterData: true });
    W.setTimeout(function () { if (!lastText) capture(); if (!lastText && !finished) W.setTimeout(function () { capture(); if (!lastText) finish(); }, 25000); }, 1200);

    o.q.value = text;
    try { o.q.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {}
    o.go.click();
    ui.input.value = ''; autosize();
  }

  function autosize() {
    if (!ui) return;
    ui.input.style.height = 'auto';
    ui.input.style.height = Math.min(ui.input.scrollHeight, 160) + 'px';
    ui.send.disabled = busy || !ui.input.value.trim();
  }

  function build() {
    var o = orig();
    if (!o.det || !o.q) return false;
    var cur = D.getElementById('upaCard');
    if (cur && cur.isConnected && cur.nextElementSibling === o.det) return true;
    if (cur) cur.remove();
    var card = el('section', 'upa-card'); card.id = 'upaCard';
    card.setAttribute('aria-label', 'Protokol AI');

    /* Sarlavha faqat suhbat boshlanganda ko'rinadi */
    var head = el('div', 'upa-head');
    head.appendChild(el('b', '', 'Protokol AI'));
    var clr = el('button', 'upa-icon'); clr.type = 'button'; clr.title = 'Suhbatni tozalash'; clr.setAttribute('aria-label', 'Suhbatni tozalash');
    clr.innerHTML = ic('trash');
    clr.addEventListener('click', function () { thread.replaceChildren(); card.classList.remove('has-thread'); input.focus(); });
    head.appendChild(clr);
    card.appendChild(head);

    var thread = el('div', 'upa-thread');
    var empty = el('div', 'upa-empty'); empty.hidden = true;
    card.appendChild(thread);

    var bar = el('form', 'upa-bar');
    var badge = el('span', 'upa-badge'); badge.innerHTML = ic('spark');
    var input = el('textarea', 'upa-input'); input.rows = 1;
    input.placeholder = 'Protokol AI ga savol bering';
    input.setAttribute('aria-label', 'Protokol AI savoli');
    var send = el('button', 'upa-send'); send.type = 'submit'; send.disabled = true;
    send.setAttribute('aria-label', 'Yuborish'); send.innerHTML = ic('send');
    bar.appendChild(badge); bar.appendChild(input); bar.appendChild(send);
    bar.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); });
    input.addEventListener('input', autosize);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); ask(input.value); }
    });
    card.appendChild(bar);

    o.det.before(card);
    o.det.classList.add('upa-hidden-orig');
    ui = { card: card, thread: thread, empty: empty, input: input, send: send };
    return true;
  }

  function css() {
    if (D.getElementById('upa-css') || !D.head) return;
    var s = D.createElement('style'); s.id = 'upa-css';
    s.textContent = [
      '.uzmed-protocol-ai-details.upa-hidden-orig{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip-path:inset(50%)!important;opacity:0!important;pointer-events:none!important;margin:0!important;padding:0!important;border:0!important}',
      '.upa-card{margin:0 0 18px;padding:6px;border-radius:22px;border:1px solid rgba(255,255,255,.75);background:rgba(255,255,255,.55);',
      ' -webkit-backdrop-filter:blur(24px) saturate(180%);backdrop-filter:blur(24px) saturate(180%);',
      ' box-shadow:0 10px 30px rgba(15,23,42,.07),inset 0 1px 0 rgba(255,255,255,.9);color:var(--um-ink,#111)}',
      'body.dark-mode .upa-card{border-color:rgba(255,255,255,.12);background:rgba(44,44,46,.55);box-shadow:0 10px 30px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.06)}',
      '@supports not ((-webkit-backdrop-filter:blur(1px)) or (backdrop-filter:blur(1px))){.upa-card{background:var(--um-surface,#fff)}}',
      '.upa-head{display:none;align-items:center;justify-content:space-between;gap:8px;padding:6px 6px 2px 12px}',
      '.upa-card.has-thread .upa-head{display:flex}',
      '.upa-head b{font-size:14px;font-weight:700;letter-spacing:-.1px;color:var(--um-ink,#111)}',
      '.upa-icon{display:grid;place-items:center;flex:none;width:36px;height:36px;border:0;border-radius:50%;background:transparent;color:var(--um-muted,#8e8e93);cursor:pointer}',
      '.upa-icon svg{width:18px;height:18px}',
      '.upa-empty,.upa-empty[hidden]{display:none}',
      '.upa-thread{display:flex;flex-direction:column;gap:12px;padding:8px 8px 10px}.upa-thread:empty{display:none}',
      '.upa-turn{display:flex;flex-direction:column;gap:8px;scroll-margin-top:84px}',
      '.upa-q{align-self:flex-end;max-width:85%;padding:9px 14px;border-radius:18px 18px 6px 18px;background:var(--um-accent,#0071e3);color:#fff;font-size:15px;line-height:1.45;white-space:pre-wrap;word-break:break-word}',
      '.upa-a{align-self:stretch;padding:2px 4px}',
      '.upa-a-head{display:flex;align-items:center;justify-content:flex-end;gap:8px;order:2}',
      '.upa-a-head .upa-av,.upa-a-head b{display:none}',
      '.upa-a{display:flex;flex-direction:column}',
      '.upa-a-body{order:1}',
      '.upa-copy{display:inline-flex;align-items:center;gap:5px;min-height:32px;margin-top:6px;padding:0 10px;border:0;border-radius:999px;background:rgba(120,120,128,.12);color:var(--um-muted,#6c6c70);font:inherit;font-size:12px;font-weight:600;cursor:pointer}',
      '.upa-copy[hidden]{display:none}.upa-copy svg{width:14px;height:14px}',
      '.upa-a-title{font-size:16px;font-weight:700;line-height:1.35;margin:2px 0 4px}',
      '.upa-a-sec{margin-top:10px}',
      '.upa-a-sec h5{margin:0 0 3px;font-size:13px;font-weight:700;color:var(--um-ink,#111)}',
      '.upa-a-sec.is-alert h5{color:#d93025}',
      '.upa-a-sec ul{margin:0;padding-left:18px}.upa-a-sec li{margin:3px 0;font-size:15px;line-height:1.55}',
      '.upa-a-sec li::marker{color:var(--um-muted,#8e8e93)}',
      '.upa-a-sec p{margin:3px 0;font-size:15px;line-height:1.55}',
      '.upa-a-body::after{content:"AI javobi klinik qaror emas — shifokor tasdiqlaydi.";display:block;margin-top:8px;font-size:11.5px;color:var(--um-muted,#8e8e93)}',
      '.upa-a-body:has(.upa-typing)::after,.upa-a-body:has(.upa-err)::after{content:none}',
      '.upa-typing{display:flex;align-items:center;gap:5px;padding:6px 0;color:var(--um-muted,#6c6c70);font-size:13px}',
      '.upa-typing i{width:6px;height:6px;border-radius:50%;background:currentColor;opacity:.35;animation:upaDot 1.1s infinite}',
      '.upa-typing i:nth-child(2){animation-delay:.15s}.upa-typing i:nth-child(3){animation-delay:.3s}.upa-typing span{margin-left:6px}',
      '@keyframes upaDot{0%,80%,100%{opacity:.25}40%{opacity:1}}',
      '.upa-err{margin:0;color:#d93025;font-size:14px}',
      '.upa-bar{display:flex;align-items:flex-end;gap:8px;margin:0;padding:0;border:0;background:transparent}',
      '.upa-card.has-thread .upa-bar{padding-top:6px;border-top:1px solid rgba(120,120,128,.16)}',
      '.upa-badge{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:50%;background:rgba(124,92,255,.14);color:#7c5cff}',
      '.upa-badge svg{width:20px;height:20px}',
      '.upa-input{flex:1;min-width:0;min-height:40px;max-height:160px;padding:9px 0;border:0!important;outline:0!important;box-shadow:none!important;background:transparent!important;color:var(--um-ink,#111);font:inherit;font-size:16px;line-height:1.4;resize:none}',
      '.upa-input::placeholder{color:var(--um-muted,#8e8e93);opacity:1}',
      '.upa-send{display:grid;place-items:center;flex:none;width:40px;height:40px;border:0;border-radius:50%;background:var(--um-accent,#0071e3);color:#fff;cursor:pointer;transition:opacity .15s ease,transform .12s ease}',
      '.upa-send:active{transform:scale(.94)}',
      '.upa-send:disabled{opacity:.3;cursor:default}.upa-send svg{width:20px;height:20px}',
      '.upa-card:focus-within{border-color:rgba(124,92,255,.45)}',
      '.upa-icon:focus-visible,.upa-send:focus-visible,.upa-copy:focus-visible{outline:2px solid var(--um-accent,#0071e3);outline-offset:2px}',
      '@media (prefers-reduced-motion:reduce){.upa-typing i{animation:none;opacity:.6}}'
    ].join('\n');
    D.head.appendChild(s);
  }

  /* Ekran qayta chizilsa yoki bundler DOM ni almashtirsa — qayta o'rnatish */
  var n = 0;
  (function loop() {
    try { css(); build(); } catch (e) { try { console.warn('[UZMED Protokol AI UI]', e); } catch (_) {} }
    W.setTimeout(loop, ++n < 60 ? 500 : 3000);
  })();
})(window, document);
