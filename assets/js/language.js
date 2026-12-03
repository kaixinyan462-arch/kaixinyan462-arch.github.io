(() => {
  const root = document.documentElement;
  const button = document.getElementById('language-toggle');
  const key = 'kaixin-site-language';
  const words = new Map(Object.entries({
    'Home': '首页', 'Publications': '论文', 'Talks': '学术报告', 'CV': '简历',
    'Dark': '深色', 'Light': '浅色', 'Google Scholar': '谷歌学术', 'Google Scholar ↗': '谷歌学术 ↗',
    'Primary': '主导航', 'Research interests': '研究方向', 'Presentation list': '报告列表',
    'Filter publications by category': '按类别筛选论文',
    'Kaixin Yan': '闫凯昕', '闫凯昕': 'Kaixin Yan',
    'Kaixin Yan | Academic Homepage': '闫凯昕｜学术主页',
    'Publications | Kaixin Yan': '论文｜闫凯昕', 'Talks | Kaixin Yan': '学术报告｜闫凯昕',
    'Academic CV | Kaixin Yan': '学术简历｜闫凯昕', '404 - Page Not Found | Kaixin Yan': '404 页面未找到｜闫凯昕',
    'Xi’an Jiaotong University · School of Mathematics and Statistics': '西安交通大学数学与统计学院',
    'Assistant Professor': '助理教授',
    'I am an assistant professor at Xi’an Jiaotong University. My research interests lie in stochastic control and its applications in actuarial science and mathematical finance.':
      '我现任西安交通大学数学与统计学院助理教授，主要研究随机控制及其在保险精算和金融数学中的应用。',
    'Stochastic Control': '随机控制', 'Actuarial Science': '精算科学',
    'Mathematical Finance': '金融数学', 'Reinforcement Learning': '强化学习',
    'Academic Background': '学术经历', 'Education and international research visits': '教育背景与学术访问经历',
    'Curriculum Vitae →': '查看学术简历 →', 'Education': '教育经历', 'Research Visits': '访问经历',
    'Xiamen University': '厦门大学', 'Shandong University': '山东大学',
    'The Chinese University of Hong Kong': '香港中文大学', 'École Polytechnique': '巴黎综合理工学院',
    'The Hong Kong Polytechnic University': '香港理工大学',
    'Ph.D. in Statistics': '统计学博士', 'B.Sc. in Statistics': '统计学学士',
    'Supervisor: Wenyuan Wang': '导师：王文元', 'Research visit': '学术访问',
    'Visiting student': '访问学生', 'Host: Zijia Wang': '合作导师：Zijia Wang',
    'Host: Huyên Pham': '合作导师：Huyên Pham', 'Host: Xiang Yu': '合作导师：Xiang Yu',
    'Centre de Mathématiques Appliquées': '应用数学中心', 'Department of Applied Mathematics': '应用数学系',
    'Sep. 2020 – Jun. 2026': '2020年9月 至 2026年6月', 'Sep. 2016 – Jun. 2020': '2016年9月 至 2020年6月',
    'Jul. 2026 – Nov. 2026': '2026年7月 至 2026年11月', 'Nov. 2024 – Apr. 2026': '2024年11月 至 2026年4月',
    'Jul. 2023 – Oct. 2024': '2023年7月 至 2024年10月',
    'Selected Publications': '代表性论文',
    'Representative work in stochastic control, actuarial science, and mathematical finance': '随机控制、保险精算与金融数学方向的代表作',
    'All publications →': '全部论文 →', 'Current Preprint': '近期预印本',
    'Recent working paper on distributionally robust reinforcement learning': '关于分布鲁棒强化学习的近期研究',
    'All preprints →': '全部预印本 →',
    'Journal articles and preprints in stochastic control, actuarial science, mathematical finance, and reinforcement learning.':
      '这里收录了我在随机控制、保险精算、金融数学和强化学习方向的期刊论文与预印本。',
    'All': '全部', 'Journal Articles': '期刊论文', 'Preprints': '预印本', 'Selected': '代表作', 'Preprint': '预印本',
    'Paper ↗': '论文原文 ↗', 'Slides': '报告幻灯片', 'Slides (PDF)': '报告幻灯片（PDF）',
    'Selected conference presentations and invited research seminar talks, with slide decks where available.':
      '这里列出了部分会议报告和受邀学术报告，并附上可供查阅的幻灯片。',
    '22 Nov 2026': '2026年11月22日', '5–6 Jul 2026': '2026年7月5日至6日', '6 Jun 2025': '2025年6月6日',
    'Conference': '会议报告', 'Invited Talk': '受邀报告',
    'The 4th Conference on Financial Mathematics, Financial Engineering, and Actuarial Science': '第四届金融数学、金融工程与精算科学会议',
    'The Fourth International Conference on Actuarial Science, Quantitative Finance, and Risk Management': '第四届精算科学、数量金融与风险管理国际会议',
    'Central University of Finance and Economics': '中央财经大学',
    'Séminaire Bachelier Paris · École Polytechnique': '巴黎巴舍利耶研讨会 · 巴黎综合理工学院',
    'Slide 01 · Title & Overview': '第 1 页 · 报告封面', 'Slide 26 · Optimal Sample Paths': '第 26 页 · 最优策略下的样本路径',
    "Title slide of De Finetti's Problem presentation": 'De Finetti 分红问题报告封面',
    'Sample paths under the optimal two-barrier impulse strategy': '最优双障碍脉冲策略下的样本路径',
    'Assistant Professor · School of Mathematics and Statistics, Xi’an Jiaotong University': '西安交通大学数学与统计学院 · 助理教授',
    'Print / Save PDF': '打印 / 保存为 PDF', 'Current Appointment': '现任职务',
    'School of Mathematics and Statistics, Xi’an Jiaotong University': '西安交通大学数学与统计学院',
    'Email:': '邮箱：', 'Education & Research Visits': '教育与访问经历', 'Research Interests': '研究方向',
    'Complete publication record and seminar talks are listed on dedicated pages': '完整论文目录和学术报告请见相应页面。',
    'Talks →': '学术报告 →', 'Kaixin Yan · Xi’an Jiaotong University': '闫凯昕 · 西安交通大学',
    'Last updated: Dec 2026 · Based on': '最近更新：2026年12月 · 网页模板：',
    'ERROR 404': '错误 404', 'Page not found': '未找到页面',
    'The requested page could not be found on this site.': '本站没有这个页面，请检查网址或返回首页。',
    '← Return to Home': '← 返回首页'
  }));

  function translate(text) {
    const value = text.trim();
    const count = /^(\d+) papers$/.exec(value);
    const earlier = /^Earlier version \((\d{4})\) ↗$/.exec(value);
    const translation = words.get(value) ?? (count ? count[1] + ' 篇' : earlier ? earlier[1] + ' 年版本 ↗' : null);
    return translation === null ? text : text.replace(value, translation);
  }

  // Only translate interface copy; never rewrite a bibliographic field or a figure.
  const originals = [];
  const exempt = 'script,style,svg,#language-toggle,.pub-title,.pub-authors,.pub-abstract,.pub-venue,.pub-post,.pub-plate,.talk-title';
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const n = walker.currentNode;
    if (n.parentElement.closest(exempt)) continue;
    const zh = translate(n.data);
    if (zh !== n.data) originals.push({ node: n, en: n.data, zh });
  }
  const attributes = [];
  document.querySelectorAll('[aria-label],[alt]').forEach(el => {
    if (el.closest(exempt) || el.id === 'theme-toggle') return;
    for (const attr of ['aria-label', 'alt']) {
      const en = el.getAttribute(attr);
      if (en && translate(en) !== en) attributes.push({ el, attr, en, zh: translate(en) });
    }
  });
  const links = [...document.querySelectorAll('a[href]')].map(el => ({ el, href: el.getAttribute('href') }))
    .filter(({ href }) => /^\/(?:$|(?:index|publications|talks|cv)\.html(?:[?#]|$))/.test(href));
  const originalTitle = document.title;

  function preference() {
    const query = new URL(location.href).searchParams.get('lang');
    if (query === 'zh' || query === 'en') {
      try { localStorage.setItem(key, query); } catch {}
      return query;
    }
    try { return localStorage.getItem(key) === 'zh' ? 'zh' : 'en'; } catch { return 'en'; }
  }

  function render(lang) {
    const chinese = lang === 'zh';
    root.lang = chinese ? 'zh-CN' : 'en';
    for (const part of originals) part.node.data = part[lang];
    for (const part of attributes) part.el.setAttribute(part.attr, part[lang]);
    document.querySelectorAll('.hero-name-zh,.site-brand-zh').forEach(el => { el.lang = chinese ? 'en' : 'zh'; });
    document.querySelectorAll('.pub-title,.pub-authors,.pub-abstract,.pub-venue,.pub-plate,.talk-title').forEach(el => { el.lang = 'en'; });
    document.title = chinese ? translate(originalTitle) : originalTitle;
    button.lang = chinese ? 'en' : 'zh-CN';
    button.textContent = chinese ? 'English' : '中文';
    button.title = chinese ? 'Switch to English' : '切换到中文';
    button.setAttribute('aria-label', button.title);
    button.hidden = false;
    for (const { el, href } of links) {
      const url = new URL(href, location.origin);
      url.searchParams.set('lang', 'zh');
      el.setAttribute('href', chinese ? url.pathname + url.search + url.hash : href);
    }
    document.dispatchEvent(new Event('site-language-change'));
  }

  button.addEventListener('click', () => {
    const next = root.lang === 'en' ? 'zh' : 'en';
    const url = new URL(location.href);
    url.searchParams.set('lang', next);
    history.replaceState(history.state, '', url);
    try { localStorage.setItem(key, next); } catch {}
    render(next);
  });
  render(preference());
  window.addEventListener('pageshow', e => { if (e.persisted) render(preference()); });
})();
