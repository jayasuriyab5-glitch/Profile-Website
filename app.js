'use strict';
const menu = document.querySelector('.menu');
const nav = document.querySelector('#site-nav');
if (menu && nav) {
  const breakpoint = matchMedia('(max-width: 680px)');
  function show(open) {
    nav.hidden = breakpoint.matches && !open;
    menu.setAttribute('aria-expanded', String(open && breakpoint.matches));
  }
  function reset() { menu.hidden = !breakpoint.matches; show(false); }
  reset();
  breakpoint.addEventListener('change', reset);
  menu.addEventListener('click', () => show(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { show(false); menu.focus(); }
  });
}
const filters = document.querySelector('.filters');
if (filters) {
  const buttons = [...filters.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('.portfolio-cards [data-group]')];
  const status = document.querySelector('#filter-status');
  filters.hidden = false;
  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    for (const card of cards) card.hidden = button.dataset.filter !== 'All' && button.dataset.filter !== card.dataset.group;
    const count = cards.filter(card => !card.hidden).length;
    if (status) status.textContent = count + (count === 1 ? ' project' : ' projects');
  }));
  if (status) status.textContent = cards.length + ' projects';
}
const copy = document.querySelector('#copy-profile');
if (copy && navigator.clipboard && window.isSecureContext) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const status = document.querySelector('#copy-status');
    try { await navigator.clipboard.writeText(copy.dataset.url); status.textContent = 'GitHub link copied.'; }
    catch { status.textContent = 'Copy this link: ' + copy.dataset.url; }
  });
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion');
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.portrait, .project-card, .surface').forEach(el => {
      el.classList.add('tilt');
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 10 + 'deg');
        el.style.setProperty('--rx', ((e.clientY - r.top) / r.height - .5) * -10 + 'deg');
      });
      el.addEventListener('pointerleave', () => { el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); });
    });
  }
}
