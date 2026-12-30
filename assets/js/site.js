(() => {
  'use strict';

  const $$ = (selector) => document.querySelectorAll(selector);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* Mobile menu closes after choosing a destination */
  const menu = document.getElementById('navbarResponsive');
  const closeMenu = () => {
    if (menu.classList.contains('show')) window.bootstrap?.Collapse.getOrCreateInstance(menu).hide();
  };
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  /* Scroll: back-to-top, current section, gentle hero depth. One frame per burst of events. */
  const toTop = document.querySelector('.to-top');
  const hero = document.querySelector('.hero');
  const portrait = document.querySelector('.hero__portrait');
  const links = [...$$('#mainNav .nav-link')];
  const sections = links.map((a) => document.querySelector(a.hash));
  let queued = false;

  const onScroll = () => {
    queued = false;
    const y = window.scrollY;
    toTop.classList.toggle('is-on', y > 600);

    let current = -1;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= window.innerHeight * 0.4) current = i; });
    links.forEach((a, i) => (i === current ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')));

    if (!reduced.matches && y < hero.offsetHeight) portrait.style.setProperty('--py', `${y * 0.12}px`);
  };
  window.addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* Portfolio reveal */
  if (!reduced.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e) => {
        e.target.classList.add('is-in');
        observer.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.documentElement.classList.add('js-reveal');
    $$('.work').forEach((el) => observer.observe(el));
  }

  /* Pointer effects: mouse or trackpad only, never with reduced motion */
  if (!fine.matches || reduced.matches) return;

  const ring = document.createElement('div');
  ring.className = 'cursor';
  ring.setAttribute('aria-hidden', 'true');
  document.body.append(ring);

  let tx = 0, ty = 0, x = 0, y = 0, frame = 0;
  const follow = () => {
    x += (tx - x) * 0.22;
    y += (ty - y) * 0.22;
    ring.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    // stop the loop once the ring has caught up
    frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.2 ? requestAnimationFrame(follow) : 0;
  };

  document.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    if (!ring.classList.contains('is-on')) { x = e.clientX; y = e.clientY; }
    tx = e.clientX;
    ty = e.clientY;
    ring.classList.add('is-on');
    const target = e.target instanceof Element ? e.target : null;
    ring.classList.toggle('is-link', !!target?.closest('a, button'));
    if (target?.closest('input, textarea')) ring.classList.remove('is-on');
    if (!frame) frame = requestAnimationFrame(follow);
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => ring.classList.remove('is-on'));

  hero.addEventListener('pointermove', (e) => {
    portrait.style.setProperty('--px', `${(e.clientX / window.innerWidth - 0.5) * 18}px`);
  }, { passive: true });

  $$('.work__card').forEach((card) => card.addEventListener('pointermove', (e) => {
    const box = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - box.left}px`);
    card.style.setProperty('--y', `${e.clientY - box.top}px`);
  }, { passive: true }));

  $$('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const box = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${(e.clientX - box.left - box.width / 2) * 0.12}px`);
      el.style.setProperty('--my', `${(e.clientY - box.top - box.height / 2) * 0.18}px`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.removeProperty('--mx');
      el.style.removeProperty('--my');
    });
  });
})();
