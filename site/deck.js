/* The demo: a simulated phone deck and a simulated PC that answers it. Nothing here talks to a real computer. */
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
        k = document.createElement('button'); k.type = 'button'; k.className = 'k' + (sel ? ' on' : ''); k.style.setProperty('--c', col); k.dataset.ic = ic; k._n = two(en, ar);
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

  // ---------------------------------------------------------------- the simulated PC answers the simulated phone
  const pc = $('#pc'), host = $('#heroPhone');
  if (pc && host) {
    const tracks = [['Night Drive', 'قيادة ليلية'], ['Paper Planes', 'طائرات ورقية'], ['Slow Orbit', 'مدار هادئ']]; let tr = 0, osdT, recT, shotT, didT;
    const say = $('#demoSay');
    const win = n => { $$('.win', pc).forEach(w => w.classList.toggle('open', w.dataset.w === n && !w.classList.contains('open'))); };
    const track = () => { $('.track', pc).innerHTML = two(...tracks[tr]); $('.bar', pc).style.animation = 'none'; $('.bar', pc).offsetWidth; $('.bar', pc).style.animation = ''; };
    const music = () => { $('.win[data-w=music]', pc).classList.add('open'); };
    // what a press did, said on the PC in the button's own words
    const did = k => { const e = $('.did', pc); e.innerHTML = svg(k.dataset.ic) + `<span>${k._n}</span>`; pc.classList.remove('osd-on', 'shot'); pc.classList.add('did-on'); say.textContent = k.innerText; clearTimeout(didT); didT = setTimeout(() => pc.classList.remove('did-on'), 1500); };
    track();
    const fx = (f, k, v) => {
      $$('.call', host).forEach(x => x.classList.remove('call'));
      if (f !== 'lock') pc.classList.remove('locked');
      if (f === 'play') { music(); pc.classList.toggle('playing'); }
      else if (f === 'next' || f === 'prev') { tr = (tr + (f === 'next' ? 1 : tracks.length - 1)) % tracks.length; music(); pc.classList.add('playing'); track(); }
      else if (f === 'mic') pc.classList.toggle('muted', k.classList.contains('bad'));
      else if (f === 'lock') pc.classList.toggle('locked');
      else if (f === 'web' || f === 'code' || f === 'files') win(f);
      else if (f === 'desk') $$('.win', pc).forEach(w => w.classList.remove('open'));
      else if (f === 'night') pc.classList.toggle('night');
      else if (f === 'shot') { pc.classList.remove('shot', 'did-on'); pc.offsetWidth; pc.classList.add('shot'); clearTimeout(shotT); shotT = setTimeout(() => pc.classList.remove('shot'), 2600); }
      else if (f === 'rec') { const r = k.classList.contains('rec'); pc.classList.toggle('recording', r); clearInterval(recT); let s = 0; const e = $('.rec-t', pc); e.textContent = '00:00'; if (r) recT = setInterval(() => { e.textContent = mmss(++s); }, 1000); }
      else if (f === 'vol') { const o = $('.osd', pc); o.style.setProperty('--p', v / 100); $('b', o).textContent = Math.round(v); pc.classList.remove('did-on'); pc.classList.add('osd-on'); clearTimeout(osdT); osdT = setTimeout(() => pc.classList.remove('osd-on'), 1500); }
      else did(k);
    };
    const tabs = $$('#useTabs button'), looks = $$('#looks button'), fin = $$('#finish button'), rnd = $('#round');
    const mark = (all, b) => all.forEach(x => x.setAttribute('aria-pressed', x === b));
    let P, finish = 'glass';
    const corner = () => { P.grid.style.setProperty('--r', `calc(${rnd.value / 10}cqw * var(--rk, 1))`); rnd.style.setProperty('--p', rnd.value / rnd.max); };
    const show = k => {
      clearInterval(recT); clearTimeout(didT); pc.className = 'pc'; P = phone(host, k, fx); P.el.classList.add('in');
      mark(tabs, tabs.find(t => t.dataset.k === k)); mark(looks, looks.find(b => b.dataset.bg === DECKS[k].bg)); P.grid.dataset.finish = finish; corner();
    };
    tabs.forEach(t => { t.onclick = () => show(t.dataset.k); });
    looks.forEach(b => { b.onclick = () => { mark(looks, b); P.scr.style.backgroundImage = `url(/img/bg/${b.dataset.bg}.webp)`; }; });
    fin.forEach(b => { b.onclick = () => { mark(fin, b); P.grid.dataset.finish = finish = b.dataset.f; }; });
    rnd.oninput = corner;
    show('home'); P.by.code.classList.add('call');   // one button glows until the first press
  }

  // ---------------------------------------------------------------- showcase: the capture follows the text
  const scenes = $$('.scene'), layers = $$('.layer'), glows = $$('.glow i');
  if (scenes.length) {
    const to = n => [scenes, layers, glows].forEach(a => a.forEach((e, i) => e.classList.toggle('on', i === n)));
    to(0);
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) to(+e.target.dataset.scene); }), { rootMargin: '-49% 0px -49% 0px' });
    scenes.forEach(s => io.observe(s));
  }

  // ---------------------------------------------------------------- motion: one easing in, a little drift while scrolling
  if (!calm.matches && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.rise').forEach(e => { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add('wait'); io.observe(e); } });

    const near = new Set(), small = matchMedia('(max-width: 700px)'); let due = 0;
    const vis = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? near.add(e.target) : near.delete(e.target)); ask(); }, { rootMargin: '120px' });
    const draw = () => {
      due = 0; const k = small.matches ? 0 : 1;
      const at = [...near].map(e => { const r = e.parentElement.getBoundingClientRect(); return [e, (r.top + r.height / 2 - innerHeight / 2) / innerHeight]; });   // read first, then write
      at.forEach(([e, p]) => { e.style.translate = k ? `0 ${(Math.max(-1, Math.min(1, p)) * e.dataset.drift).toFixed(1)}px` : ''; });
    };
    const ask = () => { due = due || requestAnimationFrame(draw); };
    $$('[data-drift]').forEach(e => vis.observe(e)); addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
  }
})();
