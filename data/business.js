/**
 * Central Business Configuration for ALHAYAT DESIGN STUDIO.
 * Update the placeholder values below with your actual business contact details.
 */

export const businessConfig = {
  name: "ALHAYAT DESIGN STUDIO",
  shortName: "Alhayat Design",
  tagline: "Painting • POP & False Ceiling • Interior Design",
  description:
    "Local creative studio specializing in interior & exterior painting, POP false ceilings, decorative wall textures, and bespoke home interior design.",

  // IMPORTANT: Enter your WhatsApp number with country code, no '+' or spaces (e.g., "919876543210")
  whatsappNumber: "910000000000",
  defaultWhatsAppMessage:
    "Hello Alhayat Design Studio, I would like to enquire about your painting, POP, or interior design services.",

  // Phone number for Call Now button (placeholder)
  phoneDisplay: "+91 00000 00000",
  phoneHref: "tel:+910000000000",

  // Email placeholder
  email: "contact@alhayatdesignstudio.example",

  // Business address placeholder
  address: "Shop No. 12, Craft & Decor Market, Main Road (Address Placeholder)",
  serviceArea: "Serving Local Residential & Commercial Spaces",
  workingHours: "Mon – Sat: 9:00 AM – 8:00 PM",

  // Google Maps placeholder link
  googleMapsUrl: "https://maps.google.com/?q=Alhayat+Design+Studio",

  // Social media placeholders
  social: {
    instagram: "https://instagram.com/alhayatdesignstudio",
    facebook: "https://facebook.com/alhayatdesignstudio",
  },
};

/**
 * Builds a WhatsApp click-to-chat URL using the central WhatsApp number.
 * @param {string} customMessage
 * @returns {string}
 */
export function getWhatsAppUrl(customMessage) {
  const text = encodeURIComponent(customMessage || businessConfig.defaultWhatsAppMessage);
  return `https://wa.me/${businessConfig.whatsappNumber}?text=${text}`;
}
