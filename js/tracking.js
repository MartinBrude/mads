/**
 * Módulo de seguimiento de conversiones preparado para Google Tag Manager (dataLayer)
 * y Google Ads / GA4 (gtag).
 */

/**
 * Envía un evento estructurado a dataLayer y gtag si están presentes.
 * @param {string} eventName
 * @param {Record<string, string | number | boolean>} [params]
 */
export function trackEvent(eventName, params = {}) {
  const payload = {
    event: eventName,
    ...params,
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}

/**
 * Registra listeners de seguimiento para clics en WhatsApp y CTAs clave.
 */
export function initTracking() {
  document.querySelectorAll('[data-track-whatsapp]').forEach((el) => {
    el.addEventListener('click', () => {
      trackEvent('whatsapp_click', {
        location: el.getAttribute('data-track-whatsapp') || 'unknown',
      });
    });
  });

  document.querySelectorAll('[data-track-cta]').forEach((el) => {
    el.addEventListener('click', () => {
      trackEvent('cta_click', {
        cta_id: el.getAttribute('data-track-cta') || 'unknown',
      });
    });
  });
}
