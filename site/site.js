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

  const nav = document.querySelector('.nav');
  const stuck = () => nav.classList.toggle('stuck', scrollY > 10); addEventListener('scroll', stuck, { passive: true }); stuck();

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
