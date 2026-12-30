// Copy literal de entregables_v8/docs/reference-v14/academia.html.
// Pregunta 8 (por defecto): no se publica ningún botón ni enlace a Hotmart hasta tener la URL
// real; "En Hotmart" se conserva solo como texto descriptivo del formato Cursos.
import type { guardians } from "@/content/guardians";

export const acMeta = {
  title: "Academia ConcienTIC · Aprende lo que ya probamos | ConcienTIC",
  description:
    "Academia ConcienTIC: cursos, workshops, bootcamps y talleres prácticos construidos con la evidencia real de los laboratorios de ConcienTIC.",
  ruta: "/laboratorios/academia",
  imagen: "/guardians/nexo.png",
} as const;

export const acLabBar = {
  nombre: "Academia ConcienTIC",
  anclas: [
    { label: "Cómo enseñamos", href: "#metodo" },
    { label: "Programas", href: "#programas" },
    { label: "Formatos", href: "#formatos" },
    { label: "Para quién", href: "#para-quien" },
  ],
  cta: { label: "Quiero inscribirme", href: "#inscripcion" },
} as const;

export const acHero = {
  pill: "Laboratorio 05 · Formación",
  titulo: "Aprende lo que",
  destacado: "ya probamos.",
  lead: "La Academia ConcienTIC convierte la evidencia real de nuestros laboratorios en cursos, workshops, bootcamps y talleres prácticos. Aquí no hay teoría de catálogo: cada lección nace de un proceso que hicimos con IA, medimos y documentamos.",
  ctaPrincipal: { label: "Ver los programas", href: "#programas" },
  ctaSecundario: { label: "Cómo enseñamos", href: "#metodo" },
  formatosLabel: "Formatos",
  formatos: [
    { label: "Cursos", color: "var(--ct-nexo)" },
    { label: "Workshops", color: "var(--ct-byte)" },
    { label: "Bootcamps", color: "var(--ct-lex)" },
    { label: "Talleres prácticos", color: "var(--ct-nova)" },
  ],
} as const;

export const acFicha = {
  label: "Ejemplo de ficha de evidencia",
  titulo: "Ficha de evidencia",
  etiqueta: "Caso real · El Arte que Conecta",
  procesoLabel: "Proceso:",
  proceso: "portada de reel o post",
  campos: [
    { color: "#94A3B8", titulo: "Antes, sin IA", texto: "Diseñadora gráfica · 30–60 min" },
    {
      color: "var(--ct-nexo)",
      titulo: "Con IA",
      texto: "Emprendedora + IA · 1–3 min de IA y 5–10 min de revisión",
    },
    {
      color: "var(--ct-byte)",
      titulo: "Tiempo liberado",
      texto: "Vuelve al taller: a crear, a enseñar y a la comunidad",
    },
    {
      color: "var(--ct-lex)",
      titulo: "Riesgo activado",
      texto: "Uso de imagen de personas · control: autorizaciones y Ley 1581",
    },
  ],
  leccion: {
    chip: "→ Lección",
    texto: "Esta ficha se convierte en una clase del taller «Emprendimiento creativo».",
  },
  nota: "Tiempos de referencia en validación.",
  guardianAlt: "Nexo, Guardián de la Conexión",
} as const;

export const acReto = {
  pill: "El reto",
  titulo: "Sobran cursos de IA.",
  destacado: "Faltan casos reales.",
  lead: "Aprender a usar herramientas no es lo mismo que saber cuándo, para qué y con qué riesgos usarlas.",
  items: [
    {
      ico: "📚",
      titulo: "Teoría sin práctica",
      texto: "Cursos que explican la herramienta, pero no muestran un caso de principio a fin.",
    },
    {
      ico: "🌎",
      titulo: "Lejos de tu realidad",
      texto: "Ejemplos de otros países, otros negocios y otros presupuestos.",
    },
    {
      ico: "⏱️",
      titulo: "Promesas sin medida",
      texto: "Todos prometen ahorrar tiempo; pocos muestran cuánto y en qué se usa.",
    },
    {
      ico: "⚠️",
      titulo: "Riesgos ignorados",
      texto: "Datos, derechos e imagen quedan por fuera hasta que hay un problema.",
    },
    {
      ico: "🧩",
      titulo: "Aprender solo",
      texto: "Sin acompañamiento, la mayoría de los cursos se quedan a medias.",
    },
  ],
} as const;

export const acMetodo = {
  pill: "Cómo enseñamos",
  titulo: "Del laboratorio",
  destacado: "al aula.",
  lead: "Cada laboratorio de ConcienTIC registra sus procesos con IA en una ficha de evidencia. La Academia los convierte en formación.",
  pasos: [
    {
      color: "var(--ct-nova)",
      titulo: "Probamos",
      texto:
        "Un laboratorio resuelve un reto real con IA: El Arte que Conecta, Siginex, DQNexus o TutorIA.",
    },
    {
      color: "var(--ct-dq)",
      titulo: "Medimos",
      texto:
        "Cómo se hacía antes sin IA (roles y tiempos) y cómo se hace con IA (roles y tiempo de la IA).",
    },
    {
      color: "var(--ct-byte)",
      titulo: "Cuidamos",
      texto:
        "Qué hacemos con el tiempo liberado como aporte humano y qué riesgos de IA se activan.",
    },
    {
      color: "var(--ct-nexo)",
      titulo: "Enseñamos",
      texto: "La evidencia se vuelve lección, ejercicio y plantilla, para que tú lo repliques.",
    },
  ],
  cita: {
    texto: "“No enseñamos herramientas: enseñamos criterio.”",
    detalle:
      "Cada programa incluye cómo identificar y tratar los riesgos de la IA, según la norma ISO/IEC 23894.",
    guardianAlt: "Lex",
  },
} as const;

type SlugGuardian = (typeof guardians)[number]["slug"];
type FaseProg = { label: string; fondo?: string; oscuro?: boolean };
type ModuloProg = { color: string; titulo: string; detalle?: string; guardian: string };

export type Programa = {
  id: "p1" | "p2" | "p3" | "p4" | "p5";
  tab: string;
  color: string;
  estado: string;
  /** El texto de la etiqueta de estado va en blanco (en la referencia, p2 y p5). */
  estadoClaro?: boolean;
  etiquetas: readonly string[];
  titulo: string;
  descripcion: string;
  llevas: string;
  /** Dos Guardianes que ilustran el programa. */
  guardianes: readonly [SlugGuardian, SlugGuardian];
  fases: readonly FaseProg[];
  modulos: readonly ModuloProg[];
};

export const acProgramas = {
  pill: "Programas",
  titulo: "Rutas que nacen",
  destacado: "de los laboratorios.",
  lead: "Explora cada programa, sus módulos y el Guardián que te acompaña en cada etapa.",
  tablistLabel: "Programas de la Academia",
  llevasLabel: "Te llevas:",
  programas: [
    {
      id: "p1",
      tab: "Emprendimiento creativo",
      color: "var(--ct-nova)",
      estado: "Primer programa · En preparación",
      etiquetas: ["Taller práctico", "Desde El Arte que Conecta"],
      titulo: "Emprendimiento creativo",
      descripcion:
        "Lleva tu emprendimiento creativo de las manos a lo digital con la ruta de 10 pasos que documentamos en el laboratorio. Se enseña desde la práctica, con los Guardianes, y sigue con TutorIA: cápsulas de 10 minutos o menos, una ruta de 10 cápsulas en 3 ejes y retos por familia de oficio.",
      llevas:
        "tu marca, tus precios bien calculados, tu vitrina, tus primeras 9 publicaciones y un ciclo semanal para vender, operar y medir.",
      guardianes: ["nova", "emi"],
      fases: [
        { label: "Ordena", fondo: "var(--ct-byte)", oscuro: true },
        { label: "Construye", fondo: "var(--ct-nova)", oscuro: true },
        { label: "Crece", fondo: "var(--ct-dq)" },
      ],
      modulos: [
        {
          color: "var(--ct-byte)",
          titulo: "Empieza aquí y quién soy",
          detalle: "Todo en un lugar; propósito y público",
          guardian: "Byte · Emi",
        },
        {
          color: "var(--ct-byte)",
          titulo: "Mi marca",
          detalle: "Logo, colores y voz",
          guardian: "Nova",
        },
        {
          color: "var(--ct-nova)",
          titulo: "Lo que ofrezco",
          detalle: "Fotos y fichas de producto",
          guardian: "Nexo",
        },
        {
          color: "var(--ct-nova)",
          titulo: "Costos y precios",
          detalle: "Costeo desde la ficha técnica",
          guardian: "Lex",
        },
        {
          color: "var(--ct-nova)",
          titulo: "Mi vitrina",
          detalle: "Catálogo de WhatsApp e Instagram",
          guardian: "Nexo",
        },
        {
          color: "var(--ct-dq)",
          titulo: "Contenido con IA",
          detalle: "Portadas, reels y textos con tu marca",
          guardian: "Nova",
        },
        {
          color: "var(--ct-dq)",
          titulo: "Ventas, operación y cifras",
          detalle: "Ciclos semanales de decisión",
          guardian: "Detective DQ",
        },
        {
          color: "var(--ct-dq)",
          titulo: "Sigue con TutorIA",
          detalle:
            "Cápsulas de 10 minutos o menos, ruta de 10 cápsulas en 3 ejes y retos por familia de oficio",
          guardian: "Todos",
        },
      ],
    },
    {
      id: "p2",
      tab: "Riesgos de IA · ISO/IEC 23894",
      color: "var(--ct-locky)",
      estado: "En preparación",
      estadoClaro: true,
      etiquetas: ["Curso", "Gobernanza de IA"],
      titulo: "Gestión de riesgos de IA con ISO/IEC 23894",
      descripcion:
        "Aprende a identificar, analizar y tratar los riesgos de la inteligencia artificial en tu organización con el mismo método que usamos en todos los laboratorios de ConcienTIC.",
      llevas:
        "un registro único de riesgos de IA etiquetado con ISO/IEC 42001, NIST AI RMF, EU AI Act y la normativa colombiana (CONPES 4144, Proyecto de Ley 043 de 2025 y Ley 1581 de 2012).",
      guardianes: ["locky", "lex"],
      fases: [{ label: "Ciclo de ISO 31000", fondo: "var(--ct-locky)" }],
      modulos: [
        {
          color: "var(--ct-locky)",
          titulo: "Contexto",
          detalle: "Para qué y dónde se usa la IA",
          guardian: "Lex",
        },
        {
          color: "var(--ct-locky)",
          titulo: "Identificar",
          detalle: "Qué puede salir mal",
          guardian: "Detective DQ",
        },
        {
          color: "var(--ct-locky)",
          titulo: "Analizar",
          detalle: "Probabilidad e impacto",
          guardian: "Detective DQ",
        },
        {
          color: "var(--ct-locky)",
          titulo: "Evaluar",
          detalle: "Qué riesgos priorizar",
          guardian: "Lex",
        },
        {
          color: "var(--ct-locky)",
          titulo: "Tratar",
          detalle: "Controles y responsables",
          guardian: "Locky",
        },
        {
          color: "var(--ct-locky)",
          titulo: "Monitorear",
          detalle: "Revisión y mejora continua",
          guardian: "Locky",
        },
      ],
    },
    {
      id: "p3",
      tab: "Mi primer producto digital",
      color: "var(--ct-byte)",
      estado: "En diseño",
      etiquetas: ["Bootcamp", "9 módulos"],
      titulo: "Mi primer producto digital",
      descripcion:
        "Transforma tu habilidad, tu conocimiento o tu experiencia en un producto digital real, con IA y herramientas de emprendimiento digital.",
      llevas:
        "tu producto digital mínimo publicado, tu sistema de ventas y un plan de 90 días después del lanzamiento.",
      guardianes: ["byte", "nexo"],
      fases: [
        { label: "Descubre" },
        { label: "Valida" },
        { label: "Diseña" },
        { label: "Construye" },
        { label: "Automatiza" },
        { label: "Lanza" },
        { label: "Escala" },
      ],
      modulos: [
        { color: "var(--ct-byte)", titulo: "Tu activo digital", guardian: "Byte" },
        { color: "var(--ct-dq)", titulo: "Validación de mercado", guardian: "Detective DQ" },
        { color: "var(--ct-emi)", titulo: "Tu oferta digital", guardian: "Emi" },
        { color: "var(--ct-nexo)", titulo: "Tu identidad de marca", guardian: "Nexo · Emi" },
        { color: "var(--ct-nova)", titulo: "IA para tu negocio", guardian: "Nova" },
        { color: "var(--ct-byte)", titulo: "Tu producto digital", guardian: "Byte" },
        { color: "var(--ct-nexo)", titulo: "Tu sistema de ventas", guardian: "Nexo" },
        { color: "var(--ct-locky)", titulo: "Protección digital", guardian: "Locky · Lex" },
        { color: "var(--ct-lex)", titulo: "Lanzamiento oficial", guardian: "Todos" },
      ],
    },
    {
      id: "p4",
      tab: "TICfluencer",
      color: "var(--ct-emi)",
      estado: "En diseño",
      etiquetas: ["Curso", "4 módulos"],
      titulo: "TICfluencer",
      descripcion:
        "Crea contenido con IA de forma responsable y auténtica. Una ruta organizada sobre los marcos de competencias en IA de UNESCO (2024).",
      llevas:
        "tu manifiesto de creador con política de transparencia, tu motor de contenido con IA y tu sistema visual.",
      guardianes: ["emi", "nova"],
      fases: [],
      modulos: [
        {
          color: "var(--ct-lex)",
          titulo: "Comprende",
          detalle: "El creador responsable y la ética de crear con IA",
          guardian: "Lex · Byte",
        },
        {
          color: "var(--ct-nova)",
          titulo: "Aplica",
          detalle: "Tu motor de contenido con IA y tu voz de marca",
          guardian: "Nova",
        },
        {
          color: "var(--ct-emi)",
          titulo: "Crea",
          detalle: "Identidad audiovisual y storytelling con propósito",
          guardian: "Nova · Emi",
        },
        {
          color: "var(--ct-dq)",
          titulo: "Evalúa",
          detalle: "Métricas de valor y crecimiento ético",
          guardian: "Detective DQ · Lex",
        },
      ],
    },
    {
      id: "p5",
      tab: "Sistemas inteligentes · caso Siginex",
      color: "var(--ct-dq)",
      estado: "En diseño",
      estadoClaro: true,
      etiquetas: ["Bootcamp", "9 módulos", "Desde Siginex"],
      titulo: "Sistema inteligente vs. software: caso Siginex",
      descripcion:
        "Un software ejecuta reglas fijas. Un sistema inteligente entiende el contexto, aprende de los datos y propone decisiones, con una persona supervisando. Aprende la diferencia construyendo paso a paso cómo nació Siginex, el laboratorio de gestión integral y SST de ConcienTIC.",
      llevas:
        "el diseño de tu propio sistema inteligente: mapa de conocimiento del dominio, modelo de puntuación y madurez, capa de IA, plan de construcción con agentes y registro de riesgos.",
      guardianes: ["detective-dq", "locky"],
      fases: [
        { label: "Entiende" },
        { label: "Modela" },
        { label: "Construye" },
        { label: "Gobierna" },
      ],
      modulos: [
        {
          color: "var(--ct-byte)",
          titulo: "Software vs. sistema inteligente",
          detalle: "Qué cambia cuando el sistema razona y propone",
          guardian: "Byte",
        },
        {
          color: "var(--ct-dq)",
          titulo: "Del problema al sistema",
          detalle: "El reto real: cumplimiento lento, en Excel y en silos",
          guardian: "Detective DQ",
        },
        {
          color: "var(--ct-lex)",
          titulo: "Conocimiento del dominio",
          detalle: "521 preguntas en 9 módulos, cada una ligada a una norma",
          guardian: "Lex",
        },
        {
          color: "var(--ct-byte)",
          titulo: "Datos y modelo de madurez",
          detalle: "Escala 0-1-2, puntaje y 5 niveles de madurez",
          guardian: "Byte",
        },
        {
          color: "var(--ct-nova)",
          titulo: "La capa de inteligencia",
          detalle: "Brechas, plan de mejora y reporte ejecutivo con IA",
          guardian: "Nova",
        },
        {
          color: "var(--ct-nexo)",
          titulo: "Comparar para decidir",
          detalle: "Benchmark sectorial y posición frente a pares",
          guardian: "Nexo",
        },
        {
          color: "var(--ct-nova)",
          titulo: "Construir con IA",
          detalle: "Especificación ágil y agentes de desarrollo",
          guardian: "Nova · Byte",
        },
        {
          color: "var(--ct-locky)",
          titulo: "Gobernanza y riesgos",
          detalle: "Supervisión humana, ISO/IEC 42001 y 23894, Ley 1581",
          guardian: "Locky · Lex",
        },
        {
          color: "var(--ct-dq)",
          titulo: "Validar, desplegar y medir",
          detalle: "Demo, usuarios reales y mejora continua",
          guardian: "Detective DQ",
        },
      ],
    },
  ] satisfies readonly Programa[],
} as const;

export const acFormatos = {
  pill: "Formatos",
  titulo: "Aprende a tu ritmo",
  destacado: "o en grupo.",
  formatos: [
    {
      color: "var(--ct-nexo)",
      ico: "🎓",
      titulo: "Cursos",
      texto: "A tu ritmo, en video, con plantillas y ejercicios descargables.",
      nota: "En Hotmart",
    },
    {
      color: "var(--ct-byte)",
      ico: "🛠️",
      titulo: "Workshops",
      texto: "Sesiones cortas para resolver una tarea concreta con IA, de principio a fin.",
      nota: "En vivo o grabados",
    },
    {
      color: "var(--ct-lex)",
      ico: "🚀",
      titulo: "Bootcamps",
      texto: "Programas intensivos por cohortes para construir un proyecto completo.",
      nota: "Por cohortes",
    },
    {
      color: "var(--ct-nova)",
      ico: "🤝",
      titulo: "Talleres prácticos",
      texto: "Aprender haciendo, con los Guardianes y casos reales de los laboratorios.",
      nota: "Presencial o virtual",
    },
  ],
} as const;

export const acComo = {
  pill: "Cómo aprendes",
  titulo: "Nunca aprendes",
  destacado: "sola ni solo.",
  items: [
    {
      color: "var(--ct-nova)",
      guardian: "nova",
      titulo: "Haciendo",
      texto: "Cada módulo termina en un entregable real para tu proyecto, no en un examen.",
    },
    {
      color: "var(--ct-byte)",
      guardian: "byte",
      titulo: "Con Guardianes",
      texto: "Cada etapa la acompaña el Guardián de la competencia que estás desarrollando.",
    },
    {
      color: "var(--ct-emi)",
      guardian: "emi",
      titulo: "Con TutorIA",
      texto: "Cápsulas cortas y retos según tu oficio para practicar.",
    },
    {
      color: "var(--ct-lex)",
      guardian: "lex",
      titulo: "Con criterio",
      texto: "En cada programa ves qué riesgos activa la IA y cómo tratarlos.",
    },
  ],
} as const;

export const acRuta = {
  pill: "Tu ruta en ConcienTIC",
  titulo: "¿No sabes por cuál",
  destacado: "empezar?",
  lead: "La Academia es una parada de un recorrido más amplio.",
  paradas: [
    {
      color: "var(--ct-byte)",
      etiqueta: "Gratis",
      titulo: "Biblioteca abierta",
      texto: "Recursos gratuitos y verificables para empezar hoy.",
      href: "/servicios/contenidos",
    },
    {
      color: "var(--ct-dq)",
      etiqueta: "Diagnóstico",
      titulo: "DQNexus",
      texto: "Descubre tu nivel en siete dimensiones y recibe tu ruta.",
      href: "/laboratorios/dqnexus",
    },
    {
      color: "var(--ct-nexo)",
      etiqueta: "Estás aquí",
      titulo: "Academia ConcienTIC",
      texto: "Programas construidos con evidencia real.",
      href: "#programas",
      actual: true,
    },
    {
      color: "var(--ct-nova)",
      etiqueta: "Acompañamiento",
      titulo: "TutorIA",
      texto: "Practica con cápsulas y retos según tu oficio.",
      // La referencia enlazaba a /laboratorios porque TutorIA aún no tenía landing.
      href: "/laboratorios/tutoria",
    },
  ],
} as const;

export const acParaQuien = {
  pill: "Para quién",
  titulo: "Para quien quiere usar la IA",
  destacado: "con criterio.",
  perfiles: [
    {
      color: "var(--ct-nova)",
      ico: "🧶",
      titulo: "Emprendedoras creativas",
      texto: "Llevar tu oficio a lo digital sin perder tu tiempo para crear.",
      nota: "Emprendimiento creativo",
    },
    {
      color: "var(--ct-locky)",
      ico: "🛡️",
      titulo: "Líderes de gestión y cumplimiento",
      texto: "Gobernar la IA en tu organización con un método reconocido.",
      nota: "Riesgos de IA · Sistemas inteligentes (Siginex)",
    },
    {
      color: "var(--ct-emi)",
      ico: "🎬",
      titulo: "Creadores de contenido",
      texto: "Crear con IA de forma ética, auténtica y sostenible.",
      nota: "TICfluencer",
    },
    {
      color: "var(--ct-byte)",
      ico: "💡",
      titulo: "Quien quiere emprender en digital",
      texto: "Convertir lo que sabes en un producto digital real.",
      nota: "Mi primer producto digital",
    },
  ],
  garantias: [
    { titulo: "Evidencia real", texto: "Casos de nuestros laboratorios, no ejemplos inventados." },
    {
      titulo: "Tiempos honestos",
      texto: "Mostramos el antes y el después, y en qué se usa el tiempo liberado.",
    },
    { titulo: "Datos protegidos", texto: "Tratamiento de datos según la Ley 1581 de 2012." },
    { titulo: "IA responsable", texto: "Riesgos gestionados con la norma ISO/IEC 23894." },
  ],
} as const;

export const acCierre = {
  titulo: "Tu próximo aprendizaje",
  destacado: "ya fue probado.",
  texto:
    "Estamos preparando los primeros programas en Hotmart. Déjanos tu correo y te avisamos cuando abran las inscripciones.",
  cta: "Quiero que me avisen →",
  dialogoTitulo: "Academia ConcienTIC · Quiero inscribirme",
  secundario: { label: "Ver los programas", href: "#programas" },
  guardianes: [
    { slug: "byte", alt: "" },
    { slug: "nexo", alt: "Nexo" },
    { slug: "lex", alt: "" },
  ],
} as const;
