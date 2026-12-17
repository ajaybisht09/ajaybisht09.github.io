'use strict';
window.ASB = window.ASB || {};
ASB.navigation = {
  init(app) {
    const nav = document.getElementById('navigation');
    const toggle = document.getElementById('menu-toggle');
    const header = document.querySelector('.site-header');
    const progress = document.querySelector('.scroll-progress');
    const back = document.getElementById('back-top');
    if (!nav || !toggle || !header || !progress || !back) return;
    function closeMenu(restore = false) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
      toggle.replaceChildren(app.icon('menu'));
      if (restore) toggle.focus();
    }
    toggle.addEventListener('click', () => {
      if (nav.classList.contains('open')) return closeMenu();
      nav.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close navigation');
      toggle.replaceChildren(app.icon('close'));
    });
    const links = [...nav.querySelectorAll('a[href^="#"]')].map(link => ({
      link, section: document.getElementById(link.hash.slice(1))
    })).filter(item => item.section);
    links.forEach(({link}) => link.addEventListener('click', () => closeMenu()));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('open')) closeMenu(true);
    });
    document.addEventListener('click', event => {
      if (!nav.contains(event.target) && !toggle.contains(event.target) && nav.classList.contains('open')) closeMenu();
    });
    matchMedia('(min-width:981px)').addEventListener('change', () => closeMenu());
    let queued = false;
    function update() {
      queued = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, Math.max(0, y / max)) : 0) + ')';
      header.classList.toggle('scrolled', y > 12);
      back.hidden = y < 500;
      let current = links[0];
      for (const item of links) if (item.section.getBoundingClientRect().top <= 130) current = item;
      if (max > 0 && y >= max - 8) current = links.at(-1);
      links.forEach(item => {
        if (item === current) item.link.setAttribute('aria-current', 'location');
        else item.link.removeAttribute('aria-current');
      });
    }
    function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
    window.addEventListener('scroll', queue, {passive:true});
    window.addEventListener('resize', queue);
    back.addEventListener('click', () => window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto':'smooth'}));
    update();
  }
};
