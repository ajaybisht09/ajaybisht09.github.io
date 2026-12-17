'use strict';
window.ASB = window.ASB || {};
ASB.animations = {
  observer: null,
  init(roles) {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const role = document.getElementById('role-text');
    let timer, index = 0, length = 0, deleting = true;
    roles = Array.isArray(roles) && roles.length ? roles : ['.NET Full Stack Developer'];
    function type() {
      if (!role || reduced.matches || document.hidden) return;
      const text = roles[index];
      role.textContent = text.slice(0, length);
      if (deleting && length === 0) { index = (index + 1) % roles.length; deleting = false; timer = setTimeout(type, 180); }
      else if (!deleting && length === text.length) { deleting = true; timer = setTimeout(type, 2200); }
      else { length += deleting ? -1 : 1; timer = setTimeout(type, deleting ? 28 : 52); }
    }
    const restart = () => {
      clearTimeout(timer);
      index = 0; length = roles[0].length; deleting = true;
      if (role) role.textContent = roles[0];
      if (!reduced.matches && !document.hidden) timer = setTimeout(type, 2400);
    };
    restart();
    document.addEventListener('visibilitychange', restart);
    reduced.addEventListener('change', restart);
    if ('IntersectionObserver' in window && !reduced.matches) {
      this.observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) { entry.target.classList.remove('pending'); this.observer.unobserve(entry.target); }
        });
      },{threshold:.07});
      document.querySelectorAll('.reveal').forEach(element => {
        if (element.getBoundingClientRect().top > innerHeight) element.classList.add('pending');
        this.observer.observe(element);
      });
    }
    const art = document.getElementById('hero-visual');
    if (art) {
      art.addEventListener('pointermove', event => {
        if (reduced.matches || event.pointerType !== 'mouse') return;
        const r = art.getBoundingClientRect();
        art.style.setProperty('--mx', (((event.clientX-r.left)/r.width-.5)*12)+'px');
        art.style.setProperty('--my', (((event.clientY-r.top)/r.height-.5)*12)+'px');
      });
      art.addEventListener('pointerleave', () => { art.style.setProperty('--mx','0px'); art.style.setProperty('--my','0px'); });
    }
  },
  reveal(element) { element.classList.remove('pending'); this.observer?.unobserve(element); }
};
