(() => {
  if (location.origin !== 'https://kaixinyan462-arch.github.io') return;
  const api = 'https://abacus.jasoncameron.dev/';
  const counter = 'kaixinyan462-arch.github.io/site-opens-dec2026';
  function excluded() {
    if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return true;
    try { return localStorage.getItem('kaixin-analytics-consent') === 'decline'; }
    catch { return false; }
  }
  const display = document.getElementById('site-views');
  let total = null;
  let unavailable = false;

  async function request(action) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(api + action + '/' + counter, {
        credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store',
        keepalive: action === 'hit', signal: controller.signal
      });
      if (!response.ok) throw new Error('Counter unavailable');
      const { value } = await response.json();
      if (!Number.isSafeInteger(value) || value < 0) throw new Error('Invalid total');
      total = Math.max(total || 0, value);
      unavailable = false;
      render();
    } finally {
      clearTimeout(timer);
    }
  }

  let counted = false;
  async function count() {
    if (document.prerendering) return;
    if (counted) return;
    counted = true;
    if (!excluded()) {
      try { await request('hit'); return; } catch {}
    }
    // A failed hit may already have incremented. Only retry with a read.
    if (display) {
      try { await request('get'); }
      catch { unavailable = true; render(); }
    }
  }
  document.addEventListener('prerenderingchange', count, { once: true });
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      counted = false;
      render();
      count();
    }
  });

  function render() {
    if (!display) return;
    const zh = document.documentElement.lang.startsWith('zh');
    display.hidden = false;
    display.querySelector('span').textContent = zh ? '全站累计浏览次数' : 'Total site views';
    display.querySelector('strong').textContent = total !== null ? total.toLocaleString(zh ? 'zh-CN' : 'en-US') :
      unavailable ? (zh ? '暂不可用' : 'Unavailable') : (zh ? '加载中' : 'Loading');
  }
  document.addEventListener('site-language-change', render);
  render();
  count();
})();
