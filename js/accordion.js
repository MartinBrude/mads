/**
 * Acordeón accesible para la sección de Preguntas Frecuentes.
 */
export function initAccordion() {
  const container = document.querySelector('[data-accordion]');
  if (!container) return;

  const triggers = Array.from(container.querySelectorAll('.accordion-trigger'));

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      // Cierra los demás ítems para mantener la lectura limpia
      triggers.forEach((other) => {
        const panelId = other.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        const icon = other.querySelector('.accordion-icon');

        other.setAttribute('aria-expanded', 'false');
        if (panel) panel.hidden = true;
        if (icon) icon.textContent = '+';
      });

      if (!isExpanded) {
        const panelId = trigger.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        const icon = trigger.querySelector('.accordion-icon');

        trigger.setAttribute('aria-expanded', 'true');
        if (panel) panel.hidden = false;
        if (icon) icon.textContent = '−';
      }
    });
  });
}
