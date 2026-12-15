// Copy literal de entregables_v8/docs/reference-v14/emprendimiento-creativo.html.
// Las cadenas pueden contener <b>…</b>; se renderizan con TextoConEnfasis (sin HTML crudo).
// Los enlaces a https://www.concientic.com/<ruta> de la referencia se escriben root-relative.

export const ecMeta = {
  title: "Emprendimiento creativo · De las manos a lo digital | ConcienTIC",
  description:
    "Laboratorio de Emprendimiento creativo de ConcienTIC: una ruta de 10 pasos, con IA, para llevar tu emprendimiento creativo a lo digital sin perder tu tiempo para crear.",
  ruta: "/laboratorios/emprendimiento-creativo",
  imagen: "/guardians/nova.png",
} as const;

/** Destino de todos los CTA principales de la página (pregunta 5: /elartequeconecta). */
export const ecDestino = "/elartequeconecta";

export const ecLabBar = {
  nombre: "Emprendimiento creativo",
  anclas: [
    { label: "Cómo funciona", href: "#como" },
    { label: "La ruta", href: "#ruta" },
    { label: "Con IA", href: "#tiempo" },
    { label: "Para quién", href: "#para-quien" },
  ],
  cta: { prefijo: "Ir a", label: "El Arte que Conecta →", href: ecDestino },
} as const;

export const ecHero = {
  pill: "Laboratorio ConcienTIC · Emprendimiento creativo",
  titulo: "Lleva tu emprendimiento creativo",
  destacado: "de las manos a lo digital.",
  lead: "Una ruta de 10 pasos, acompañada por IA, para ordenar tu marca, tus precios, tu vitrina y tu contenido. La tecnología hace lo repetitivo y tu tiempo vuelve a lo que solo tú sabes hacer: <b>crear</b>.",
  ctaRuta: { label: "Ver la ruta paso a paso", href: "#ruta" },
  ctaArte: { label: "Ir a El Arte que Conecta →", href: ecDestino },
  fasesLabel: "Fases de la ruta",
  fases: [
    { label: "Ordena", color: "var(--ct-byte)" },
    { label: "Construye", color: "var(--ct-nova)" },
    { label: "Crece", color: "var(--ct-dq)" },
    { label: "La IA trabaja de fondo", color: "#2ecc71" },
  ],
} as const;

export type EstadoSemaforo = "ok" | "mid" | "no";

export const ecDiagnostico = {
  label: "Vista ilustrativa del diagnóstico",
  titulo: "Mi diagnóstico",
  etiqueta: "Vista ilustrativa",
  porcentaje: 55,
  resumenTitulo: "Tu emprendimiento va en camino",
  resumen: "3 pasos completos, 5 incompletos y 2 por empezar.",
  // Orden literal de la referencia (rejilla de 2 columnas).
  semaforo: [
    { estado: "ok", texto: "01 Quién soy" },
    { estado: "mid", texto: "06 Contenido" },
    { estado: "ok", texto: "02 Mi marca" },
    { estado: "mid", texto: "07 Ventas y clientes" },
    { estado: "ok", texto: "03 Lo que ofrezco" },
    { estado: "no", texto: "08 Operación" },
    { estado: "mid", texto: "04 Costos y precios" },
    { estado: "no", texto: "09 Cifras" },
    { estado: "mid", texto: "05 Mi vitrina" },
    { estado: "mid", texto: "Sistema" },
  ] satisfies readonly { estado: EstadoSemaforo; texto: string }[],
  nota: "Semáforo basado en el primer diagnóstico real del laboratorio (dic 2026).",
  burbuja: "¡Vamos paso a paso!",
  guardianAlt: "Nova, Guardián de la Innovación Digital",
} as const;

export const ecProblema = {
  pill: "El reto",
  titulo: "Crear con las manos es lo tuyo.",
  destacado: "Lo digital se vuelve un enredo.",
  lead: "La mayoría de los emprendimientos creativos no fallan por su producto, sino por todo lo que hay alrededor.",
  items: [
    {
      ico: "🗂️",
      titulo: "Todo está disperso",
      texto: "Fotos en el celular, facturas en el correo, precios en la cabeza.",
    },
    {
      ico: "🧮",
      titulo: "Precios a ojo",
      texto: "Sin costeo claro, se vende sin saber cuánto se gana de verdad.",
    },
    {
      ico: "📱",
      titulo: "Contenido sin plan",
      texto: "Publicar cuando se puede, sin saber qué funciona.",
    },
    {
      ico: "⏳",
      titulo: "Sin tiempo para crear",
      texto: "Diseñar, editar y responder se come las horas del taller.",
    },
    {
      ico: "📉",
      titulo: "Decisiones a ciegas",
      texto: "Las cifras de redes y ventas no se miran ni se convierten en decisiones.",
    },
  ],
} as const;

export const ecSolucion = {
  pill: "La solución",
  titulo: "Un sistema que ordena tu emprendimiento",
  destacado: "y te devuelve tiempo.",
  puntos: [
    {
      color: "var(--ct-byte)",
      texto:
        "<b>Una carpeta por paso.</b> Todo tu negocio en un solo lugar, con un orden que cualquiera entiende.",
    },
    {
      color: "var(--ct-nova)",
      texto: "<b>Un diagnóstico en semáforo.</b> Ves qué tienes, qué está incompleto y qué falta.",
    },
    {
      color: "var(--ct-dq)",
      texto:
        "<b>Una ruta a tu medida.</b> Qué construir primero y en qué orden, según tu punto de partida.",
    },
    {
      color: "var(--ct-emi)",
      texto:
        "<b>IA que trabaja con tu marca.</b> Portadas, reels, textos, catálogo y costeo, siempre con tu voz y tus reglas.",
    },
  ],
  cifras: [
    {
      color: "var(--ct-nova)",
      valor: "10",
      texto: "pasos, de «Empieza aquí» a «Cifras y aprendizajes»",
    },
    { color: "var(--ct-byte)", valor: "1", texto: "Bandeja para dejar todo sin ordenar" },
    {
      color: "var(--ct-dq)",
      valor: "3",
      texto: "estados en tu semáforo: lo tienes, incompleto, falta",
    },
    { color: "var(--ct-emi)", valor: "7", texto: "días por ciclo para vender, operar y medir" },
  ],
} as const;

export const ecComo = {
  pill: "Cómo funciona",
  titulo: "Cuatro movimientos.",
  destacado: "Tú siempre decides.",
  pasos: [
    {
      color: "var(--ct-byte)",
      titulo: "Deposita",
      texto: "Dejas en la Bandeja fotos, precios, facturas, capturas o audios, sin ordenar.",
    },
    {
      color: "var(--ct-nova)",
      titulo: "Diagnostica",
      texto: "El sistema clasifica cada archivo, lo lleva a su carpeta y actualiza tu semáforo.",
    },
    {
      color: "var(--ct-dq)",
      titulo: "Avanza",
      texto: "Sigues tu ruta paso a paso. La IA te propone piezas y tú las validas.",
    },
    {
      color: "var(--ct-emi)",
      titulo: "Mide y mejora",
      texto: "Cada semana miras tus cifras y decides el siguiente ciclo.",
    },
  ],
} as const;

export const ecRuta = {
  pill: "La ruta paso a paso",
  titulo: "De emprendimiento creativo",
  destacado: "a emprendimiento digital.",
  lead: "Esta es la ruta que documentamos en el laboratorio. Toca cada paso para ver qué haces tú y qué hace el sistema.",
  filtrosLabel: "Filtrar por fase",
  filtroTodo: "Toda la ruta",
  verDetalle: "Ver detalle +",
  ocultarDetalle: "Ocultar −",
  fases: [
    {
      id: "ordena",
      filtro: "1 · Ordena",
      etiqueta: "Fase 1 · Ordena",
      texto: "Pones la casa en orden y defines quién eres.",
      color: "var(--ct-byte)",
      guardian: "byte",
      pasos: [
        {
          n: "00",
          titulo: "Empieza aquí",
          meta: "deja todo en la Bandeja.",
          tu: "depositas fotos, precios, facturas, capturas y audios, sin ordenar.",
          sistema:
            "clasifica, lleva cada archivo a su carpeta y actualiza tu diagnóstico y tu ruta.",
        },
        {
          n: "01",
          titulo: "Quién soy",
          meta: "propósito y público en una página.",
          tu: "cuentas tu propósito, tu historia, tu público y tu propuesta de valor.",
          sistema: "hace que cada pieza hable con tu propósito y le hable al público correcto.",
        },
        {
          n: "02",
          titulo: "Mi marca",
          meta: "logo, colores y voz.",
          tu: "defines logo, colores, fuentes, tono y reglas por formato.",
          sistema: "lee tu marca antes de producir cualquier portada, reel, pieza o página.",
        },
      ],
    },
    {
      id: "construye",
      filtro: "2 · Construye",
      etiqueta: "Fase 2 · Construye",
      texto: "Conviertes tu oficio en una oferta clara, bien cobrada y visible.",
      color: "var(--ct-nova)",
      guardian: "nova",
      pasos: [
        {
          n: "03",
          titulo: "Lo que ofrezco",
          meta: "de 5 a 10 fotos buenas de producto.",
          tu: "reúnes fotos y videos de cada producto y sus fichas técnicas.",
          sistema: "arma desde aquí el catálogo, el costeo y el material para tu contenido.",
        },
        {
          n: "04",
          titulo: "Costos y precios",
          meta: "cada producto con su precio bien calculado.",
          tu: "reúnes proveedores, facturas de compra y tus reglas de negocio.",
          sistema: "calcula costo, precio de catálogo, de feria y sugerido.",
        },
        {
          n: "05",
          titulo: "Mi vitrina",
          meta: "catálogo de WhatsApp y perfil de Instagram.",
          tu: "eliges dónde te van a encontrar: sitio, redes, catálogo.",
          sistema:
            "genera y actualiza páginas y catálogo desde tus datos, y revisa la versión móvil y los enlaces.",
        },
      ],
    },
    {
      id: "crece",
      filtro: "3 · Crece",
      etiqueta: "Fase 3 · Crece",
      texto: "Publicas, vendes, operas y mides en ciclos semanales.",
      color: "var(--ct-dq)",
      guardian: "detective-dq",
      pasos: [
        {
          n: "06",
          titulo: "Contenido",
          meta: "tus primeras 9 publicaciones.",
          tu: "grabas tu proceso real y validas lo que se publica.",
          sistema: "produce portadas, reels y textos con tu marca, y registra lo publicado.",
        },
        {
          n: "07",
          titulo: "Ventas y clientes",
          meta: "un ciclo de venta cada semana.",
          tu: "reúnes testimonios, campañas, pedidos y ferias.",
          sistema: "arma campañas, mensajes y el balance de cada evento.",
        },
        {
          n: "08",
          titulo: "Operación",
          meta: "inventario y pagos al día.",
          tu: "registras piezas, equipo, horas y pagos.",
          sistema: "lleva el inventario, el reparto de ventas y los pagos al equipo.",
        },
        {
          n: "09",
          titulo: "Cifras y aprendizajes",
          meta: "una decisión por semana basada en datos.",
          tu: "exportas o capturas las cifras de tus redes, tu sitio y tus ventas.",
          sistema: "analiza qué funciona y te propone decisiones para el siguiente ciclo.",
        },
      ],
    },
  ],
  sistema: {
    n: "10",
    titulo: "Sistema · la IA trabaja de fondo.",
    texto:
      "Guarda la memoria del emprendimiento, la evidencia de cada proceso, el registro de riesgos de IA y las autorizaciones de uso de datos e imagen. No tienes que tocarlo.",
  },
} as const;

export const ecTiempo = {
  pill: "Con IA",
  titulo: "El tiempo",
  destacado: "vuelve a tus manos.",
  texto:
    "En el laboratorio medimos cuánto tomaba cada tarea antes, cuánto toma con IA y en qué se usa el tiempo liberado. Esa evidencia alimenta los cursos de la Academia ConcienTIC.",
  libre: {
    titulo: "¿Y el tiempo liberado?",
    texto: "Vuelve al taller, a enseñar, a la comunidad y a soltar la pantalla.",
    guardianAlt: "Emi",
  },
  comparativa: {
    label: "Comparación de tiempos de referencia",
    antes: "Antes, sin IA",
    despues: "Con IA (tiempo tuyo)",
    // `despues`: ancho de la barra "con IA" en %, literal de la referencia.
    filas: [
      { tarea: "Calendario editorial de 30 días", rango: "8–16 h → 1–2 h", despues: 12.5 },
      { tarea: "Landing o página del sitio", rango: "16–40 h → 2–4 h", despues: 10.7 },
      { tarea: "Reel de proceso editado", rango: "2–4 h → 15–30 min", despues: 12.5 },
      { tarea: "Costeo de una pieza nueva", rango: "1–2 h → 10–15 min", despues: 13.9 },
      { tarea: "Portada de reel o post", rango: "30–60 min → 5–10 min", despues: 16.7 },
      { tarea: "Copy con hashtags", rango: "15–30 min → 5 min", despues: 22 },
    ],
    nota: "Tiempos de referencia en validación: los de «antes» son estimaciones; los de «con IA» son aproximaciones observadas en el laboratorio.",
  },
} as const;

export const ecSistema = {
  pill: "Lo que el sistema hace contigo",
  titulo: "Tareas que hoy te quitan horas,",
  destacado: "resueltas con una instrucción corta.",
  kits: [
    {
      color: "var(--ct-nova)",
      guardian: "nova",
      titulo: "Contenido",
      items: [
        "<b>Portadas</b> con tu marco y tu logo",
        "<b>Reels</b> de proceso, venta y series",
        "<b>Textos</b> y hashtags",
        "<b>Calendario</b> editorial",
      ],
    },
    {
      color: "var(--ct-nexo)",
      guardian: "nexo",
      titulo: "Vitrina",
      items: [
        "<b>Catálogo</b> web y de WhatsApp",
        "<b>Sitio y landings</b> para validar",
        "<b>Revisión</b> móvil y de enlaces",
      ],
    },
    {
      color: "var(--ct-lex)",
      guardian: "lex",
      titulo: "Economía",
      items: [
        "<b>Costeo</b> desde la ficha técnica",
        "<b>Inventario</b> y pagos al equipo",
        "<b>Talleres</b> listos para abrir",
        "<b>Ferias</b>: etiquetas y balance",
      ],
    },
    {
      color: "var(--ct-dq)",
      guardian: "detective-dq",
      titulo: "Medición",
      items: [
        "<b>Informe de cifras</b> cada lunes",
        "<b>Revisión</b> mensual de márgenes",
        "<b>Decisiones</b> para el siguiente ciclo",
      ],
    },
  ],
} as const;

export const ecParaQuien = {
  pill: "Para quién",
  titulo: "Si creas con tus manos,",
  destacado: "esta ruta es para ti.",
  perfiles: [
    {
      color: "var(--ct-byte)",
      ico: "🌱",
      titulo: "Empiezas de cero",
      texto: "Tienes el oficio y quieres un orden claro para empezar a vender en digital.",
    },
    {
      color: "var(--ct-nova)",
      ico: "🧶",
      titulo: "Ya vendes, pero en desorden",
      texto: "Tienes clientes y redes, y necesitas un sistema que te devuelva tiempo.",
    },
    {
      color: "var(--ct-emi)",
      ico: "🤝",
      titulo: "Comunidades creativas",
      texto: "Colectivos y grupos de artesanas que venden juntas en ferias y catálogos.",
    },
    {
      color: "var(--ct-dq)",
      ico: "🎓",
      titulo: "Enseñas tu oficio",
      texto: "Talleristas y formadoras que quieren llevar sus talleres y cursos a lo digital.",
    },
  ],
} as const;

export const ecCaso = {
  pill: "Caso real · Laboratorio piloto",
  titulo: "El Arte que Conecta",
  texto:
    "Una comunidad de tejedoras de macramé en Ibagué es el primer emprendimiento que recorre esta ruta. Lo que aprendemos allí se convierte en el método que compartimos.",
  aprendizajes: [
    {
      titulo: "Aprendizaje 1:",
      texto: "un reel con video real del proceso rinde más que los carruseles muy diseñados.",
    },
    {
      titulo: "Aprendizaje 2:",
      texto: "primero valor, después venta. Un feed en calma conecta mejor.",
    },
    {
      titulo: "Aprendizaje 3:",
      texto: "con un solo lugar para todo, el diagnóstico y la ruta se actualizan solos.",
    },
  ],
  lema: ["Suelta la pantalla.", "Toma el hilo."],
  guardianAlt: "Nova",
} as const;

export const ecResponsable = {
  pill: "IA con responsabilidad",
  titulo: "La IA tiene un papel.",
  destacado: "Tú conservas el protagonismo.",
  items: [
    { titulo: "Tú validas", texto: "Nada se publica sin tu revisión." },
    { titulo: "Nada se borra", texto: "Lo que queda en desuso se aparta y tú decides." },
    {
      titulo: "Datos protegidos",
      texto: "Autorizaciones de datos e imagen según la Ley 1581 de 2012.",
    },
    {
      titulo: "Riesgos gestionados",
      texto: "Registro de riesgos de IA con la norma ISO/IEC 23894.",
    },
  ],
} as const;

export const ecCierre = {
  titulo: "Tu oficio merece",
  destacado: "un sistema.",
  texto:
    "Entra a El Arte que Conecta y conoce, desde adentro, cómo un emprendimiento creativo se vuelve digital sin perder su esencia.",
  cta: { label: "Ir a El Arte que Conecta →", href: ecDestino },
  secundario: { label: "Repasar la ruta", href: "#ruta" },
  guardianes: [
    { slug: "emi", alt: "" },
    { slug: "nova", alt: "Nova" },
    { slug: "byte", alt: "" },
  ],
} as const;
