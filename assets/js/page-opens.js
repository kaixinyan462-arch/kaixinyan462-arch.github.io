(() => {
  if (location.origin !== 'https://kaixinyan462-arch.github.io') return;
  const endpoint = 'https://script.google.com/macros/s/AKfycbznkZCPtKN8wuO2mtkbHcmmDFT9725gjXBL3kERP102aTdSh5lWpkK3cM3VJzcOFP5G/exec';
  const preference = 'kaixin-analytics-consent';
  let excluded = false;
  try { excluded = localStorage.getItem(preference) === 'decline'; } catch {}
  for (const name of ['_ga', '_ga_YQ070LMLL7']) {
    document.cookie = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax';
  }
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;

  let counted = false;
  function count() {
    if (excluded || counted || document.prerendering) return;
    counted = true;
    // No URL, identifier, referrer, cookies or retry that might double-count.
    fetch(endpoint, { method: 'POST', body: 'page-open-v1', credentials: 'omit',
      mode: 'no-cors', redirect: 'follow', referrerPolicy: 'no-referrer', keepalive: true
    }).catch(() => {});
  }
  document.addEventListener('prerenderingchange', count, { once: true });
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      try { excluded = localStorage.getItem(preference) === 'decline'; } catch {}
      counted = false;
      render();
      count();
    }
  });

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'analytics-settings';
  function render() {
    const zh = document.documentElement.lang.startsWith('zh');
    button.textContent = excluded ? (zh ? '将我的浏览计入总数' : 'Include my page views') :
      (zh ? '不统计我的浏览' : 'Exclude my page views');
  }
  button.addEventListener('click', () => {
    excluded = !excluded;
    try {
      if (excluded) localStorage.setItem(preference, 'decline');
      else localStorage.removeItem(preference);
    } catch {}
    render();
    count();
  });
  window.addEventListener('storage', event => {
    if (event.key === preference || event.key === null) {
      excluded = event.newValue === 'decline';
      render();
    }
  });
  document.querySelector('.footer-inner')?.append(button);
  document.addEventListener('site-language-change', render);
  render();
  count();
})();
