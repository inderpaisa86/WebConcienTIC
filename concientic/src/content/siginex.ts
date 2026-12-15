// Copy de la landing Siginex v2 (/laboratorios/siginex).
// Prosa: entregables_v8/docs/reference-v14/siginex.html. Números, precios, ítems de planes,
// enlaces y nombres de niveles: landing de producción v13 (archivada en
// docs/_archivo-v13/laboratorios/siginex.html). Diferencias en
// .agents/tasks/concientic-v8/siginex-inventario.md.
// Las fichas de las 12 normas viven en ./normas.ts.

export const sxDemo = "https://siginex.vercel.app/diagnostico";

export const sxMeta = {
  title: "Siginex · Autodiagnóstico de tu Sistema de Gestión Integral | ConcienTIC",
  description:
    "Siginex es el laboratorio de ConcienTIC que mide el cumplimiento normativo y la madurez de tu Sistema de Gestión Integral con IA: 521 preguntas, 9 módulos, benchmark sectorial y plan de mejora.",
  ruta: "/laboratorios/siginex",
  imagen: "/guardians/locky.png",
} as const;

export const sxLabBar = {
  nombre: "Siginex · Gestión inteligente",
  anclas: [
    { label: "Cómo funciona", href: "#como" },
    { label: "Producto", href: "#producto" },
    { label: "Benchmark", href: "#benchmark" },
    { label: "Precios", href: "#precios" },
  ],
  cta: { label: "Ver demo →", href: sxDemo },
} as const;

export const sxHero = {
  pill: "Laboratorio 01 · Autodiagnóstico SGI · Colombia",
  titulo: "Conoce el nivel real de tu",
  destacado: "Sistema de Gestión Integral.",
  lead: "Siginex evalúa con IA el cumplimiento normativo y la madurez de tu organización con 521 preguntas ancladas a la norma colombiana e ISO. Te muestra tus brechas, tu posición frente al sector y un plan para cerrarlas.",
  ctaPrincipal: { label: "Ver demo →", href: sxDemo },
  ctaSecundario: { label: "Ver cómo funciona", href: "#como" },
  modulosLabel: "Módulos",
  modulos: [
    { label: "SG-SST" },
    { label: "Ambiental" },
    { label: "Calidad" },
    { label: "Riesgos" },
    { label: "Cumplimiento" },
    { label: "Datos" },
    { label: "Gobierno" },
    { label: "ESG", nuevo: true },
    { label: "Gobernanza de IA", nuevo: true },
  ],
} as const;

export const sxTablero = {
  label: "Vista ilustrativa del tablero",
  titulo: "Tablero SGI",
  etiqueta: "Vista ilustrativa",
  kpis: [
    { label: "Score global", valor: "78", unidad: "/100", detalle: "Nivel 4 · Optimizado" },
    { label: "Frente a tu sector", valor: "P72", detalle: "+6,4 sobre la media" },
  ],
  areas: [
    { label: "SG-SST", valor: 86, color: "var(--ct-byte)" },
    { label: "Cumplimiento", valor: 72, color: "var(--ct-cyan)" },
    { label: "Protección de datos", valor: 64, color: "var(--ct-lex)" },
    { label: "Gobernanza de IA", valor: 41, color: "var(--ct-nova)" },
  ],
  nota: "Datos de ejemplo.",
  guardianAlt: "Locky, Guardián de la Seguridad Digital",
} as const;

export const sxReto = {
  pill: "El reto",
  titulo: "Gestionar el cumplimiento hoy es",
  destacado: "lento, disperso y riesgoso.",
  items: [
    {
      ico: "📜",
      titulo: "Normativa que cambia",
      texto: "Los requisitos se actualizan sin aviso y es difícil seguirles el paso.",
    },
    {
      ico: "📊",
      titulo: "Autoevaluaciones en Excel",
      texto: "Hojas de cálculo sin trazabilidad entre la norma y la evidencia.",
    },
    {
      ico: "⚖️",
      titulo: "Riesgo de sanciones",
      texto: "Una brecha que nadie vio a tiempo puede salir cara.",
    },
    {
      ico: "🧱",
      titulo: "Sistemas en silos",
      texto: "SST, calidad, ambiental y datos se gestionan por separado.",
    },
    {
      ico: "🌱",
      titulo: "Nuevas exigencias",
      texto: "Sostenibilidad e IA llegan sin un marco claro para medirlas.",
    },
    {
      ico: "🧭",
      titulo: "Sin punto de comparación",
      texto: "No sabes si tu nivel es bueno frente a organizaciones como la tuya.",
    },
  ],
} as const;

export const sxSolucion = {
  pill: "La solución",
  titulo: "Una capa de inteligencia",
  destacado: "para todo tu SGI.",
  lead: "Unifica nueve sistemas, mide cumplimiento y madurez con IA, te compara con tu sector y te propone acciones para cerrar brechas. Siempre con una persona tomando las decisiones.",
  puntos: [
    { ico: "🔎", texto: "Diagnóstico inteligente", color: "var(--ct-locky)" },
    { ico: "⚠️", texto: "Brechas normativas", color: "var(--ct-lex)" },
    { ico: "✅", texto: "Plan de mejora", color: "var(--ct-byte)" },
    { ico: "📈", texto: "Benchmark sectorial", color: "var(--ct-nexo)" },
    { ico: "📄", texto: "Reporte ejecutivo", color: "var(--ct-dq)" },
  ],
  cifras: [
    { valor: "521", texto: "preguntas ancladas a la norma", color: "var(--ct-locky)" },
    { valor: "9", texto: "módulos, incluidos ESG e IA", color: "var(--ct-nexo)" },
    { valor: "34", texto: "preguntas que se ajustan a tu perfil", color: "var(--ct-byte)" },
    { valor: "5", texto: "niveles de madurez", color: "var(--ct-dq)" },
  ],
} as const;

export const sxComo = {
  pill: "Cómo funciona",
  titulo: "Cuatro pasos.",
  destacado: "Un plan accionable.",
  pasos: [
    {
      titulo: "Perfila",
      texto:
        "Indicas tus condiciones (permiso ambiental, SAGRILAFT, PTEE, RNBD) y el banco de preguntas se ajusta: solo respondes lo que te aplica.",
      color: "var(--ct-locky)",
    },
    {
      titulo: "Responde",
      texto: "Por módulos, en escala 0-1-2: no cumple, cumple parcialmente o cumple.",
      color: "var(--ct-nexo)",
    },
    {
      titulo: "Descubre",
      texto: "Tu score, tu nivel de madurez, tus brechas y tu posición frente al sector.",
      color: "var(--ct-dq)",
    },
    {
      titulo: "Actúa",
      texto: "Ejecutas un plan con responsables, prioridades, plazos y rutas de aprendizaje.",
      color: "var(--ct-byte)",
    },
  ],
} as const;

export const sxProducto = {
  pill: "Producto",
  titulo: "Todo lo que necesitas",
  destacado: "para gestionar con criterio.",
  lead: "Cada capacidad la acompaña el Guardián de la competencia que pone en juego.",
  etiquetaNuevo: "Nuevo módulo",
  tarjetas: [
    {
      guardian: "lex",
      nombre: "Lex",
      color: "var(--ct-lex)",
      titulo: "521 preguntas ancladas a la norma",
      texto:
        "Trazabilidad completa: norma → requisito → pregunta. SG-SST desde el Decreto 1072 y la Resolución 0312, más ISO y legislación colombiana.",
    },
    {
      guardian: "byte",
      nombre: "Byte",
      color: "var(--ct-byte)",
      titulo: "Scoring de cumplimiento y madurez",
      texto:
        "Del nivel 1 al 5, por módulo y global, ponderado y sin contar lo que no te aplica. Tablero, radar y bandas de cumplimiento.",
    },
    {
      guardian: "nova",
      nombre: "Nova",
      color: "var(--ct-nova)",
      titulo: "Plan de mejora accionable",
      texto:
        "Responsables, prioridades y plazos, y una ruta de aprendizaje para el equipo, con exportación a PDF y Excel.",
    },
    {
      guardian: "emi",
      nombre: "Emi",
      color: "var(--ct-emi)",
      titulo: "Sostenibilidad / ESG",
      texto:
        "Preparación para el reporte bajo NIIF S1 y S2 (ISSB) y las expectativas de la Superintendencia Financiera.",
      nuevo: true,
    },
    {
      guardian: "locky",
      nombre: "Locky",
      color: "var(--ct-locky)",
      titulo: "Gobernanza de IA",
      texto: "Mide cómo gobiernas la IA con referencia a ISO/IEC 42001.",
      nuevo: true,
    },
    {
      guardian: "detective-dq",
      nombre: "Detective DQ",
      color: "var(--ct-dq)",
      titulo: "Reporte ejecutivo e histórico",
      texto:
        "Un resumen narrativo con lo que la gerencia necesita ver, y cómo evoluciona en el tiempo.",
    },
  ],
} as const;

export const sxBenchmark = {
  pill: "Benchmark",
  titulo: "Compara tu score",
  destacado: "con tu sector.",
  lead: "Módulo por módulo, con tu percentil frente a organizaciones como la tuya.",
  curva: {
    titulo: "Distribución del sector",
    etiqueta: "Datos sintéticos",
    ariaLabel:
      "Curva de distribución del sector con percentiles 25, 50 y 75 y la posición de tu organización en el percentil 72",
    percentiles: ["P25", "Mediana", "P75"],
    marcador: "Tu organización",
    marcadorValor: "78/100 · P72",
    nota: "La demostración usa datos sintéticos de 60 empresas en 5 sectores. En producción el benchmark se calcula con diagnósticos reales.",
  },
  reglas: [
    {
      titulo: "Comparación justa.",
      texto:
        "Solo mostramos agregados de sectores con 5 o más empresas. Nunca se exponen datos de una empresa individual.",
      color: "var(--ct-locky)",
    },
    {
      titulo: "Las brechas priorizan.",
      texto: "Si tu módulo está por debajo del sector, sube su prioridad en el plan de mejora.",
      color: "var(--ct-nova)",
    },
    {
      titulo: "Mercado a la vista.",
      texto:
        "Además de tu sector, ves el nivel tecnológico de las herramientas de gestión del mercado.",
      color: "var(--ct-dq)",
    },
  ],
} as const;

/**
 * Modelo de madurez tecnológica: nombres y conteos de producción (NIVELES de la landing v13).
 * Producción no muestra los nombres de las herramientas (MOSTRAR_NOMBRES_MERCADO = false),
 * así que aquí solo se guardan los conteos por origen.
 */
export const sxMadurez = {
  titulo: "Modelo de madurez tecnológica",
  texto:
    "Del papel y Excel a la inteligencia predictiva: ¿en qué nivel están las herramientas con las que gestionas?",
  ariaLabel: "Cinco niveles de madurez",
  producto: "Siginex",
  niveles: [
    {
      n: 1,
      nombre: "Manual",
      descripcion: "Papel y Excel",
      origenes: [],
      nota: "Donde empieza la mayoría",
      color: "#94A3B8",
    },
    {
      n: 2,
      nombre: "Digital básico",
      descripcion: "Registro digital sin integración",
      origenes: [{ cantidad: 2, origen: "Colombia" }],
      color: "var(--ct-nexo)",
    },
    {
      n: 3,
      nombre: "Integrado",
      descripcion: "Varios sistemas en una plataforma",
      origenes: [{ cantidad: 2, origen: "Colombia" }],
      color: "var(--ct-locky)",
    },
    {
      n: 4,
      nombre: "Automatizado",
      descripcion: "Flujos y alertas automáticas",
      origenes: [
        { cantidad: 1, origen: "España / LATAM" },
        { cantidad: 1, origen: "Brasil / LATAM" },
        { cantidad: 1, origen: "Global" },
      ],
      color: "var(--ct-dq)",
    },
    {
      n: 5,
      nombre: "Inteligente (IA)",
      descripcion: "Predice, prioriza y vigila",
      origenes: [
        { cantidad: 1, origen: "Chile / LATAM" },
        { cantidad: 1, origen: "Global" },
      ],
      siginex: true,
      color: "var(--ct-nova)",
    },
  ],
  fuente:
    "Fuente: análisis de mercado de ConcienTIC sobre 9 herramientas de Colombia, LATAM y globales (2026).",
} as const;

export const sxNormas = {
  pill: "Estándares",
  titulo: "Cada pregunta responde a",
  destacado: "un requisito normativo.",
  /** Leyenda visible: texto literal de la referencia; el color sale de tiposNorma. */
  leyenda: [
    { tipo: "co", label: "Ley o norma colombiana" },
    { tipo: "iso", label: "Norma ISO de sistema de gestión" },
    { tipo: "ss", label: "Regulación Supersociedades" },
    { tipo: "int", label: "Estándar internacional de reporte" },
  ],
  /** Orden y etiqueta de los 12 botones (claves de normas.ts). */
  orden: [
    { clave: "d1072", label: "Decreto 1072 de 2015" },
    { clave: "r0312", label: "Resolución 0312 de 2019" },
    { clave: "i9001", label: "ISO 9001" },
    { clave: "i14001", label: "ISO 14001" },
    { clave: "i45001", label: "ISO 45001" },
    { clave: "i27001", label: "ISO/IEC 27001" },
    { clave: "i31000", label: "ISO 31000" },
    { clave: "i42001", label: "ISO/IEC 42001" },
    { clave: "l1581", label: "Ley 1581 de 2012" },
    { clave: "sagrilaft", label: "SAGRILAFT" },
    { clave: "ptee", label: "PTEE" },
    { clave: "niifs", label: "NIIF S1 y S2 (ISSB)" },
  ],
  pista: "Toca cualquier norma para ver de qué se trata, a quién aplica y qué aporta.",
  ficha: {
    que: "Qué es",
    quien: "A quién aplica",
    aporta: "Qué aporta",
    riesgo: "Si no se gestiona",
    mide: "Cómo lo mide Siginex · ",
    aviso:
      "Información de referencia, no constituye asesoría jurídica. Verifica siempre la versión vigente con la entidad emisora.",
    anterior: "← Anterior",
    siguiente: "Siguiente →",
    cerrar: "Cerrar",
  },
} as const;

export const sxPerfiles = {
  pill: "Para quién",
  titulo: "Una herramienta,",
  destacado: "cuatro miradas.",
  perfiles: [
    {
      titulo: "Responsable de SG-SST",
      texto: "Identifica tus fallas frente a la Resolución 0312 sin consolidar hojas de cálculo.",
      color: "var(--ct-locky)",
      guardian: { slug: "locky", alt: "" },
    },
    {
      titulo: "Líder de Calidad",
      texto: "Convierte cada brecha en una tarea con responsable y plazo.",
      color: "var(--ct-byte)",
      guardian: { slug: "byte", alt: "" },
    },
    {
      titulo: "Oficial de Cumplimiento",
      texto: "Integra SAGRILAFT, PTEE y protección de datos con trazabilidad.",
      color: "var(--ct-lex)",
      guardian: { slug: "lex", alt: "" },
    },
    {
      titulo: "Gerencia",
      texto: "Recibe un reporte ejecutivo y la comparación con tu sector.",
      color: "var(--ct-dq)",
      guardian: { slug: "detective-dq", alt: "" },
    },
  ],
} as const;

/** Planes: precios e ítems de producción; subtítulos de la referencia v14. */
export const sxPrecios = {
  pill: "Precios",
  titulo: "Empieza gratis.",
  destacado: "Crece cuando lo necesites.",
  planes: [
    {
      nombre: "Diagnóstico",
      precio: "Gratis",
      sub: "Para conocer tu punto de partida.",
      items: [
        "1 diagnóstico completo en 9 módulos",
        "Tablero y radar de madurez",
        "Brechas normativas",
      ],
      accion: { tipo: "demo", label: "Ver demo", href: sxDemo },
    },
    {
      nombre: "Profesional",
      etiqueta: "Más popular",
      precio: "$350.000",
      precioDetalle: "/ mes COP + IVA",
      sub: "Facturado como prestación de servicios por consultor experto.",
      items: [
        "Diagnósticos ilimitados",
        "Plan de mejora con responsables y plazos",
        "Reporte ejecutivo e histórico",
        "Exportación PDF y Excel",
        "Vigilancia normativa",
      ],
      accion: { tipo: "ventas", plan: "Profesional" },
      destacado: true,
    },
    {
      nombre: "Empresa",
      precio: "A medida",
      sub: "Para grupos y organizaciones grandes.",
      items: [
        "Multiempresa y roles",
        "API e integraciones",
        "Benchmark sectorial",
        "Soporte dedicado",
      ],
      accion: { tipo: "ventas", plan: "Empresa" },
    },
  ],
  nota: "Precios en pesos colombianos (COP). El diagnóstico es orientativo y no sustituye una auditoría formal.",
} as const;

export const sxVentas = {
  boton: "Hablar con ventas",
  titulo: "Hablemos",
  texto: "Déjanos tus datos y te contactamos para conversar sobre el plan que necesitas.",
  eyebrow: "Plan",
} as const;

export const sxAprende = {
  titulo: "¿Quieres saber cómo se construyó Siginex?",
  texto:
    "En la Academia ConcienTIC enseñamos la diferencia entre un software y un sistema inteligente, con Siginex como caso de uso real.",
  cta: { label: "Ver el programa →", href: "/laboratorios/academia#programas" },
} as const;

export const sxCierre = {
  titulo: "Lleva tu Sistema de Gestión Integral",
  destacado: "al siguiente nivel.",
  texto: "Explora la demo sin instalar nada y descubre tu nivel de cumplimiento hoy.",
  demo: { label: "Ver demo →", href: sxDemo },
  plan: "Profesional",
  guardianes: [
    { slug: "lex", alt: "" },
    { slug: "locky", alt: "Locky" },
    { slug: "byte", alt: "" },
  ],
} as const;
