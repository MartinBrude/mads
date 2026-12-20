import { SITE_CONFIG, buildWhatsAppUrl } from './config.js?v=5';
import { trackEvent } from './tracking.js?v=5';

/**
 * Inicializa validación, envío y tracking de conversión del formulario de contacto.
 */
export function initLeadForm() {
  const form = document.getElementById('lead-form');
  const feedback = document.getElementById('form-feedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    feedback.className = 'form-feedback';
    feedback.textContent = '';

    const data = {
      nombre: form.nombre.value.trim(),
      especialidad: form.especialidad.value.trim(),
      ciudad: form.ciudad.value.trim(),
      contacto: form.contacto.value.trim(),
    };

    if (!data.nombre || !data.especialidad || !data.ciudad || !data.contacto) {
      feedback.classList.add('is-error');
      feedback.textContent = 'Por favor completá todos los campos para poder responderte.';
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    try {
      if (SITE_CONFIG.formEndpoint) {
        const response = await fetch(SITE_CONFIG.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });

        if (!response.ok) {
          throw new Error('Error al enviar la consulta');
        }
      }

      trackEvent('form_submit', {
        form_id: 'lead_form_piloto',
        especialidad: data.especialidad,
        ciudad: data.ciudad,
      });

      const waMessage = `Hola! Soy ${data.nombre} (${data.especialidad}) en ${data.ciudad}. Mi contacto es ${data.contacto}. Quiero coordinar una call para Google Ads en mi consultorio (programa piloto 60 días al 50%).`;
      const waUrl = buildWhatsAppUrl(waMessage);

      if (!SITE_CONFIG.formEndpoint) {
        const opened = window.open(waUrl, '_blank', 'noopener,noreferrer');
        if (!opened) {
          window.location.href = waUrl;
        }
      }

      feedback.classList.add('is-success');
      feedback.innerHTML = SITE_CONFIG.formEndpoint
        ? 'Consulta enviada. Te respondo a la brevedad para coordinar la call.'
        : `¡Listo, ${escapeHtml(data.nombre)}! Abrimos WhatsApp con tus datos cargados. Si no se abrió, <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:500;">tocá acá &rarr;</a>`;

      form.reset();
    } catch {
      feedback.classList.add('is-error');
      feedback.textContent =
        'No pudimos enviar el formulario en este momento. Podés escribirnos directo por WhatsApp.';
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

/**
 * Escapa caracteres HTML básicos para mensajes dinámicos.
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (char) => {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return map[char];
  });
}
