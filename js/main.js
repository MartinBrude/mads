import { SITE_CONFIG, buildWhatsAppUrl } from './config.js';
import { initTracking } from './tracking.js';
import { initAccordion } from './accordion.js';
import { initLeadForm } from './form.js';
import { initMotion } from './motion.js';
import { initCalculator } from './calculator.js';
import { initDepth3D } from './depth3d.js';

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
