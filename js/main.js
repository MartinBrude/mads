import { SITE_CONFIG, buildWhatsAppUrl } from './config.js?v=6';
import { initTracking } from './tracking.js?v=5';
import { initAccordion } from './accordion.js?v=5';
import { initLeadForm } from './form.js?v=6';
import { initMotion } from './motion.js?v=5';
import { initCalculator } from './calculator.js?v=6';
import { initDepth3D } from './depth3d.js?v=5';

/**
 * Aplica los datos de contacto configurados en SITE_CONFIG a los enlaces del DOM.
 */
function hydrateContactLinks() {
  const waUrl = buildWhatsAppUrl();

  document.querySelectorAll('[data-whatsapp-link]').forEach((link) => {
    link.setAttribute('href', waUrl);
  });

  document.querySelectorAll('[data-config-whatsapp-display]').forEach((el) => {
    el.textContent = SITE_CONFIG.whatsappDisplay;
  });

  document.querySelectorAll('[data-config-email]').forEach((el) => {
    el.setAttribute('href', `mailto:${SITE_CONFIG.email}`);
    el.textContent = SITE_CONFIG.email;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateContactLinks();
  initTracking();
  initAccordion();
  initLeadForm();
  initMotion();
  initCalculator();
  initDepth3D();
});
