import { buildWhatsAppLink } from "../config/site";

/**
 * Construye el mensaje de pedido a partir de los items del carrito
 * y devuelve el link de WhatsApp listo para abrir.
 * @param {Array<{name:string, size:string, quantity:number}>} items
 */
export function buildOrderWhatsAppLink(items) {
  if (!items || items.length === 0) {
    return buildWhatsAppLink(
      "Hola Laura's Aguas Naturales 👋\nQuiero hacer un pedido, ¿me pueden ayudar?"
    );
  }

  const lines = items
    .map((item) => `${item.quantity} x ${item.name} ${item.size}`)
    .join("\n");

  const message = `Hola Laura's Aguas Naturales 👋\nQuiero hacer un pedido:\n${lines}\n\n¿Me pueden confirmar disponibilidad y total?`;

  return buildWhatsAppLink(message);
}

export function buildGenericOrderLink() {
  return buildWhatsAppLink(
    "Hola, quiero hacer un pedido de Laura's Aguas Naturales."
  );
}

export function buildWholesaleLink() {
  return buildWhatsAppLink(
    "Hola, me interesa información para vender Laura's Aguas Naturales en mi negocio."
  );
}
