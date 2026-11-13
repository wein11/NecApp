// Cambia la foto activa del hero cuando HeroTitle pasa a la línea siguiente.
// HeroTitle emite 'hero:line' con el índice de la línea nueva.
export function initHero(): void {
  const items = document.querySelectorAll<HTMLElement>('[data-hero-shot]');
  if (!items.length) return;
  const count = new Set(Array.from(items, (el) => el.dataset.index)).size;
  window.addEventListener('hero:line', (e) => {
    const index = String((e as CustomEvent<number>).detail % count);
    items.forEach((el) => {
      const active = el.dataset.index === index;
      el.dataset.active = String(active);
      if (active) el.removeAttribute('aria-hidden');
      else el.setAttribute('aria-hidden', 'true');
    });
  });
}
