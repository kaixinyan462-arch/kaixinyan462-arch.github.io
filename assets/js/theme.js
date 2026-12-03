(function () {
  var root = document.documentElement;
  var toggle = document.getElementById('theme-toggle');

  function applyTheme(theme, persist) {
    var next = theme === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    if (toggle) {
      var isDark = next === 'dark';
      toggle.setAttribute('aria-pressed', String(isDark));
      toggle.setAttribute(
        'aria-label',
        isDark ? 'Switch to light theme' : 'Switch to dark theme'
      );
      toggle.setAttribute(
        'title',
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
    if (persist) {
      try {
        localStorage.setItem('theme', next);
      } catch (e) {}
    }
  }

  // Sync initial button accessibility state with anti-FOUC theme attribute
  applyTheme(root.getAttribute('data-theme') || 'light', false);

  if (toggle) {
    toggle.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });
  }

  // Publications category filter (progressive enhancement)
  var filterButtons = document.querySelectorAll('[data-pub-filter]');
  var sections = document.querySelectorAll('[data-pub-section]');
  if (filterButtons.length && sections.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-pub-filter');
        filterButtons.forEach(function (other) {
          other.setAttribute('aria-pressed', String(other === btn));
        });
        sections.forEach(function (sec) {
          var kind = sec.getAttribute('data-pub-section');
          sec.hidden = target !== 'all' && kind !== target;
        });
      });
    });
  }
})();
