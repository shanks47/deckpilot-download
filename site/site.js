// The Freemius checkout for DeckPilot Pro (one-time, 3 PCs).
const BUY_URL = 'https://checkout.freemius.com/app/49923/plan/88369/licenses/3/';
const PRICE = '$6.99';

(() => {
  const html = document.documentElement;
  const read = () => { try { return localStorage.dp_site_lang; } catch (e) { return null; } };
  const setLang = l => { html.lang = l; html.dir = l === 'ar' ? 'rtl' : 'ltr'; try { localStorage.dp_site_lang = l; } catch (e) { } };
  setLang(read() || ((navigator.language || '').toLowerCase().startsWith('ar') ? 'ar' : 'en'));
  const btn = document.getElementById('lang');
  if (btn) btn.onclick = () => setLang(html.lang === 'ar' ? 'en' : 'ar');

  const yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();
  const price = document.getElementById('price'); if (price) price.textContent = PRICE;
  const buy = document.getElementById('buy'); if (buy) buy.href = BUY_URL;

  // ---- phone menu
  const mb = document.getElementById('menuBtn'), menu = document.getElementById('menu');
  if (mb) {
    const open = on => { menu.hidden = !on; mb.setAttribute('aria-expanded', on); };
    mb.onclick = () => open(menu.hidden);
    menu.onclick = e => { if (e.target.closest('a')) open(false); };
    addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { open(false); mb.focus(); } });
    addEventListener('pointerdown', e => { if (!menu.hidden && !e.target.closest('.nav')) open(false); });
    matchMedia('(min-width: 821px)').addEventListener('change', e => { if (e.matches) open(false); });
  }

  // ---- the section being read is lit in the bar
  const marks = [...document.querySelectorAll('.links a[href^="#"]')];
  if (marks.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { const a = marks.find(m => m.hash === '#' + e.target.id); if (a) { a.classList.toggle('here', e.isIntersecting); e.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); } }), { rootMargin: '-45% 0px -50% 0px' });
    marks.forEach(m => { const s = document.querySelector(m.hash); if (s) io.observe(s); });
  }

  // ---- liquid glass: the rim of the bar bends what is behind it.
  // Only Chromium can run an SVG filter on a backdrop; everywhere else the plain CSS glass stays.
  const bar = document.querySelector('.lens');
  if (bar && navigator.userAgentData && matchMedia('(hover: hover) and (min-width: 821px)').matches && !matchMedia('(prefers-reduced-transparency: reduce)').matches) {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('aria-hidden', 'true'); svg.style.cssText = 'position:absolute;width:0;height:0'; document.body.append(svg);
    const grind = () => {
      const w = Math.round(bar.offsetWidth), h = Math.round(bar.offsetHeight), r = h / 2, rim = h * .42, c = document.createElement('canvas');
      c.width = w; c.height = h; const g = c.getContext('2d'), px = g.createImageData(w, h);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const cx = Math.max(r, Math.min(w - r, x + .5)), dx = x + .5 - cx, dy = y + .5 - r, d = Math.hypot(dx, dy) || 1;
        const t = Math.max(0, 1 - (r - d) / rim), f = t * t * t, i = (y * w + x) * 4;   // 0 inside, 1 at the edge
        px.data[i] = 128 - dx / d * f * 127; px.data[i + 1] = 128 - dy / d * f * 127; px.data[i + 2] = 128; px.data[i + 3] = 255;
      }
      g.putImageData(px, 0, 0);
      svg.innerHTML = `<filter id="lens" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" result="m"/><feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b"/><feDisplacementMap in="b" in2="m" scale="54" xChannelSelector="R" yChannelSelector="G"/></filter>`;
      bar.style.backdropFilter = 'url(#lens) saturate(1.6) brightness(.62)';
    };
    grind(); let t; new ResizeObserver(() => { clearTimeout(t); t = setTimeout(grind, 150); }).observe(bar);
  }

  // the latest installer, straight from the GitHub release
  const dl = document.querySelectorAll('[data-dl]'), ver = document.getElementById('dlVer');
  if (dl.length) fetch('https://api.github.com/repos/shanks47/deckpilot-download/releases/latest')
    .then(r => r.ok ? r.json() : null)
    .then(r => {
      const exe = r && (r.assets || []).find(a => /\.exe$/i.test(a.name));
      if (!exe) return;
      dl.forEach(a => { a.href = exe.browser_download_url; });
      if (ver) { const b = document.createElement('bdi'); b.textContent = `${r.tag_name.replace(/^v/, '')} · ${(exe.size / 1048576).toFixed(0)} MB`; ver.append(' · ', b); }
    }).catch(() => { });
})();
