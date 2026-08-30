// ─────────────────────────────────────────────────────────────
// CONFIGURACIÓN DEL NEGOCIO
// Edita estos valores para actualizar la información de contacto,
// redes sociales y ubicación en TODO el sitio desde un solo lugar.
// ─────────────────────────────────────────────────────────────

// Número de WhatsApp en formato internacional, SIN espacios ni signos.
// Ejemplo México: "5213221234567" (52 + 1 + 10 dígitos)
export const WHATSAPP_NUMBER = "PONER_NUMERO_AQUI";

export const SOCIAL_LINKS = {
  instagram: "", // TODO: REEMPLAZAR — ej. "https://instagram.com/laurasaguas"
  facebook: "", // TODO: REEMPLAZAR
  tiktok: "", // TODO: REEMPLAZAR
};

export const LOCATION = {
  city: "Puerto Vallarta, Jalisco",
  address: "TODO: REEMPLAZAR — dirección exacta",
  schedule: "TODO: REEMPLAZAR — horario de atención",
  mapEmbedUrl: "", // TODO: REEMPLAZAR — URL de Google Maps embed (opcional)
};

export const BRAND = {
  name: "Laura's Aguas Naturales",
  tagline: "El sabor de casa, desde 1996.",
  foundedYear: 1996,
};

/**
 * Construye un enlace de WhatsApp con un mensaje predefinido.
 * @param {string} message - Mensaje a enviar
 * @returns {string} URL de wa.me lista para usar
 */
export function buildWhatsAppLink(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}
