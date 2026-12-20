/**
 * Configuración central de Mads.
 * Editá estos valores con tus datos reales antes de publicar.
 */
export const SITE_CONFIG = {
  brandName: 'Mads',
  email: 'hola@mads.ar',
  whatsappDisplay: '+34 658 444 935',
  // Formato internacional sin "+" ni espacios
  whatsappNumber: '34658444935',
  whatsappDefaultText:
    'Hola! Quiero coordinar una call para gestionar Google Ads en mi consultorio (programa piloto 90 días al 50%).',
  // Endpoint PHP en Hostinger que envía la consulta por email a martin.brude@gmail.com.
  formEndpoint: 'api/contact.php',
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
