(() => {
  'use strict';

  const root = document.documentElement;
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const make = (tag, className, parent) => {
    const el = document.createElement(tag);
    el.className = className;
    el.setAttribute('aria-hidden', 'true');
    parent.append(el);
    return el;
  };

  /* Scroll position */
  const bar = make('div', 'progress-bar-top', document.body);
  const toTop = document.querySelector('.to-top');
  const value = make('span', 'to-top__value', toTop);

  /* Role ribbon between the hero and the portfolio */
  let ribbon = null;
  let track = null;
  if (!reduced) {
    ribbon = document.createElement('div');
    ribbon.className = 'ribbon';
    ribbon.setAttribute('aria-hidden', 'true');
    track = make('div', 'ribbon__track', ribbon);
    const roles = $$('.roles li').map((li) => li.textContent);
    [...roles, ...roles, ...roles].forEach((role) => { make('span', '', track).textContent = role; });
    document.getElementById('portfolio').before(ribbon);
  }

  let queued = false;
  const onScroll = () => {
    queued = false;
    const max = root.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.setProperty('--progress', progress);
    toTop.style.setProperty('--progress', progress);
    value.textContent = `${Math.round(progress * 100)}%`;
    if (track) {
      const box = ribbon.getBoundingClientRect();
      if (box.bottom > 0 && box.top < window.innerHeight) track.style.transform = `translateX(${-window.scrollY * 0.35}px)`;
    }
  };
  const queue = () => {
    if (!queued) { queued = true; requestAnimationFrame(onScroll); }
  };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue, { passive: true });
  onScroll();

  if (reduced) return;
  root.classList.add('motion');

  $$('.roles li').forEach((li, i) => li.style.setProperty('--i', i));

  const cue = document.createElement('a');
  cue.className = 'cue';
  cue.href = '#portfolio';
  cue.setAttribute('aria-label', 'Scroll to Portfolio');
  make('i', 'fa fa-arrow-down', cue);
  document.querySelector('.hero__foot').append(cue);

  /* Reveal while scrolling */
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e) => {
        e.target.classList.add('is-in');
        observer.unobserve(e.target);
        // once shown, drop the delay so it does not slow down hover effects
        setTimeout(() => e.target.style.removeProperty('--delay'), 1500);
      });
    }, { rootMargin: '0px 0px -6% 0px' });

    const reveal = (selector, { x, step = 0, every = 1 } = {}) => $$(selector).forEach((el, i) => {
      el.dataset.reveal = '';
      if (x) el.style.setProperty('--from-x', x(i));
      if (x) el.style.setProperty('--from-y', '0px');
      el.style.setProperty('--delay', `${(i % every) * step}s`);
      observer.observe(el);
    });
    reveal('.section__title');
    reveal('.work', { step: 0.12, every: 2 });
    reveal('.skills ul:first-child li', { x: () => '-32px', step: 0.06, every: 8 });
    reveal('.skills ul:last-child li', { x: () => '32px', step: 0.05, every: 16 });
    reveal('.form > *:not([type="hidden"])', { step: 0.07, every: 7 });
    reveal('.social li', { step: 0.08, every: 5 });
  }

  /* Click ripple */
  document.addEventListener('pointerdown', (e) => {
    const button = e.target instanceof Element ? e.target.closest('.btn-pill') : null;
    if (!button) return;
    const box = button.getBoundingClientRect();
    const dot = make('span', 'ripple', button);
    dot.style.left = `${e.clientX - box.left}px`;
    dot.style.top = `${e.clientY - box.top}px`;
    dot.addEventListener('animationend', () => dot.remove());
  });

  if (!fine) return;

  /* Card tilt */
  $$('.work__card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const box = card.getBoundingClientRect();
      card.style.setProperty('--ry', `${((e.clientX - box.left) / box.width - 0.5) * 7}deg`);
      card.style.setProperty('--rx', `${(0.5 - (e.clientY - box.top) / box.height) * 7}deg`);
    }, { passive: true });
    card.addEventListener('pointerleave', () => {
      card.style.removeProperty('--rx');
      card.style.removeProperty('--ry');
    });
  });

  /* Arrows: each one chases the one in front, the first chases the mouse */
  const arrows = Array.from({ length: 5 }, (_, i) => {
    const el = make('div', 'arrow', document.body);
    el.style.setProperty('--alpha', 0.95 - i * 0.17);
    return { el, x: 0, y: 0, angle: 0, size: 1 - i * 0.12 };
  });
  let mx = 0, my = 0, frame = 0, idle = 0, started = false;

  const chase = () => {
    let tx = mx, ty = my, moving = false;
    arrows.forEach((a) => {
      const dx = tx - a.x;
      const dy = ty - a.y;
      const distance = Math.hypot(dx, dy);
      // keep a gap so the arrows form a line and never cover the pointer
      if (distance > 24) {
        const pull = ((distance - 24) / distance) * 0.24;
        a.x += dx * pull;
        a.y += dy * pull;
        if (distance > 25) moving = true;
      }
      if (distance > 2) a.angle = Math.atan2(dy, dx);
      a.el.style.transform = `translate3d(${a.x}px, ${a.y}px, 0) rotate(${a.angle}rad) scale(${a.size})`;
      tx = a.x;
      ty = a.y;
    });
    frame = moving ? requestAnimationFrame(chase) : 0;
  };

  const hide = () => root.classList.remove('arrows-on');
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    mx = e.clientX;
    my = e.clientY;
    if (!started) { started = true; arrows.forEach((a) => { a.x = mx; a.y = my; }); }
    // out of the way while typing; fade out when the mouse rests, so reading stays clean
    const typing = e.target instanceof Element && e.target.closest('input, textarea');
    root.classList.toggle('arrows-on', !typing);
    clearTimeout(idle);
    idle = setTimeout(hide, 1200);
    if (!frame) frame = requestAnimationFrame(chase);
  }, { passive: true });
  root.addEventListener('pointerleave', hide);
})();
