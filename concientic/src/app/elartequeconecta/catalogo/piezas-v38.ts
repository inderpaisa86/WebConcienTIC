// Datos de las 20 piezas del Catálogo, extraídos de la referencia V3.8 (site/catalogo.html: tarjetas y objeto D del script).
// Precios y textos se copian tal cual. Los enlaces de WhatsApp se arman con mensajeWhatsApp() y coinciden con los de la referencia.

export type PrecioPieza = { ahora: string; normal: string; desde?: boolean };

export type OpcionPieza = { nombre: string; imagen: string; precio?: PrecioPieza };

export type Pieza = {
  id: string;
  /** Valor de data-cat: bolsos, accesorios, hogar o navidad (lo usan los filtros). */
  categoria: string;
  etiquetaCategoria: string;
  nombre: string;
  thumb: string;
  alt: string;
  posicion: string;
  descuento: string;
  imagen: string;
  descripcion: string;
  detalles: string[];
  precio: PrecioPieza;
  entrega: string;
  entregaInmediata: boolean;
  /** Texto de la línea de la tarjeta, por ejemplo "3 versiones". */
  extra?: string;
  /** Precios por opción cuando la pieza tiene dos (Portamacetas). */
  matriz?: { nombre: string; ahora: string; normal: string }[];
  opciones: OpcionPieza[];
};

export const PIEZAS: Pieza[] = [
  {
    "id": "santorini",
    "categoria": "bolsos",
    "etiquetaCategoria": "Bolsos",
    "nombre": "Bolso Santorini",
    "thumb": "/elartequeconecta/assets/catalogo/thumb/santorini-arena-card-v4.webp",
    "alt": "Bolso Santorini en macramé hecho a mano",
    "posicion": "center",
    "descuento": "-25%",
    "imagen": "/elartequeconecta/assets/catalogo/santorini-arena-card-v4.webp",
    "descripcion": "Inspirado en el verano y los tonos naturales. Textura, movimiento y un acabado elegante para cualquier outfit.",
    "detalles": [
      "Piola de brillos de 3 mm",
      "Colores: arena, crema o café con franjas",
      "Cargadera con mosquetones"
    ],
    "precio": {
      "ahora": "$195.000",
      "normal": "$260.000",
      "desde": true
    },
    "entrega": "✓ Entrega inmediata: esta pieza ya está tejida y lista para enviar.",
    "entregaInmediata": true,
    "extra": "3 versiones",
    "opciones": [
      {
        "nombre": "Sin forro · arena",
        "imagen": "/elartequeconecta/assets/catalogo/santorini-arena-v4.webp",
        "precio": {
          "ahora": "$195.000",
          "normal": "$260.000"
        }
      },
      {
        "nombre": "Sin forro · crema",
        "imagen": "/elartequeconecta/assets/catalogo/santorini-crema-v4.webp",
        "precio": {
          "ahora": "$195.000",
          "normal": "$260.000"
        }
      },
      {
        "nombre": "Con forro",
        "imagen": "/elartequeconecta/assets/catalogo/santorini-forro-v4.webp",
        "precio": {
          "ahora": "$230.000",
          "normal": "$305.000"
        }
      }
    ]
  },
  {
    "id": "paris",
    "categoria": "bolsos",
    "etiquetaCategoria": "Bolsos",
    "nombre": "Bolso París",
    "thumb": "/elartequeconecta/assets/catalogo/thumb/paris-sinforro-card-v3.webp",
    "alt": "Bolso París en macramé hecho a mano",
    "posicion": "50% 50%",
    "descuento": "-26%",
    "imagen": "/elartequeconecta/assets/catalogo/paris-sinforro-card-v3.webp",
    "descripcion": "Asas de madera en media luna y franjas de color. El bolso que más preguntas recibe en la calle.",
    "detalles": [
      "Cordón de algodón de 3 mm",
      "Asas en media luna",
      "Siempre con forro; opción con cremallera",
      "Colores: crudo con franja naranja o verde, o café con franja mostaza"
    ],
    "precio": {
      "ahora": "$175.000",
      "normal": "$235.000",
      "desde": true
    },
    "entrega": "✓ Entrega inmediata: esta pieza ya está tejida y lista para enviar.",
    "entregaInmediata": true,
    "extra": "3 versiones",
    "opciones": [
      {
        "nombre": "Con forro · naranja",
        "imagen": "/elartequeconecta/assets/catalogo/paris-sinforro-v3.webp",
        "precio": {
          "ahora": "$175.000",
          "normal": "$235.000"
        }
      },
      {
        "nombre": "Con forro · mostaza",
        "imagen": "/elartequeconecta/assets/catalogo/paris-cremallera-v3.webp",
        "precio": {
          "ahora": "$175.000",
          "normal": "$235.000"
        }
      },
      {
        "nombre": "Con forro y cremallera",
        "imagen": "/elartequeconecta/assets/catalogo/paris-conforro-v3.webp",
        "precio": {
          "ahora": "$185.000",
          "normal": "$245.000"
        }
      }
    ]
  },
  {
    "id": "bahia",
    "categoria": "bolsos",
    "etiquetaCategoria": "Bolsos",
    "nombre": "Bolso Bahía",
    "thumb": "/elartequeconecta/assets/catalogo/thumb/bol-bahia-v4.webp",
    "alt": "Bolso Bahía en macramé hecho a mano",
    "posicion": "center",
    "descuento": "-12%",
    "imagen": "/elartequeconecta/assets/catalogo/bol-bahia-v4.webp",
    "descripcion": "Nudos planos que forman una textura firme, nudos mágicos en cordón de brillo y flecos boho. Incluye llavero tejido.",
    "detalles": [
      "Algodón 3 mm verde pistacho + brillo dorado",
      "Asas redondas de madera",
      "Llavero decorativo incluido"
    ],
    "precio": {
      "ahora": "$145.000",
      "normal": "$165.000"
    },
    "entrega": "✓ Entrega inmediata: esta pieza ya está tejida y lista para enviar.",
    "entregaInmediata": true,
    "opciones": []
  },
  {
    "id": "maxibolso",
    "categoria": "bolsos",
    "etiquetaCategoria": "Bolsos",
    "nombre": "Maxibolso",
    "thumb": "/elartequeconecta/assets/catalogo/thumb/bol-maxibolso.webp",
    "alt": "Maxibolso en macramé hecho a mano",
    "posicion": "50% 50%",
    "descuento": "-14%",
    "imagen": "/elartequeconecta/assets/catalogo/bol-maxibolso.webp",
    "descripcion": "Amplio, liviano y con flecos largos. Para el día a día, la playa o tus días más relajados.",
    "detalles": [
      "Trapillo doble pluma, suave y elástico",
      "Tejido en nudo cuadrado",
      "Llavero decorativo"
    ],
    "precio": {
      "ahora": "$240.000",
      "normal": "$280.000"
    },
    "entrega": "Tejida a mano por pedido: entrega en 10 días hábiles.",
    "entregaInmediata": false,
    "opciones": []
  },
  {
    "id": "maxitula",
    "categoria": "bolsos",
    "etiquetaCategoria": "Bolsos",
    "nombre": "Maxitula",
    "thumb": "/elartequeconecta/assets/catalogo/thumb/bol-maxitula.webp",
    "alt": "Maxitula en macramé hecho a mano",
    "posicion": "50% 60%",
    "descuento": "-50%",
    "imagen": "/elartequeconecta/assets/catalogo/bol-maxitula.webp",
    "descripcion": "Una tula grande y resistente que combina con todo y lleva todo lo que necesitas.",
    "detalles": [
      "Tejido a mano en macramé",
      "Colores a elección"
    ],
    "precio": {
      "ahora": "$225.000",
      "normal": "$450.000"
    },
    "entrega": "✓ Entrega inmediata: esta pieza ya está tejida y lista para enviar.",
    "entregaInmediata": true,
    "opciones": []
  },
  {
    "id": "verona",
    "categoria": "bolsos",
    "etiquetaCategoria": "Bolsos",
    "nombre": "Tula Verona",
    "thumb": "/elartequeconecta/assets/catalogo/thumb/bol-tula-verona-v4.webp",
    "alt": "Tula Verona en macramé hecho a mano",
    "posicion": "center",
    "descuento": "-40%",
    "imagen": "/elartequeconecta/assets/catalogo/bol-tula-verona-v4.webp",
    "descripcion": "Bolso tipo saquito ajustable con patrones geométricos y cargadera trenzada. Práctico, elegante y versátil.",
    "detalles": [
      "Cordón de brillos de 2 mm",
      "Cierre ajustable",
      "Cargadera trenzada"
    ],
    "precio": {
      "ahora": "$200.000",
      "normal": "$335.000"
    },
    "entrega": "Tejida a mano por pedido: entrega en 10 días hábiles.",
    "entregaInmediata": false,
    "opciones": []
  },
  {
    "id": "strap",
    "categoria": "accesorios",
    "etiquetaCategoria": "Accesorios",
    "nombre": "Strap para celular",
    "thumb": "/elartequeconecta/assets/catalogo/thumb/strap.webp",
    "alt": "Strap para celular en macramé hecho a mano",
    "posicion": "50% 50%",
    "descuento": "-27%",
    "imagen": "/elartequeconecta/assets/catalogo/strap.webp",
    "descripcion": "Tu celular siempre a mano, colgado al hombro o cruzado. Funcional, tendencia y personalizable.",
    "detalles": [
      "Cordón de poliéster de 4 mm en dos colores",
      "2 mosquetones metálicos",
      "Largo a tu medida"
    ],
    "precio": {
      "ahora": "$55.000",
      "normal": "$75.000"
    },
    "entrega": "Tejida a mano por pedido: entrega en 10 días hábiles.",
    "entregaInmediata": false,
    "opciones": []
  },
  {
    "id": "corazon",
    "categoria": "accesorios",
    "etiquetaCategoria": "Accesorios",
    "nombre": "Llavero Corazón",
    "thumb": "/elartequeconecta/assets/catalogo/thumb/bol-corazon.webp",
    "alt": "Llavero Corazón en macramé hecho a mano",
    "posicion": "50% 50%",
    "descuento": "-17%",
    "imagen": "/elartequeconecta/assets/catalogo/bol-corazon.webp",
    "descripcion": "Un detalle pequeño y lleno de cariño. Ideal para regalar o para acompañar tu bolso.",
    "detalles": [
      "Varios colores disponibles",
      "Herraje metálico"
    ],
    "precio": {
      "ahora": "$25.000",
      "normal": "$30.000"
    },
    "entrega": "Tejida a mano por pedido: entrega en 10 días hábiles.",
    "entregaInmediata": false,
    "opciones": []
  },
  {
    "id": "infinito",
    "categoria": "accesorios",
    "etiquetaCategoria": "Accesorios",
    "nombre": "Llavero Infinito",
    "thumb": "/elartequeconecta/assets/catalogo/thumb/bol-infinito.webp",
    "alt": "Llavero Infinito en macramé hecho a mano",
    "posicion": "50% 45%",
    "descuento": "-29%",
    "imagen": "/elartequeconecta/assets/catalogo/bol-infinito.webp",
    "descripcion": "Diseño de nudo infinito con detalles naturales. Perfecto para intercambios de regalos.",
    "detalles": [
      "Varios colores disponibles",
      "Herraje metálico"
    ],
    "precio": {
      "ahora": "$25.000",
      "normal": "$35.000"
    },
    "entrega": "Tejida a mano por pedido: entrega en 10 días hábiles.",
    "entregaInmediata": false,
    "opciones": []
  },
  {
    "id": "espejo",
    "categoria": "hogar",
    "etiquetaCategoria": "Hogar",
    "nombre": "Espejo bohemio",
    "thumb": "/elartequeconecta/assets/catalogo/thumb/espejo-v3.webp",
    "alt": "Espejo bohemio en macramé hecho a mano",
    "posicion": "center",
    "descuento": "-26%",
    "imagen": "/elartequeconecta/assets/catalogo/espejo-v3.webp",
    "descripcion": "Luz y textura para tu entrada o habitación. Una pieza tejida con precisión y simetría.",
    "detalles": [
      "5 tamaños: de 25 a 65 cm de diámetro",
      "Aro de madera y espejo redondo",
      "Algodón retorcido crudo y cuentas de madera"
    ],
    "precio": {
      "ahora": "$70.000",
      "normal": "$95.000",
      "desde": true
    },
    "entrega": "Tejida a mano por pedido: entrega en 10 días hábiles.",
    "entregaInmediata": false,
    "extra": "5 tamaños",
    "opciones": [
      {
        "nombre": "25 cm",
        "imagen": "/elartequeconecta/assets/catalogo/espejo-v3.webp",
        "precio": {
          "ahora": "$70.000",
          "normal": "$95.000"
        }
      },
      {
        "nombre": "35 cm",
        "imagen": "/elartequeconecta/assets/catalogo/espejo-v3.webp",
        "precio": {
          "ahora": "$115.000",
          "normal": "$155.000"
        }
      },
      {
        "nombre": "45 cm",
        "imagen": "/elartequeconecta/assets/catalogo/espejo-v3.webp",
        "precio": {
          "ahora": "$170.000",
          "normal": "$225.000"
        }
      },
      {
        "nombre": "55 cm",
        "imagen": "/elartequeconecta/assets/catalogo/espejo-v3.webp",
        "precio": {
          "ahora": "$225.000",
          "normal": "$300.000"
        }
      },
      {
        "nombre": "65 cm",
        "imagen": "/elartequeconecta/assets/catalogo/espejo-v3.webp",
        "precio": {
          "ahora": "$285.000",
          "normal": "$380.000"
        }
      }
    ]
  },
  {
    "id": "portamacetas",
    "categoria": "hogar",
    "etiquetaCategoria": "Hogar",
    "nombre": "Portamacetas",
    "thumb": "/elartequeconecta/assets/catalogo/thumb/porta-coleccion.webp",
    "alt": "Portamacetas en macramé hecho a mano",
    "posicion": "50% 35%",
    "descuento": "-15%",
    "imagen": "/elartequeconecta/assets/catalogo/porta-coleccion.webp",
    "descripcion": "Llena tu casa de vida colgando tus plantas en tonos tierra que conectan con la naturaleza.",
    "detalles": [
      "Algodón retorcido de 4 mm",
      "3 combinaciones: verde salvia (café claro u oscuro) o mostaza",
      "Aro de madera y cuentas"
    ],
    "precio": {
      "ahora": "$55.000",
      "normal": "$65.000",
      "desde": true
    },
    "entrega": "Tejida a mano por pedido: entrega en 10 días hábiles.",
    "entregaInmediata": false,
    "extra": "3 colores",
    "matriz": [
      {
        "nombre": "Sin planta",
        "ahora": "$55.000",
        "normal": "$65.000"
      },
      {
        "nombre": "Con planta y matera",
        "ahora": "$80.000",
        "normal": "$95.000"
      }
    ],
    "opciones": [
      {
        "nombre": "Crudo, café claro y verde salvia",
        "imagen": "/elartequeconecta/assets/catalogo/porta-salvia-claro.webp"
      },
      {
        "nombre": "Crudo, café y verde salvia",
        "imagen": "/elartequeconecta/assets/catalogo/porta-salvia-cafe.webp"
      },
      {
        "nombre": "Crudo, café y mostaza",
        "imagen": "/elartequeconecta/assets/catalogo/porta-mostaza.webp"
      }
    ]
  },
  {
    "id": "prana",
    "categoria": "hogar",
    "etiquetaCategoria": "Hogar",
    "nombre": "Tapiz Prana",
    "thumb": "/elartequeconecta/assets/catalogo/thumb/prana-v3.webp",
    "alt": "Tapiz Prana en macramé hecho a mano",
    "posicion": "center",
    "descuento": "-25%",
    "imagen": "/elartequeconecta/assets/catalogo/prana-v3.webp",
    "descripcion": "Pieza protagonista de gran formato: texturas, ritmo y acentos de color que transforman una pared.",
    "detalles": [
      "Ancho: 150 cm",
      "Alto: 100 a 120 cm aprox.",
      "Algodón crudo 5 mm + 4 tonos de color"
    ],
    "precio": {
      "ahora": "$535.000",
      "normal": "$715.000"
    },
    "entrega": "Tejida a mano por pedido: entrega en 10 días hábiles.",
    "entregaInmediata": false,
    "opciones": []
  },
  {
    "id": "hojas",
    "categoria": "hogar",
    "etiquetaCategoria": "Hogar",
    "nombre": "Tapiz de hojas",
    "thumb": "/elartequeconecta/assets/catalogo/thumb/tapiz-hojas-v3.webp",
    "alt": "Tapiz de hojas en macramé hecho a mano",
    "posicion": "center",
    "descuento": "-25%",
    "imagen": "/elartequeconecta/assets/catalogo/tapiz-hojas-v3.webp",
    "descripcion": "Hojas tejidas en tonos suaves para darle calidez a la sala o la habitación.",
    "detalles": [
      "Tejido a mano en algodón",
      "Colores a elección"
    ],
    "precio": {
      "ahora": "$305.000",
      "normal": "$405.000"
    },
    "entrega": "Tejida a mano por pedido: entrega en 10 días hábiles.",
    "entregaInmediata": false,
    "opciones": []
  },
  {
    "id": "chakras",
    "categoria": "hogar",
    "etiquetaCategoria": "Hogar",
    "nombre": "Mini tapiz de chakras",
    "thumb": "/elartequeconecta/assets/catalogo/thumb/tapiz-chakras-v3.webp",
    "alt": "Mini tapiz de chakras en macramé hecho a mano",
    "posicion": "center",
    "descuento": "-25%",
    "imagen": "/elartequeconecta/assets/catalogo/tapiz-chakras-v3.webp",
    "descripcion": "Un tapiz pequeño lleno de color y significado, ideal para rincones de calma.",
    "detalles": [
      "Formato pequeño",
      "Siete colores de los chakras"
    ],
    "precio": {
      "ahora": "$75.000",
      "normal": "$100.000"
    },
    "entrega": "Tejida a mano por pedido: entrega en 10 días hábiles.",
    "entregaInmediata": false,
    "opciones": []
  },
  {
    "id": "embarrilado",
    "categoria": "hogar",
    "etiquetaCategoria": "Hogar",
    "nombre": "Colgante embarrilado",
    "thumb": "/elartequeconecta/assets/catalogo/thumb/embarrilado.webp",
    "alt": "Colgante embarrilado en macramé hecho a mano",
    "posicion": "50% 40%",
    "descuento": "-14%",
    "imagen": "/elartequeconecta/assets/catalogo/embarrilado.webp",
    "descripcion": "Formas alargadas, trenzados suaves y detalles naturales que transmiten calma y orden.",
    "detalles": [
      "Hilaza y terlenka de colores",
      "Aro de madera",
      "Listo para colgar"
    ],
    "precio": {
      "ahora": "$500.000",
      "normal": "$580.000"
    },
    "entrega": "Tejida a mano por pedido: entrega en 10 días hábiles.",
    "entregaInmediata": false,
    "opciones": []
  },
  {
    "id": "cojin",
    "categoria": "hogar",
    "etiquetaCategoria": "Hogar",
    "nombre": "Cojín tejido",
    "thumb": "/elartequeconecta/assets/catalogo/thumb/cojin-v3.webp",
    "alt": "Cojín tejido en macramé hecho a mano",
    "posicion": "center",
    "descuento": "-24%",
    "imagen": "/elartequeconecta/assets/catalogo/cojin-v3.webp",
    "descripcion": "Una pieza tejida con calma para vestir tu sofá con un detalle hecho a mano.",
    "detalles": [
      "Algodón retorcido crudo de 4 mm",
      "Funda con cremallera",
      "Base en tela de algodón"
    ],
    "precio": {
      "ahora": "$130.000",
      "normal": "$170.000"
    },
    "entrega": "Tejida a mano por pedido: entrega en 10 días hábiles.",
    "entregaInmediata": false,
    "opciones": []
  },
  {
    "id": "corona",
    "categoria": "navidad",
    "etiquetaCategoria": "Navidad",
    "nombre": "Corona navideña",
    "thumb": "/elartequeconecta/assets/catalogo/thumb/nav-corona.webp",
    "alt": "Corona navideña en macramé hecho a mano",
    "posicion": "50% 50%",
    "descuento": "-19%",
    "imagen": "/elartequeconecta/assets/catalogo/nav-corona.webp",
    "descripcion": "Bienvenida tejida para tu puerta esta temporada.",
    "detalles": [
      "Tejida a mano",
      "Detalles navideños"
    ],
    "precio": {
      "ahora": "$110.000",
      "normal": "$135.000"
    },
    "entrega": "✓ Entrega inmediata: esta pieza ya está tejida y lista para enviar.",
    "entregaInmediata": true,
    "opciones": []
  },
  {
    "id": "corona-petalos",
    "categoria": "navidad",
    "etiquetaCategoria": "Navidad",
    "nombre": "Corona de pétalos",
    "thumb": "/elartequeconecta/assets/catalogo/thumb/corona-petalos-crema.webp",
    "alt": "Corona de pétalos en macramé hecho a mano",
    "posicion": "50% 50%",
    "descuento": "-46%",
    "imagen": "/elartequeconecta/assets/catalogo/corona-petalos-crema.webp",
    "descripcion": "Pétalos tejidos a mano con flecos suaves, moño y adornos navideños. Elígela en crema (con líneas rojas y verdes, moño o reno), en verde con flores doradas o en rojo y verde con letrero Welcome.",
    "detalles": [
      "Tejida a mano en algodón · crema 30 cm o verde 35 cm",
      "5 opciones de color",
      "Adorno de bienvenida, bayas y piñas",
      "Lista para colgar en la puerta"
    ],
    "precio": {
      "ahora": "$105.000",
      "normal": "$195.000",
      "desde": true
    },
    "entrega": "Tejida a mano por pedido: entrega en 10 días hábiles.",
    "entregaInmediata": false,
    "extra": "5 colores",
    "opciones": [
      {
        "nombre": "Crema con líneas rojas y verdes",
        "imagen": "/elartequeconecta/assets/catalogo/corona-petalos-crema.webp",
        "precio": {
          "ahora": "$115.000",
          "normal": "$205.000"
        }
      },
      {
        "nombre": "Crema y verde con moño",
        "imagen": "/elartequeconecta/assets/catalogo/corona-petalos-cremaverde.webp",
        "precio": {
          "ahora": "$115.000",
          "normal": "$205.000"
        }
      },
      {
        "nombre": "Crema y verde con reno",
        "imagen": "/elartequeconecta/assets/catalogo/corona-petalos-reno.webp",
        "precio": {
          "ahora": "$115.000",
          "normal": "$205.000"
        }
      },
      {
        "nombre": "Verde con flores doradas",
        "imagen": "/elartequeconecta/assets/catalogo/corona-petalos-verde.webp",
        "precio": {
          "ahora": "$105.000",
          "normal": "$195.000"
        }
      },
      {
        "nombre": "Rojo y verde con Welcome",
        "imagen": "/elartequeconecta/assets/catalogo/corona-petalos-rojoverde.webp",
        "precio": {
          "ahora": "$105.000",
          "normal": "$195.000"
        }
      }
    ]
  },
  {
    "id": "corona-sencilla",
    "categoria": "navidad",
    "etiquetaCategoria": "Navidad",
    "nombre": "Corona sencilla bicolor",
    "thumb": "/elartequeconecta/assets/catalogo/thumb/corona-sencilla-v5.webp",
    "alt": "Corona sencilla bicolor en macramé hecho a mano",
    "posicion": "50% 50%",
    "descuento": "-19%",
    "imagen": "/elartequeconecta/assets/catalogo/corona-sencilla-v5.webp",
    "descripcion": "Un aro forrado nudo a nudo en rojo y verde, con piñas y bayas. Sencilla, alegre y fácil de combinar.",
    "detalles": [
      "Nudos en dos colores",
      "Adorno de bienvenida, bayas y piñas",
      "Cordón para colgar"
    ],
    "precio": {
      "ahora": "$85.000",
      "normal": "$105.000"
    },
    "entrega": "Tejida a mano por pedido: entrega en 10 días hábiles.",
    "entregaInmediata": false,
    "opciones": []
  },
  {
    "id": "caja-navidena",
    "categoria": "navidad",
    "etiquetaCategoria": "Navidad",
    "nombre": "Caja navideña",
    "thumb": "/elartequeconecta/assets/catalogo/thumb/caja-navidena-natural.webp",
    "alt": "Caja navideña en macramé hecho a mano",
    "posicion": "50% 50%",
    "descuento": "-35%",
    "imagen": "/elartequeconecta/assets/catalogo/caja-navidena-natural.webp",
    "descripcion": "Cuatro adornos tejidos a mano en una caja lista para regalar: reno, ángel con alas de madera, gnomo y árbol o adorno de yute.",
    "detalles": [
      "4 adornos de macramé",
      "Tres opciones: tonos naturales, rojo navideño o verde navideño",
      "Presentación en caja kraft con papel navideño"
    ],
    "precio": {
      "ahora": "$85.000",
      "normal": "$130.000"
    },
    "entrega": "✓ Entrega inmediata: esta pieza ya está tejida y lista para enviar.",
    "entregaInmediata": true,
    "extra": "3 colores",
    "opciones": [
      {
        "nombre": "Opción 1 · Tonos naturales",
        "imagen": "/elartequeconecta/assets/catalogo/caja-navidena-natural.webp"
      },
      {
        "nombre": "Opción 2 · Rojo navideño",
        "imagen": "/elartequeconecta/assets/catalogo/caja-navidena-roja.webp"
      },
      {
        "nombre": "Opción 3 · Verde navideño",
        "imagen": "/elartequeconecta/assets/catalogo/caja-navidena-verde.webp"
      }
    ]
  }
];
