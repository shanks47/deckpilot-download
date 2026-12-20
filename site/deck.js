/* The live demo: a phone deck you can press, and a PC that answers. Nothing here talks to a real computer. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const I = window.SITE_ICONS;
  const svg = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || ''}</svg>`;
  const two = (en, ar) => `<span class="en">${en}</span><span class="ar">${ar}</span>`;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const clock = () => { const d = new Date(); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
  const mmss = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');

  $$('[data-i]').forEach(e => { e.innerHTML = svg(e.dataset.i) + e.innerHTML; });

  // [icon, English, Arabic, colour, what it does]
  const DECKS = {
    home: { bg: 'aurora', b: [
      ['playpause', 'Play', 'تشغيل', '#7c3aed', 'play'], ['prev', 'Previous', 'السابق', '#4f46e5', 'prev'], ['next', 'Next', 'التالي', '#4f46e5', 'next'], ['mic', 'Mic', 'المايك', '#0e7490', 'mic'], ['lock', 'Lock', 'قفل', '#334155', 'lock'],
      ['clock'], ['globe', 'Browser', 'المتصفح', '#0369a1', 'web'], ['screenshot', 'Screenshot', 'لقطة شاشة', '#b45309', 'shot'], ['code', 'Code', 'البرمجة', '#1d4ed8', 'code'], ['record', 'Record', 'تسجيل', '#be123c', 'rec'],
      ['folder', 'Files', 'الملفات', '#0f766e', 'files'], ['moon', 'Night', 'ليلي', '#4338ca', 'night'], ['desktop', 'Desktop', 'سطح المكتب', '#6d28d9', 'desk'], ['slider', 'Volume', 'الصوت', '#2563eb', 'vol']] },
    stream: { bg: 'neon', b: [
      ['record', 'Record', 'تسجيل', '#be123c', 'rec'], ['live', 'Go live', 'بث مباشر', '#be123c', 'live'], ['save', 'Save replay', 'حفظ الإعادة', '#6d28d9', 'tap'], ['camera', 'Virtual cam', 'كاميرا افتراضية', '#0e7490', 'tog'], ['mic', 'Mic', 'المايك', '#0e7490', 'mic'],
      ['scene', 'Gameplay', 'اللعب', '#4338ca', 'scene', 1], ['scene', 'Just chatting', 'دردشة', '#4338ca', 'scene'], ['scene', 'Be right back', 'أعود بعد قليل', '#4338ca', 'scene'], ['eye', 'Webcam', 'الكاميرا', '#0f766e', 'tog'], ['chat', 'Chat', 'الدردشة', '#0f766e', 'tog'],
      ['music', 'Music', 'موسيقى', '#7c3aed', 'tap'], ['clock'], ['pause', 'Pause', 'إيقاف مؤقت', '#334155', 'tog'], ['slider', 'Game sound', 'صوت اللعبة', '#be123c', 'vol']] },
    edit: { bg: 'ember', b: [
      ['cut', 'Cut', 'قص', '#b45309', 'tap'], ['undo', 'Undo', 'تراجع', '#334155', 'tap'], ['redo', 'Redo', 'إعادة', '#334155', 'tap'], ['copy', 'Copy', 'نسخ', '#0369a1', 'tap'], ['paste', 'Paste', 'لصق', '#0369a1', 'tap'],
      ['rewind', 'Back 5s', 'رجوع 5ث', '#7c3aed', 'tap'], ['playpause', 'Play', 'تشغيل', '#7c3aed', 'tog'], ['forward', 'Skip 5s', 'تقديم 5ث', '#7c3aed', 'tap'], ['flag', 'Marker', 'علامة', '#be123c', 'tap'], ['trash', 'Ripple delete', 'حذف وضم', '#be123c', 'tap'],
      ['save', 'Save', 'حفظ', '#0f766e', 'tap'], ['upload', 'Export', 'تصدير', '#0f766e', 'tap'], ['clock'], ['slider', 'Volume', 'الصوت', '#b45309', 'vol']] },
    work: { bg: 'ocean', b: [
      ['mail', 'Mail', 'البريد', '#0369a1', 'tap'], ['calendar', 'Calendar', 'التقويم', '#0369a1', 'tap'], ['chat', 'Messages', 'الرسائل', '#4338ca', 'tap'], ['video', 'Meeting', 'اجتماع', '#4338ca', 'tap'], ['mic', 'Mute me', 'كتم المايك', '#be123c', 'mic'],
      ['clock'], ['folder', 'Project', 'المشروع', '#0f766e', 'tap'], ['file', 'Signature', 'توقيع جاهز', '#0f766e', 'tap'], ['calculator', 'Calculator', 'حاسبة', '#334155', 'tap'], ['search', 'Search', 'بحث', '#334155', 'tap'],
      ['desktop', 'Desktop', 'سطح المكتب', '#6d28d9', 'tap'], ['screenshot', 'Screenshot', 'لقطة', '#b45309', 'tap'], ['lock', 'Lock', 'قفل', '#334155', 'tap'], ['slider', 'Volume', 'الصوت', '#0369a1', 'vol']] },
    couch: { bg: 'midnight', b: [
      ['playpause', 'Play', 'تشغيل', '#7c3aed', 'tog'], ['prev', 'Previous', 'السابق', '#4f46e5', 'tap'], ['next', 'Next', 'التالي', '#4f46e5', 'tap'], ['rewind', 'Back 10s', 'رجوع 10ث', '#334155', 'tap'], ['forward', 'Skip 10s', 'تقديم 10ث', '#334155', 'tap'],
      ['touchpad', 'Touchpad', 'ماوس باد', '#0e7490', 'tap'], ['keyboard', 'Keyboard', 'كيبورد', '#0e7490', 'tap'], ['globe', 'Videos', 'فيديوهات', '#be123c', 'tap'], ['music', 'Music', 'موسيقى', '#0f766e', 'tap'], ['gamepad', 'Games', 'ألعاب', '#6d28d9', 'tap'],
      ['mute', 'Mute', 'كتم', '#be123c', 'tog'], ['clock'], ['sleep', 'Sleep', 'سكون', '#334155', 'tap'], ['slider', 'Volume', 'الصوت', '#4f46e5', 'vol']] },
  };

  function phone(box, key, on) {
    const d = DECKS[key]; box.innerHTML = '';
    const ph = document.createElement('div'); ph.className = 'ph'; ph.dir = 'ltr';
    const scr = document.createElement('div'); scr.className = 'ph-scr'; scr.style.backgroundImage = `url(/img/bg/${d.bg}.webp)`;
    const g = document.createElement('div'); g.className = 'deck'; scr.append(g); ph.append(scr); box.append(ph);
    const api = { el: ph, scr, grid: g, by: {} };
    for (const [ic, en, ar, col, fx, sel] of d.b) {
      let k;
      if (ic === 'clock') { k = document.createElement('div'); k.className = 'k clock'; k.innerHTML = `<b data-clock>${clock()}</b>`; }
      else if (ic === 'slider') {
        k = document.createElement('label'); k.className = 'k sl'; k.style.setProperty('--c', col); k.style.setProperty('--p', .2);
        k.innerHTML = `<i class="fill"></i><i class="thumb"></i><span class="sl-l">${svg('volume')}<span>${two(en, ar)}</span><b>20</b></span><input type="range" min="0" max="100" value="20" aria-label="${en}">`;
        const inp = $('input', k); inp.oninput = () => { k.style.setProperty('--p', inp.value / 100); $('b', k).textContent = inp.value; on && on('vol', k, +inp.value); };
        api.set = v => { inp.value = v; k.style.setProperty('--p', v / 100); $('b', k).textContent = Math.round(v); on && on('vol', k, v); };
      } else {
        k = document.createElement('button'); k.type = 'button'; k.className = 'k' + (sel ? ' on' : ''); k.style.setProperty('--c', col); k.dataset.ic = ic;
        k.innerHTML = svg(ic) + `<span class="kt">${two(en, ar)}</span>`;
        k.onclick = () => press(k, fx);
      }
      k.dataset.fx = fx || ''; api.by[fx] = api.by[fx] || k; g.append(k);
    }
    function press(k, fx) {
      k.classList.remove('hit'); k.offsetWidth; k.classList.add('hit');
      if (fx === 'scene') $$('[data-fx=scene]', g).forEach(x => x.classList.toggle('on', x === k));
      else if (fx === 'tog') k.classList.toggle('on');
      else if (fx === 'mic') { const off = k.classList.toggle('bad'); $('svg', k).outerHTML = svg(off ? 'mic_off' : 'mic'); }
      else if (fx === 'rec' || fx === 'live') {
        const run = k.classList.toggle('rec'), t = $('.kt', k); clearInterval(k._t);
        if (run) { k._h = t.innerHTML; let s = 0; t.textContent = '00:00'; k._t = setInterval(() => { if (!k.isConnected) return clearInterval(k._t); t.textContent = mmss(++s); }, 1000); } else t.innerHTML = k._h;
      }
      on && on(fx, k);
    }
    api.press = fx => { const k = api.by[fx]; k && press(k, fx); };
    return api;
  }
  setInterval(() => $$('[data-clock]').forEach(e => { e.textContent = clock(); }), 5000);

  // ---------------------------------------------------------------- hero: the PC answers
  const pc = $('#pc'), host = $('#heroPhone');
  if (pc && host) {
    const tracks = [['Night Drive', 'قيادة ليلية'], ['Paper Planes', 'طائرات ورقية'], ['Slow Orbit', 'مدار هادئ']]; let tr = 0, osdT, recT, shotT;
    const win = n => { $$('.win', pc).forEach(w => w.classList.toggle('open', w.dataset.w === n && !w.classList.contains('open'))); };
    const track = () => { $('.track', pc).innerHTML = two(...tracks[tr]); $('.bar', pc).style.animation = 'none'; $('.bar', pc).offsetWidth; $('.bar', pc).style.animation = ''; };
    const music = () => { $('.win[data-w=music]', pc).classList.add('open'); };
    track();
    const fx = (f, k, v) => {
      if (f !== 'lock') pc.classList.remove('locked');
      if (f === 'play') { music(); pc.classList.toggle('playing'); }
      else if (f === 'next' || f === 'prev') { tr = (tr + (f === 'next' ? 1 : tracks.length - 1)) % tracks.length; music(); pc.classList.add('playing'); track(); }
      else if (f === 'mic') pc.classList.toggle('muted', k.classList.contains('bad'));
      else if (f === 'lock') pc.classList.toggle('locked');
      else if (f === 'web' || f === 'code' || f === 'files') win(f);
      else if (f === 'desk') $$('.win', pc).forEach(w => w.classList.remove('open'));
      else if (f === 'night') pc.classList.toggle('night');
      else if (f === 'shot') { pc.classList.remove('shot'); pc.offsetWidth; pc.classList.add('shot'); clearTimeout(shotT); shotT = setTimeout(() => pc.classList.remove('shot'), 2600); }
      else if (f === 'rec') { const r = k.classList.contains('rec'); pc.classList.toggle('recording', r); clearInterval(recT); let s = 0; const e = $('.rec-t', pc); e.textContent = '00:00'; if (r) recT = setInterval(() => { e.textContent = mmss(++s); }, 1000); }
      else if (f === 'vol') { const o = $('.osd', pc); o.style.setProperty('--p', v / 100); $('b', o).textContent = Math.round(v); pc.classList.add('osd-on'); clearTimeout(osdT); osdT = setTimeout(() => pc.classList.remove('osd-on'), 1500); }
    };
    const P = phone(host, 'home', fx);

    // a short self-playing tour until the visitor takes over
    const tour = [['next'], ['vol', 82], ['code'], ['night'], ['vol', 20], ['files'], ['rec'], ['web'], ['shot'], ['rec'], ['night']];
    let n = 0, timer, seen = true, mine = false;
    const glide = to => { const inp = $('input', P.el), from = +inp.value, t0 = performance.now(); (function f(t) { if (mine) return; const q = Math.min(1, (t - t0) / 700), z = 1 - (1 - q) ** 3; P.set(Math.round(from + (to - from) * z)); if (q < 1) requestAnimationFrame(f); })(t0); };
    const step = () => { if (seen && !document.hidden) { const [f, v] = tour[n++ % tour.length]; f === 'vol' ? glide(v) : P.press(f); } };
    const stop = () => { mine = true; clearInterval(timer); document.body.classList.add('mine'); };
    if (!calm.matches) timer = setInterval(step, 1900); 
    P.el.addEventListener('pointerdown', stop, { once: true }); P.el.addEventListener('keydown', stop, { once: true });
    const st = $('#tourStop'); if (st) st.onclick = stop;
    new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(host);
  }

  // ---------------------------------------------------------------- one deck per job
  const useHost = $('#usePhone'), tabs = $$('#useTabs button');
  if (useHost) {
    const show = (k, focus) => {
      tabs.forEach(t => { const on = t.dataset.k === k; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); });
      $$('.use-text').forEach(x => { x.hidden = x.dataset.k !== k; });
      phone(useHost, k); useHost.classList.remove('in'); useHost.offsetWidth; useHost.classList.add('in');
    };
    tabs.forEach((t, i) => {
      t.onclick = () => show(t.dataset.k);
      t.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const s = document.dir === 'rtl' ? -d : d; show(tabs[(i + s + tabs.length) % tabs.length].dataset.k, true); };
    });
    show('stream');
  }

  // ---------------------------------------------------------------- touchpad
  const pad = $('#pad'), scr = $('#padScreen'), cur = $('#cursor');
  if (pad) {
    let x = .5, y = .5, last = null, moved = 0, typed = 0;
    const put = () => { cur.style.left = x * 100 + '%'; cur.style.top = y * 100 + '%'; };
    const over = () => { const c = cur.getBoundingClientRect(); return $$('.tile', scr).find(t => { const r = t.getBoundingClientRect(); return c.left >= r.left && c.left <= r.right && c.top >= r.top && c.top <= r.bottom; }); };
    const hover = () => { const o = over(); $$('.tile', scr).forEach(t => t.classList.toggle('hov', t === o)); };
    const click = () => { const o = over(); cur.classList.remove('click'); cur.offsetWidth; cur.classList.add('click'); if (o) o.classList.toggle('sel'); };
    pad.onpointerdown = e => { last = [e.clientX, e.clientY]; moved = 0; pad.setPointerCapture(e.pointerId); pad.classList.add('touch'); };
    pad.onpointermove = e => {
      const r = pad.getBoundingClientRect(); pad.style.setProperty('--x', e.clientX - r.left + 'px'); pad.style.setProperty('--y', e.clientY - r.top + 'px');
      if (!last) return; const dx = e.clientX - last[0], dy = e.clientY - last[1], s = scr.getBoundingClientRect(); last = [e.clientX, e.clientY]; moved += Math.abs(dx) + Math.abs(dy);
      x = Math.max(.01, Math.min(.97, x + dx * 1.5 / s.width)); y = Math.max(.02, Math.min(.95, y + dy * 1.5 / s.height)); put(); hover();
    };
    pad.onpointerup = () => { if (last && moved < 6) click(); last = null; pad.classList.remove('touch'); }; pad.onpointercancel = () => { last = null; pad.classList.remove('touch'); };
    pad.onkeydown = e => { const d = { ArrowLeft: [-.04, 0], ArrowRight: [.04, 0], ArrowUp: [0, -.06], ArrowDown: [0, .06] }[e.key]; if (d) { e.preventDefault(); x = Math.max(.01, Math.min(.97, x + d[0])); y = Math.max(.02, Math.min(.95, y + d[1])); put(); hover(); } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); click(); } };
    put();
  }

  // ---------------------------------------------------------------- looks
  const lookHost = $('#lookPhone');
  if (lookHost) {
    const L = phone(lookHost, 'couch');
    $$('#looks button').forEach(b => { b.onclick = () => { $$('#looks button').forEach(x => x.setAttribute('aria-pressed', x === b)); L.scr.style.backgroundImage = `url(/img/bg/${b.dataset.bg}.webp)`; }; });
    $$('#finish button').forEach(b => { b.onclick = () => { $$('#finish button').forEach(x => x.setAttribute('aria-pressed', x === b)); L.grid.dataset.finish = b.dataset.f; }; });
    const r = $('#round'); r.oninput = () => { L.grid.style.setProperty('--r', r.value / 10 + 'cqw'); r.style.setProperty('--p', (r.value - r.min) / (r.max - r.min)); }; r.oninput();
  }

  // ---------------------------------------------------------------- rows of buttons
  const ROWS = [
    [['volume', 'App volume', 'صوت كل برنامج', '#2563eb'], ['record', 'Record in OBS', 'تسجيل في OBS', '#be123c'], ['scene', 'Switch scene', 'تبديل المشهد', '#4338ca'], ['keyboard', 'Any shortcut', 'أي اختصار', '#0e7490'], ['globe', 'Open a site', 'فتح موقع', '#0369a1'], ['cpu', 'CPU 12%', 'المعالج 12%', '#334155'], ['mic_off', 'Mute the mic', 'كتم المايك', '#be123c'], ['folder', 'Open a folder', 'فتح مجلد', '#0f766e'], ['touchpad', 'Touchpad', 'ماوس باد', '#6d28d9']],
    [['bolt', 'Run a macro', 'تشغيل ماكرو', '#b45309'], ['file', 'Type ready text', 'كتابة نص جاهز', '#0f766e'], ['terminal', 'Run a script', 'تشغيل سكربت', '#334155'], ['sleep', 'Sleep the PC', 'سكون الحاسوب', '#4338ca'], ['clock2', 'Every day at 9:00', 'كل يوم 9:00', '#0369a1'], ['link', 'Send a webhook', 'إرسال Webhook', '#7c3aed'], ['screenshot', 'Screenshot', 'لقطة شاشة', '#b45309'], ['memory', 'RAM 41%', 'الذاكرة 41%', '#334155'], ['live', 'Go live', 'بدء البث', '#be123c']],
  ];
  $$('.row').forEach((r, i) => {
    const one = ROWS[i].map(([ic, en, ar, c]) => `<li style="--c:${c}">${svg(ic)}${two(en, ar)}</li>`).join('');
    r.innerHTML = `<ul>${one}</ul><ul aria-hidden="true">${one}</ul>`;
  });

  // sections ease in once; without JS or with reduced motion they are simply there
  if (!calm.matches && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.rise').forEach(e => { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add('wait'); io.observe(e); } });
  }
})();
