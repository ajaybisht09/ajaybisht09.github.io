'use strict';
window.ASB = window.ASB || {};
ASB.theme = {
  resolve(saved, prefersLight) {
    return saved === 'dark' || saved === 'light' ? saved : (prefersLight ? 'light' : 'dark');
  },
  toggle(current) { return current === 'dark' ? 'light' : 'dark'; },
  init(app) {
    const button = document.getElementById('theme-toggle');
    const root = document.documentElement;
    if (!button) return;
    const preference = matchMedia('(prefers-color-scheme: light)');
    let saved = '';
    try { saved = localStorage.getItem('asb-theme'); } catch (_) {}
    const apply = (theme) => {
      root.dataset.theme = theme;
      const next = this.toggle(theme);
      button.setAttribute('aria-label', 'Switch to ' + next + ' theme');
      button.title = 'Switch to ' + next + ' theme';
      button.replaceChildren(app.icon(theme === 'dark' ? 'sun' : 'moon'));
    };
    apply(this.resolve(saved, preference.matches));
    button.addEventListener('click', () => {
      saved = this.toggle(root.dataset.theme);
      apply(saved);
      try { localStorage.setItem('asb-theme', saved); } catch (_) {}
    });
    preference.addEventListener('change', e => { if (!saved) apply(this.resolve(null, e.matches)); });
  }
};
