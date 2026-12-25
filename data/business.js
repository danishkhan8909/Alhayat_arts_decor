/**
 * Central Business Configuration for Alhayat Art & Decor.
 * Update the placeholder values below with your actual business contact details.
 */

export const businessConfig = {
  name: "Alhayat Art & Decor",
  shortName: "Alhayat Art & Decor",
  tagline: "Painting • POP & False Ceiling • Interior Design",
  description:
    "Local creative studio specializing in interior & exterior painting, POP false ceilings, decorative wall textures, and bespoke home interior design.",

  // IMPORTANT: Enter your WhatsApp number with country code, no '+' or spaces (e.g., "919876543210")
  whatsappNumber: "919819916526",
  defaultWhatsAppMessage:
    "Hello Alhayat Art & Decor, I would like to enquire about your painting, POP, or interior design services.",

  // Phone number for Call Now button
  phoneDisplay: "+91 98199 16526",
  phoneHref: "tel:+919819916526",

  // Business email
  email: "siddiquinasru215@gmail.com",

  // Business address placeholder
  address: "Shop No. 12, Craft & Decor Market, Main Road (Address Placeholder)",
  serviceArea: "Serving Local Residential & Commercial Spaces",
  workingHours: "Mon – Sat: 9:00 AM – 8:00 PM",

  // Google Maps placeholder link
  googleMapsUrl: "https://maps.google.com/?q=Alhayat+Design+Studio",

  // Social media links
  social: {
    instagram: "https://www.instagram.com/aav2978/?utm_source=qr&r=nametag",
    facebook: "https://www.facebook.com/share/1L1Dt1YuHX/",
    youtube: "https://youtube.com/@nasrusiddiqui-q5w?si=iAtkQyJmA_iwkDtQ",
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
