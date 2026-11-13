import { initForms } from './forms';
import { initConsent } from './consent';
import { initConsult } from './consult';
import { initAudience } from './audience';
import { initHero } from './hero';
import { initScroll } from './scroll';

initForms();
initConsent();
initConsult();
initAudience();
initHero();
initScroll();

// Menú del teléfono
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
if (toggle && menu) {
  const close = () => {
    toggle.setAttribute('aria-expanded', 'false');
    menu.dataset.open = 'false';
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    menu.dataset.open = String(open);
  });
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && close());
}
