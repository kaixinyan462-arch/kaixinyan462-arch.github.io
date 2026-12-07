(() => {
  if (location.origin !== 'https://kaixinyan462-arch.github.io') return;
  const endpoint = 'https://script.google.com/macros/s/AKfycbznkZCPtKN8wuO2mtkbHcmmDFT9725gjXBL3kERP102aTdSh5lWpkK3cM3VJzcOFP5G/exec';
  function excluded() {
    if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return true;
    try { return localStorage.getItem('kaixin-analytics-consent') === 'decline'; }
    catch { return false; }
  }
  for (const name of ['_ga', '_ga_YQ070LMLL7']) {
    document.cookie = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax';
  }
  const display = document.getElementById('site-views');
  const options = { credentials: 'omit', referrerPolicy: 'no-referrer' };
  let total = null;
  let unavailable = false;

  async function showResponse(response) {
    if (!response.ok) throw new Error('Counter unavailable');
    const data = await response.json();
    if (!Number.isSafeInteger(data.total) || data.total < 0) throw new Error('Invalid total');
    total = Math.max(total || 0, data.total);
    render();
  }
  async function readOnly() {
    try {
      await showResponse(await fetch(endpoint, { ...options, cache: 'no-store' }));
    } catch {
      unavailable = true;
      render();
    }
  }

  let counted = false;
  function count() {
    if (document.prerendering) return;
    if (excluded()) {
      if (display) readOnly();
      return;
    }
    if (counted) return;
    counted = true;
    const request = fetch(endpoint, { ...options, method: 'POST', body: 'page-open-v1',
      mode: display ? 'cors' : 'no-cors', keepalive: true });
    // A failed response may follow a successful write. Never repeat the POST.
    if (display) request.then(showResponse).catch(readOnly);
    else request.catch(() => {});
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
