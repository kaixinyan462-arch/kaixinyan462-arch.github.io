(() => {
  if (location.origin !== 'https://kaixinyan462-arch.github.io') return;
  const id = 'G-YQ070LMLL7';
  const key = 'kaixin-analytics-consent';
  const main = document.querySelector('.site-main');
  const footer = document.querySelector('.footer-inner');
  const path = location.pathname.replace(/^\/index(?:\.html)?$/, '/')
    .replace(/^\/(cv|talks|publications)\/?$/, '/$1.html');
  const titles = { '/': 'Home', '/publications.html': 'Publications', '/talks.html': 'Talks', '/cv.html': 'CV' };
  if (!main || !footer || !Object.hasOwn(titles, path)) return;

  function saved() {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  let choice = saved();
  let started = false;
  function start() {
    if (started || choice !== 'allow') return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied' });
    gtag('js', new Date());
    gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_domain: 'none', page_title: titles[path], page_location: location.origin + path,
      page_referrer: document.referrer ? new URL(document.referrer).origin : '' });
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'origin';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }
  function stop() {
    window['ga-disable-' + id] = true;
    for (const name of ['_ga', '_ga_' + id.slice(2)]) {
      document.cookie = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax';
    }
    if (started) location.reload();
  }
  const panel = document.createElement('section');
  panel.id = 'analytics-consent';
  panel.className = 'site-container analytics-notice';
  panel.innerHTML = '<p></p><div class="analytics-actions"><button type="button"></button><button type="button"></button></div>';
  const [yes, no] = panel.querySelectorAll('button');
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'analytics-settings';
  settings.setAttribute('aria-controls', panel.id);
  footer.append(settings);
  main.prepend(panel);
  let editing = false;

  function render() {
    const zh = document.documentElement.lang.startsWith('zh');
    settings.textContent = zh ? '访问统计偏好' : 'Analytics preferences';
    panel.setAttribute('aria-label', settings.textContent);
    const status = choice === 'allow' ? (zh ? '已允许。' : 'Currently allowed. ') :
      choice === 'decline' ? (zh ? '已拒绝。' : 'Currently declined. ') : '';
    panel.querySelector('p').textContent = status + (zh ?
      '是否允许本站使用 Google Analytics 的 Cookie 统计页面访问量？' :
      'Allow Google Analytics cookies to count visits to this site?');
    yes.textContent = zh ? '允许' : 'Allow';
    no.textContent = zh ? '拒绝' : 'Decline';
    panel.hidden = !editing && (choice === 'allow' || choice === 'decline');
    settings.setAttribute('aria-expanded', String(!panel.hidden));
  }
  settings.onclick = () => {
    footer.after(panel);
    editing = true;
    render();
    yes.focus();
  };
  function apply(value) {
    choice = value;
    editing = false;
    render();
    if (choice === 'allow') {
      window['ga-disable-' + id] = false;
      start();
    } else { stop(); }
  }
  function choose(value) {
    try { localStorage.setItem(key, value); } catch {}
    const fromFooter = editing;
    apply(value);
    if (fromFooter) settings.focus();
  }
  yes.onclick = () => choose('allow');
  no.onclick = () => choose('decline');
  document.addEventListener('site-language-change', render);
  window.addEventListener('storage', e => { if (e.key === key || e.key === null) apply(saved()); });
  window.addEventListener('pageshow', e => { if (e.persisted) apply(saved()); });
  render();
  start();
})();
