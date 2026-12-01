/**
 * Número de pp del catálogo, con indicativo y sin signos (ej. "573001234567").
 * Es el ÚNICO lugar donde hay que cambiarlo: se sustituye en todos los botones
 * "Pedir", en la vista rápida y en los CTA generales.
 *
 * Si algún día vuelve a ser un placeholder (con "X"), la página deja de mostrarse
 * en producción (404), no se indexa y no entra al sitemap.
 */
export const WHATSAPP_NUMBER = "573133072355";

export const CATALOGO_LISTO = !/x/i.test(WHATSAPP_NUMBER);

/** Marcador que llevan los datos de las piezas en lugar del número real. */
const MARCADOR_WHATSAPP = "57XXXXXXXXXX";

/** Sustituye el marcador por WHATSAPP_NUMBER en una URL de WhatsApp. */
export function conNumeroWhatsApp(url: string): string {
  return url.split(MARCADOR_WHATSAPP).join(WHATSAPP_NUMBER);
}

/** Enlace de WhatsApp con un mensaje prellenado. */
export function enlaceWhatsApp(mensaje: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
}
