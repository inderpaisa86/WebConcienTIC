// Datos de las piezas del Catálogo V3.7. Textos originales, sin codificación base64.
// El número de WhatsApp llega con el marcador 57XXXXXXXXXX y se sustituye en tiempo de ejecución con WHATSAPP_NUMBER.

/** Opción de color, combinación o tamaño de una pieza. */
export type OpcionPieza = {
  nombre: string;
  imagen: string;
  whatsapp: string;
  /** Precio en HTML. Si falta, se mantiene el precio de la pieza. */
  precio?: string;
};

export type PiezaCatalogo = {
  nombre: string;
  categoria: string;
  imagen: string;
  descripcion: string;
  detalles: string[];
  /** Precio en HTML, con la marca de promoción. */
  precio: string;
  whatsapp: string;
  opciones?: OpcionPieza[];
  /** Disponibilidad: entrega inmediata o por pedido. */
  disponibilidad?: string;
};

export const PIEZAS_CATALOGO: Record<string, PiezaCatalogo> = {
  santorini: {
    nombre: "Bolso Santorini",
    categoria: "Bolsos",
    imagen: "/elartequeconecta/assets/catalogo/bol-santorini.webp",
    descripcion:
      "Inspirado en el verano y los tonos naturales. Textura, movimiento y un acabado elegante para cualquier outfit.",
    detalles: [
      "Piola de brillos de 3 mm",
      "Colores: dorado, moca o crema",
      "Cargadera con mosquetones",
    ],
    precio:
      '<span class="pc-price promo" data-normal="$260.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$195.000</b><s class="pr-old" aria-label="Precio normal $260.000">$260.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Bolso%20Santorini%20con%20el%20Descuento%20por%20Navidad%20%28%24195.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    opciones: [
      {
        nombre: "Arena con franjas café y crema",
        imagen: "/elartequeconecta/assets/catalogo/santorini-op1.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Bolso%20Santorini%20%28Arena%20con%20franjas%20caf%C3%A9%20y%20crema%29%20con%20el%20Descuento%20por%20Navidad%20%28%24195.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
      },
      {
        nombre: "Oliva con franjas crema y llavero corazón",
        imagen: "/elartequeconecta/assets/catalogo/santorini-op2.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Bolso%20Santorini%20%28Oliva%20con%20franjas%20crema%20y%20llavero%20coraz%C3%B3n%29%20con%20el%20Descuento%20por%20Navidad%20%28%24195.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
      },
      {
        nombre: "Crema y dorado con llavero",
        imagen: "/elartequeconecta/assets/catalogo/santorini-op3.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Bolso%20Santorini%20%28Crema%20y%20dorado%20con%20llavero%29%20con%20el%20Descuento%20por%20Navidad%20%28%24195.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
      },
    ],
    disponibilidad: "✓ Entrega inmediata: esta pieza ya está tejida y lista para enviar.",
  },
  paris: {
    nombre: "Bolso París",
    categoria: "Bolsos",
    imagen: "/elartequeconecta/assets/catalogo/paris-naranja-card.webp",
    descripcion:
      "Asas de madera en media luna y franjas de color. El bolso que más preguntas recibe en la calle.",
    detalles: ["Cordón de algodón de 3 mm", "Asas en media luna", "3 combinaciones de color"],
    precio:
      '<span class="pc-price promo" data-normal="$195.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$145.000</b><s class="pr-old" aria-label="Precio normal $195.000">$195.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Bolso%20Par%C3%ADs%20con%20el%20Descuento%20por%20Navidad%20%28%24145.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    opciones: [
      {
        nombre: "Crudo, café y naranja",
        imagen: "/elartequeconecta/assets/catalogo/paris-naranja.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Bolso%20Par%C3%ADs%20%28Crudo%2C%20caf%C3%A9%20y%20naranja%29%20con%20el%20Descuento%20por%20Navidad%20%28%24145.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
      },
      {
        nombre: "Café, mostaza y blanco",
        imagen: "/elartequeconecta/assets/catalogo/paris-mostaza.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Bolso%20Par%C3%ADs%20%28Caf%C3%A9%2C%20mostaza%20y%20blanco%29%20con%20el%20Descuento%20por%20Navidad%20%28%24145.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
      },
      {
        nombre: "Crudo, café y verde menta",
        imagen: "/elartequeconecta/assets/catalogo/paris-menta.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Bolso%20Par%C3%ADs%20%28Crudo%2C%20caf%C3%A9%20y%20verde%20menta%29%20con%20el%20Descuento%20por%20Navidad%20%28%24145.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
      },
    ],
    disponibilidad: "✓ Entrega inmediata: esta pieza ya está tejida y lista para enviar.",
  },
  bahia: {
    nombre: "Bolso Bahía",
    categoria: "Bolsos",
    imagen: "/elartequeconecta/assets/catalogo/bol-bahia-v2.webp",
    descripcion:
      "Nudos planos que forman una textura firme, nudos mágicos en cordón de brillo y flecos boho. Incluye llavero tejido.",
    detalles: [
      "Algodón 3 mm verde pistacho + brillo dorado",
      "Asas redondas de madera",
      "Llavero decorativo incluido",
    ],
    precio:
      '<span class="pc-price promo" data-normal="$165.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$145.000</b><s class="pr-old" aria-label="Precio normal $165.000">$165.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Bolso%20Bah%C3%ADa%20con%20el%20Descuento%20por%20Navidad%20%28%24145.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    disponibilidad: "✓ Entrega inmediata: esta pieza ya está tejida y lista para enviar.",
  },
  maxibolso: {
    nombre: "Maxibolso",
    categoria: "Bolsos",
    imagen: "/elartequeconecta/assets/catalogo/bol-maxibolso.webp",
    descripcion:
      "Amplio, liviano y con flecos largos. Para el día a día, la playa o tus días más relajados.",
    detalles: [
      "Trapillo doble pluma, suave y elástico",
      "Tejido en nudo cuadrado",
      "Llavero decorativo",
    ],
    precio:
      '<span class="pc-price promo" data-normal="$280.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$240.000</b><s class="pr-old" aria-label="Precio normal $280.000">$280.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Maxibolso%20con%20el%20Descuento%20por%20Navidad%20%28%24240.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    disponibilidad: "Tejida a mano por pedido: entrega en 10 días hábiles.",
  },
  maxitula: {
    nombre: "Maxitula",
    categoria: "Bolsos",
    imagen: "/elartequeconecta/assets/catalogo/bol-maxitula.webp",
    descripcion: "Una tula grande y resistente que combina con todo y lleva todo lo que necesitas.",
    detalles: ["Tejido a mano en macramé", "Colores a elección"],
    precio:
      '<span class="pc-price promo" data-normal="$450.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$225.000</b><s class="pr-old" aria-label="Precio normal $450.000">$450.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Maxitula%20con%20el%20Descuento%20por%20Navidad%20%28%24225.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    disponibilidad: "✓ Entrega inmediata: esta pieza ya está tejida y lista para enviar.",
  },
  verona: {
    nombre: "Tula Verona",
    categoria: "Bolsos",
    imagen: "/elartequeconecta/assets/catalogo/bol-tula-verona.webp",
    descripcion:
      "Bolso tipo saquito ajustable con patrones geométricos y cargadera trenzada. Práctico, elegante y versátil.",
    detalles: ["Cordón de brillos de 2 mm", "Cierre ajustable", "Cargadera trenzada"],
    precio:
      '<span class="pc-price promo" data-normal="$335.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$200.000</b><s class="pr-old" aria-label="Precio normal $335.000">$335.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Tula%20Verona%20con%20el%20Descuento%20por%20Navidad%20%28%24200.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    disponibilidad: "Tejida a mano por pedido: entrega en 10 días hábiles.",
  },
  strap: {
    nombre: "Strap para celular",
    categoria: "Accesorios",
    imagen: "/elartequeconecta/assets/catalogo/strap.webp",
    descripcion:
      "Tu celular siempre a mano, colgado al hombro o cruzado. Funcional, tendencia y personalizable.",
    detalles: [
      "Cordón de poliéster de 4 mm en dos colores",
      "2 mosquetones metálicos",
      "Largo a tu medida",
    ],
    precio:
      '<span class="pc-price promo" data-normal="$75.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$55.000</b><s class="pr-old" aria-label="Precio normal $75.000">$75.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Strap%20para%20celular%20con%20el%20Descuento%20por%20Navidad%20%28%2455.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    disponibilidad: "Tejida a mano por pedido: entrega en 10 días hábiles.",
  },
  corazon: {
    nombre: "Llavero Corazón",
    categoria: "Accesorios",
    imagen: "/elartequeconecta/assets/catalogo/bol-corazon.webp",
    descripcion:
      "Un detalle pequeño y lleno de cariño. Ideal para regalar o para acompañar tu bolso.",
    detalles: ["Varios colores disponibles", "Herraje metálico"],
    precio:
      '<span class="pc-price promo" data-normal="$30.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$25.000</b><s class="pr-old" aria-label="Precio normal $30.000">$30.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Llavero%20Coraz%C3%B3n%20con%20el%20Descuento%20por%20Navidad%20%28%2425.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    disponibilidad: "Tejida a mano por pedido: entrega en 10 días hábiles.",
  },
  infinito: {
    nombre: "Llavero Infinito",
    categoria: "Accesorios",
    imagen: "/elartequeconecta/assets/catalogo/bol-infinito.webp",
    descripcion:
      "Diseño de nudo infinito con detalles naturales. Perfecto para intercambios de regalos.",
    detalles: ["Varios colores disponibles", "Herraje metálico"],
    precio:
      '<span class="pc-price promo" data-normal="$35.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$25.000</b><s class="pr-old" aria-label="Precio normal $35.000">$35.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Llavero%20Infinito%20con%20el%20Descuento%20por%20Navidad%20%28%2425.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    disponibilidad: "Tejida a mano por pedido: entrega en 10 días hábiles.",
  },
  espejo: {
    nombre: "Espejo bohemio",
    categoria: "Hogar",
    imagen: "/elartequeconecta/assets/catalogo/espejo.webp",
    descripcion:
      "Luz y textura para tu entrada o habitación. Una pieza tejida con precisión y simetría.",
    detalles: [
      "5 tamaños: de 25 a 65 cm de diámetro",
      "Aro de madera y espejo redondo",
      "Algodón retorcido crudo y cuentas de madera",
    ],
    precio:
      '<span class="pc-price promo" data-normal="$95.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><small class="pr-from">Desde</small> <b class="pr-now">$70.000</b><s class="pr-old" aria-label="Precio normal $95.000">$95.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Espejo%20bohemio%20con%20el%20Descuento%20por%20Navidad%20%28%2470.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    opciones: [
      {
        nombre: "25 cm",
        imagen: "/elartequeconecta/assets/catalogo/espejo.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Espejo%20bohemio%20%2825%20cm%29%20con%20el%20Descuento%20por%20Navidad%20%28%2470.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
        precio:
          '<span class="pc-price promo" data-normal="$95.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$70.000</b><s class="pr-old" aria-label="Precio normal $95.000">$95.000</s></span></span>',
      },
      {
        nombre: "35 cm",
        imagen: "/elartequeconecta/assets/catalogo/espejo.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Espejo%20bohemio%20%2835%20cm%29%20con%20el%20Descuento%20por%20Navidad%20%28%24115.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
        precio:
          '<span class="pc-price promo" data-normal="$155.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$115.000</b><s class="pr-old" aria-label="Precio normal $155.000">$155.000</s></span></span>',
      },
      {
        nombre: "45 cm",
        imagen: "/elartequeconecta/assets/catalogo/espejo.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Espejo%20bohemio%20%2845%20cm%29%20con%20el%20Descuento%20por%20Navidad%20%28%24170.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
        precio:
          '<span class="pc-price promo" data-normal="$225.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$170.000</b><s class="pr-old" aria-label="Precio normal $225.000">$225.000</s></span></span>',
      },
      {
        nombre: "55 cm",
        imagen: "/elartequeconecta/assets/catalogo/espejo.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Espejo%20bohemio%20%2855%20cm%29%20con%20el%20Descuento%20por%20Navidad%20%28%24225.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
        precio:
          '<span class="pc-price promo" data-normal="$300.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$225.000</b><s class="pr-old" aria-label="Precio normal $300.000">$300.000</s></span></span>',
      },
      {
        nombre: "65 cm",
        imagen: "/elartequeconecta/assets/catalogo/espejo-65.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Espejo%20bohemio%20%2865%20cm%29%20con%20el%20Descuento%20por%20Navidad%20%28%24285.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
        precio:
          '<span class="pc-price promo" data-normal="$380.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$285.000</b><s class="pr-old" aria-label="Precio normal $380.000">$380.000</s></span></span>',
      },
    ],
    disponibilidad: "Tejida a mano por pedido: entrega en 10 días hábiles.",
  },
  portamacetas: {
    nombre: "Portamacetas",
    categoria: "Hogar",
    imagen: "/elartequeconecta/assets/catalogo/porta-coleccion.webp",
    descripcion:
      "Llena tu casa de vida colgando tus plantas en tonos tierra que conectan con la naturaleza.",
    detalles: [
      "Algodón retorcido de 4 mm",
      "3 combinaciones: verde salvia (café claro u oscuro) o mostaza",
      "Aro de madera y cuentas",
      "Sin planta $65.000 · con planta $95.000",
    ],
    precio:
      '<span class="pc-price promo" data-normal="$65.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><small class="pr-from">Desde</small> <b class="pr-now">$55.000</b><s class="pr-old" aria-label="Precio normal $65.000">$65.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Portamacetas%20con%20el%20Descuento%20por%20Navidad%20%28%2455.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    opciones: [
      {
        nombre: "Crudo, café claro y verde salvia",
        imagen: "/elartequeconecta/assets/catalogo/porta-salvia-claro.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Portamacetas%20%28Crudo%2C%20caf%C3%A9%20claro%20y%20verde%20salvia%29%20con%20el%20Descuento%20por%20Navidad%20%28%2455.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
      },
      {
        nombre: "Crudo, café y verde salvia",
        imagen: "/elartequeconecta/assets/catalogo/porta-salvia-cafe.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Portamacetas%20%28Crudo%2C%20caf%C3%A9%20y%20verde%20salvia%29%20con%20el%20Descuento%20por%20Navidad%20%28%2455.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
      },
      {
        nombre: "Crudo, café y mostaza",
        imagen: "/elartequeconecta/assets/catalogo/porta-mostaza.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Portamacetas%20%28Crudo%2C%20caf%C3%A9%20y%20mostaza%29%20con%20el%20Descuento%20por%20Navidad%20%28%2455.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
      },
    ],
    disponibilidad: "Tejida a mano por pedido: entrega en 10 días hábiles.",
  },
  prana: {
    nombre: "Tapiz Prana",
    categoria: "Hogar",
    imagen: "/elartequeconecta/assets/catalogo/v3_6.webp",
    descripcion:
      "Pieza protagonista de gran formato: texturas, ritmo y acentos de color que transforman una pared.",
    detalles: [
      "Ancho: 150 cm",
      "Alto: 100 a 120 cm aprox.",
      "Algodón crudo 5 mm + 4 tonos de color",
    ],
    precio:
      '<span class="pc-price promo" data-normal="$715.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$535.000</b><s class="pr-old" aria-label="Precio normal $715.000">$715.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Tapiz%20Prana%20con%20el%20Descuento%20por%20Navidad%20%28%24535.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    disponibilidad: "Tejida a mano por pedido: entrega en 10 días hábiles.",
  },
  hojas: {
    nombre: "Tapiz de hojas",
    categoria: "Hogar",
    imagen: "/elartequeconecta/assets/catalogo/tapiz-hojas.webp",
    descripcion: "Hojas tejidas en tonos suaves para darle calidez a la sala o la habitación.",
    detalles: ["Tejido a mano en algodón", "Colores a elección"],
    precio:
      '<span class="pc-price promo" data-normal="$405.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$305.000</b><s class="pr-old" aria-label="Precio normal $405.000">$405.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Tapiz%20de%20hojas%20con%20el%20Descuento%20por%20Navidad%20%28%24305.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    disponibilidad: "Tejida a mano por pedido: entrega en 10 días hábiles.",
  },
  chakras: {
    nombre: "Mini tapiz de chakras",
    categoria: "Hogar",
    imagen: "/elartequeconecta/assets/catalogo/tapiz-chakras.webp",
    descripcion: "Un tapiz pequeño lleno de color y significado, ideal para rincones de calma.",
    detalles: ["Formato pequeño", "Siete colores de los chakras"],
    precio:
      '<span class="pc-price promo" data-normal="$100.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$75.000</b><s class="pr-old" aria-label="Precio normal $100.000">$100.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Mini%20tapiz%20de%20chakras%20con%20el%20Descuento%20por%20Navidad%20%28%2475.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    disponibilidad: "Tejida a mano por pedido: entrega en 10 días hábiles.",
  },
  embarrilado: {
    nombre: "Colgante embarrilado",
    categoria: "Hogar",
    imagen: "/elartequeconecta/assets/catalogo/embarrilado.webp",
    descripcion:
      "Formas alargadas, trenzados suaves y detalles naturales que transmiten calma y orden.",
    detalles: ["Hilaza y terlenka de colores", "Aro de madera", "Listo para colgar"],
    precio:
      '<span class="pc-price promo" data-normal="$580.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$500.000</b><s class="pr-old" aria-label="Precio normal $580.000">$580.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Colgante%20embarrilado%20con%20el%20Descuento%20por%20Navidad%20%28%24500.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    disponibilidad: "Tejida a mano por pedido: entrega en 10 días hábiles.",
  },
  cojin: {
    nombre: "Cojín tejido",
    categoria: "Hogar",
    imagen: "/elartequeconecta/assets/catalogo/nav-cojin.webp",
    descripcion: "Una pieza tejida con calma para vestir tu sofá con un detalle hecho a mano.",
    detalles: [
      "Algodón retorcido crudo de 4 mm",
      "Funda con cremallera",
      "Base en tela de algodón",
    ],
    precio:
      '<span class="pc-price promo" data-normal="$170.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$130.000</b><s class="pr-old" aria-label="Precio normal $170.000">$170.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Coj%C3%ADn%20tejido%20con%20el%20Descuento%20por%20Navidad%20%28%24130.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    disponibilidad: "Tejida a mano por pedido: entrega en 10 días hábiles.",
  },
  arbol3d: {
    nombre: "Árbol de Navidad 3D",
    categoria: "Navidad",
    imagen: "/elartequeconecta/assets/catalogo/nav-arbol-3d.webp",
    descripcion:
      "El protagonista de tu sala esta Navidad: un árbol tejido con volumen y detalles a tu gusto.",
    detalles: ["Pieza de gran formato", "Colores y adornos a elección"],
    precio:
      '<span class="pc-price promo" data-normal="$590.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$440.000</b><s class="pr-old" aria-label="Precio normal $590.000">$590.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20%C3%81rbol%20de%20Navidad%203D%20con%20el%20Descuento%20por%20Navidad%20%28%24440.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    disponibilidad: "Tejida a mano por pedido: entrega en 10 días hábiles.",
  },
  arbolpared: {
    nombre: "Árbol de pared",
    categoria: "Navidad",
    imagen: "/elartequeconecta/assets/catalogo/nav-arbol-pared.webp",
    descripcion: "La Navidad sin ocupar espacio. Perfecto para apartamentos y ambientes cálidos.",
    detalles: ["Varilla de madera de 43 cm", "Estrellas doradas", "Algodón trenzado de 4 mm"],
    precio:
      '<span class="pc-price promo" data-normal="$170.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$130.000</b><s class="pr-old" aria-label="Precio normal $170.000">$170.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20%C3%81rbol%20de%20pared%20con%20el%20Descuento%20por%20Navidad%20%28%24130.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    disponibilidad: "Tejida a mano por pedido: entrega en 10 días hábiles.",
  },
  arbolito: {
    nombre: "Arbolito de mesa",
    categoria: "Navidad",
    imagen: "/elartequeconecta/assets/catalogo/nav-arbolito.webp",
    descripcion: "Un árbol pequeño para la mesa, el escritorio o la repisa.",
    detalles: ["Formato de mesa", "Detalles dorados y rojos"],
    precio:
      '<span class="pc-price promo" data-normal="$60.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$45.000</b><s class="pr-old" aria-label="Precio normal $60.000">$60.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Arbolito%20de%20mesa%20con%20el%20Descuento%20por%20Navidad%20%28%2445.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    disponibilidad: "Tejida a mano por pedido: entrega en 10 días hábiles.",
  },
  corona: {
    nombre: "Corona navideña",
    categoria: "Navidad",
    imagen: "/elartequeconecta/assets/catalogo/nav-corona.webp",
    descripcion: "Bienvenida tejida para tu puerta esta temporada.",
    detalles: ["Tejida a mano", "Detalles navideños"],
    precio:
      '<span class="pc-price promo" data-normal="$135.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$110.000</b><s class="pr-old" aria-label="Precio normal $135.000">$135.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Corona%20navide%C3%B1a%20con%20el%20Descuento%20por%20Navidad%20%28%24110.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    disponibilidad: "✓ Entrega inmediata: esta pieza ya está tejida y lista para enviar.",
  },
  "corona-petalos": {
    nombre: "Corona de pétalos",
    categoria: "Navidad",
    imagen: "/elartequeconecta/assets/catalogo/corona-petalos-crema.webp",
    descripcion:
      "Pétalos tejidos a mano con flecos suaves, moño y adornos navideños. Elígela en crema (con líneas rojas y verdes, moño o reno), en verde con flores doradas o en rojo y verde con letrero Welcome.",
    detalles: [
      "Tejida a mano en algodón",
      "5 opciones de color",
      "Adorno de bienvenida, bayas y piñas",
      "Lista para colgar en la puerta",
    ],
    precio:
      '<span class="pc-price promo" data-normal="$205.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$115.000</b><s class="pr-old" aria-label="Precio normal $205.000">$205.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Corona%20de%20p%C3%A9talos%20con%20el%20Descuento%20por%20Navidad%20%28%24115.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    opciones: [
      {
        nombre: "Crema con líneas rojas y verdes",
        imagen: "/elartequeconecta/assets/catalogo/corona-petalos-crema.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Corona%20de%20p%C3%A9talos%20%28Crema%20con%20l%C3%ADneas%20rojas%20y%20verdes%29%20con%20el%20Descuento%20por%20Navidad%20%28%24115.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
      },
      {
        nombre: "Crema y verde con moño",
        imagen: "/elartequeconecta/assets/catalogo/corona-petalos-cremaverde.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Corona%20de%20p%C3%A9talos%20%28Crema%20y%20verde%20con%20mo%C3%B1o%29%20con%20el%20Descuento%20por%20Navidad%20%28%24115.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
      },
      {
        nombre: "Crema y verde con reno",
        imagen: "/elartequeconecta/assets/catalogo/corona-petalos-reno.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Corona%20de%20p%C3%A9talos%20%28Crema%20y%20verde%20con%20reno%29%20con%20el%20Descuento%20por%20Navidad%20%28%24115.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
      },
      {
        nombre: "Verde con flores doradas",
        imagen: "/elartequeconecta/assets/catalogo/corona-petalos-verde.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Corona%20de%20p%C3%A9talos%20%28Verde%20con%20flores%20doradas%29%20con%20el%20Descuento%20por%20Navidad%20%28%24115.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
      },
      {
        nombre: "Rojo y verde con Welcome",
        imagen: "/elartequeconecta/assets/catalogo/corona-petalos-rojoverde.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Corona%20de%20p%C3%A9talos%20%28Rojo%20y%20verde%20con%20Welcome%29%20con%20el%20Descuento%20por%20Navidad%20%28%24115.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
      },
    ],
    disponibilidad: "Tejida a mano por pedido: entrega en 10 días hábiles.",
  },
  "corona-sencilla": {
    nombre: "Corona sencilla bicolor",
    categoria: "Navidad",
    imagen: "/elartequeconecta/assets/catalogo/corona-sencilla-v5.webp",
    descripcion:
      "Un aro forrado nudo a nudo en rojo y verde, con piñas y bayas. Sencilla, alegre y fácil de combinar.",
    detalles: ["Nudos en dos colores", "Adorno de bienvenida, bayas y piñas", "Cordón para colgar"],
    precio:
      '<span class="pc-price promo" data-normal="$105.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$85.000</b><s class="pr-old" aria-label="Precio normal $105.000">$105.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Corona%20sencilla%20bicolor%20con%20el%20Descuento%20por%20Navidad%20%28%2485.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    disponibilidad: "Tejida a mano por pedido: entrega en 10 días hábiles.",
  },
  "caja-navidena": {
    nombre: "Caja navideña",
    categoria: "Navidad",
    imagen: "/elartequeconecta/assets/catalogo/caja-navidena-natural.webp",
    descripcion:
      "Cuatro adornos tejidos a mano en una caja lista para regalar: reno, ángel con alas de madera, gnomo y árbol o adorno de yute.",
    detalles: [
      "4 adornos de macramé",
      "Tres opciones: tonos naturales, rojo navideño o verde navideño",
      "Presentación en caja kraft con papel navideño",
    ],
    precio:
      '<span class="pc-price promo" data-normal="$130.000"><span class="pr-tag"><svg class="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"/></svg><span class="t-pre">Descuento por </span>Navidad</span><span class="pr-row"><b class="pr-now">$85.000</b><s class="pr-old" aria-label="Precio normal $130.000">$130.000</s></span></span>',
    whatsapp:
      "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Caja%20navide%C3%B1a%20con%20el%20Descuento%20por%20Navidad%20%28%2485.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
    opciones: [
      {
        nombre: "Opción 1 · Tonos naturales",
        imagen: "/elartequeconecta/assets/catalogo/caja-navidena-natural.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Caja%20navide%C3%B1a%20%28Opci%C3%B3n%201%20%C2%B7%20Tonos%20naturales%29%20con%20el%20Descuento%20por%20Navidad%20%28%2485.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
      },
      {
        nombre: "Opción 2 · Rojo navideño",
        imagen: "/elartequeconecta/assets/catalogo/caja-navidena-roja.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Caja%20navide%C3%B1a%20%28Opci%C3%B3n%202%20%C2%B7%20Rojo%20navide%C3%B1o%29%20con%20el%20Descuento%20por%20Navidad%20%28%2485.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
      },
      {
        nombre: "Opción 3 · Verde navideño",
        imagen: "/elartequeconecta/assets/catalogo/caja-navidena-verde.webp",
        whatsapp:
          "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Me%20interesa%20la%20pieza%20Caja%20navide%C3%B1a%20%28Opci%C3%B3n%203%20%C2%B7%20Verde%20navide%C3%B1o%29%20con%20el%20Descuento%20por%20Navidad%20%28%2485.000%29.%20%C2%BFMe%20cuentas%20colores%20disponibles%20y%20tiempo%20de%20entrega%3F",
      },
    ],
    disponibilidad: "✓ Entrega inmediata: esta pieza ya está tejida y lista para enviar.",
  },
};
