// "Consultar" en una tarjeta del catálogo: preselecciona ese producto en el formulario de contacto.
// Sin JS, el enlace sigue llevando al formulario por el ancla #contacto.
export function initConsult(): void {
  document.addEventListener('click', (e) => {
    const trigger = (e.target as Element | null)?.closest<HTMLElement>('[data-consult]');
    if (!trigger) return;
    const wanted = trigger.dataset.consult;
    const select = document.querySelector<HTMLSelectElement>('form[data-lead-form="contact"] select[name="producto"]');
    if (!select || !wanted) return;
    const match = Array.from(select.options).find((o) => o.value === wanted);
    if (match) select.value = match.value;
  });
}
