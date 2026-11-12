// Mueve la foto activa de "Para quién" cuando cambia la palabra rotativa.
// AudienceTitle emite 'audience:change' con el índice de la palabra.
export function initAudience(): void {
  const imgs = document.querySelectorAll<HTMLImageElement>('img[data-aud]');
  if (!imgs.length) return;
  window.addEventListener('audience:change', (e) => {
    const index = String((e as CustomEvent<number>).detail);
    imgs.forEach((img) => {
      img.dataset.active = String(img.dataset.index === index);
    });
  });
}
