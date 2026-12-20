/**
 * Configuración central de Mads.
 * Editá estos valores con tus datos reales antes de publicar.
 */
export const SITE_CONFIG = {
  brandName: 'Mads',
  email: 'hola@mads.com.ar',
  whatsappDisplay: '+34 658 444 935',
  // Formato internacional sin "+" ni espacios
  whatsappNumber: '34658444935',
  whatsappDefaultText:
    'Hola! Quiero pedir presupuesto para gestionar Google Ads en mi consultorio (programa piloto 60 días al 50%).',
  // Opcional: pegá tu endpoint de Formspree / n8n / webhook para recibir leads por POST.
  // Si queda vacío, el formulario valida, dispara la conversión en GTM y ofrece abrir WhatsApp con los datos precargados.
  formEndpoint: '',
};

/**
 * Construye una URL de WhatsApp con mensaje precargado.
 * @param {string} [customText]
 * @returns {string}
 */
export function buildWhatsAppUrl(customText) {
  const message = customText || SITE_CONFIG.whatsappDefaultText;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
