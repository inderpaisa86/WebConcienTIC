// Copy literal de entregables_v8/docs/reference-v14/dqnexus.html.
// Las cadenas pueden contener <b>…</b>; se renderizan con TextoConEnfasis (sin HTML crudo).
// Las frases y la escala de la prueba rápida viven en ./dqnexus-prueba.ts.

export const dqMeta = {
  title: "DQNexus · Autodiagnóstico de inteligencia digital | ConcienTIC",
  description:
    "DQNexus es el laboratorio de autodiagnóstico de inteligencia digital de ConcienTIC: descubre tu nivel en siete dimensiones, acompañado por los Guardianes, y recibe una ruta para avanzar.",
  ruta: "/laboratorios/dqnexus",
  imagen: "/guardians/detective-dq.png",
} as const;

/** Biblioteca abierta (Paso 1 de la ruta). */
export const bibliotecaAbierta = "/servicios/contenidos";

export const dqLabBar = {
  nombre: "DQNexus · Autodiagnóstico",
  anclas: [
    { label: "Cómo funciona", href: "#como" },
    { label: "Dimensiones", href: "#dimensiones" },
    { label: "Pruébalo", href: "#prueba" },
    { label: "Tu ruta", href: "#ruta" },
  ],
  cta: { label: "Quiero mi diagnóstico", href: "#lista" },
} as const;

export const dqHero = {
  pill: "● Laboratorio de inteligencia digital · Próximamente",
  titulo: "Descubre tu inteligencia digital.",
  destacado: "Y tu siguiente paso.",
  lead: "DQNexus es un autodiagnóstico que te muestra dónde estás en siete dimensiones de la vida digital, acompañado por los Guardianes, y te entrega una ruta para avanzar: primero la Biblioteca abierta, gratuita, y luego la Academia.",
  ctaPrincipal: { label: "Haz la prueba rápida →", href: "#prueba" },
  ctaSecundario: { label: "Cómo funciona", href: "#como" },
  insignias: ["7 dimensiones", "Escala de 0 a 4", "3 fases", "Plan de 30 días"],
} as const;

export const dqResultado = {
  label: "Vista ilustrativa de un resultado",
  logoAlt: "DQ Nexus",
  etiqueta: "Vista ilustrativa",
  indice: 62,
  fase: "Fase: Evolucionar",
  texto: "Tienes bases sólidas. Tu mayor oportunidad está en verificar lo que lees.",
  barras: [
    { slug: "emi", label: "Bienestar", valor: 75, color: "var(--ct-emi)" },
    { slug: "locky", label: "Seguridad", valor: 63, color: "var(--ct-locky)" },
    { slug: "lex", label: "Ética y criterio", valor: 69, color: "var(--ct-lex)" },
    { slug: "byte", label: "Alfabetización", valor: 81, color: "var(--ct-byte)" },
    { slug: "detective-dq", label: "Discernimiento", valor: 38, color: "var(--ct-dq)" },
    { slug: "nexo", label: "Colaboración", valor: 56, color: "var(--ct-nexo)" },
    { slug: "nova", label: "Innovación", valor: 50, color: "var(--ct-nova)" },
  ],
  nota: "Datos de ejemplo. El diagnóstico es orientativo.",
  guardianAlt: "Detective DQ, Guardián del Discernimiento",
} as const;

export const dqReto = {
  pill: "El reto",
  titulo: "Mucho contenido.",
  destacado: "Poca orientación.",
  lead: "No te hace falta más información, sino saber qué es lo importante para ti, ahora.",
  items: [
    {
      ico: "🧭",
      titulo: "No sabes por dónde empezar",
      texto: "Hay miles de cursos y tutoriales, y ninguno parte de tu nivel real.",
    },
    {
      ico: "⚡",
      titulo: "La IA va muy rápido",
      texto: "Sientes ansiedad de quedarte atrás y no sabes qué aprender primero.",
    },
    {
      ico: "📏",
      titulo: "No hay cómo medirse",
      texto: "No sabes qué tan fuerte o débil eres en lo digital, ni si avanzas.",
    },
    {
      ico: "🌐",
      titulo: "Todo es genérico",
      texto: "Contenidos en otro idioma o sin el contexto de América Latina.",
    },
    {
      ico: "🏢",
      titulo: "Equipos a ciegas",
      texto: "Las organizaciones invierten en formación sin un diagnóstico de partida.",
    },
  ],
} as const;

export const dqSolucion = {
  pill: "La solución",
  titulo: "Una brújula,",
  destacado: "no una calificación.",
  puntos: [
    {
      color: "var(--ct-dq)",
      texto: "<b>Te conoces.</b> Ves tus fortalezas y tus oportunidades en siete dimensiones.",
    },
    {
      color: "var(--ct-nexo)",
      texto: "<b>Te ubicas.</b> Sabes en qué fase estás y qué te está frenando.",
    },
    {
      color: "var(--ct-byte)",
      // El fragmento "Biblioteca abierta" se renderiza como enlace a bibliotecaAbierta.
      texto: "<b>Avanzas con una ruta.</b> Empiezas por la ",
      enlace: "Biblioteca abierta",
      resto: ", gratuita, y sigues con la Academia ConcienTIC cuando estés lista o listo.",
    },
    {
      color: "var(--ct-nova)",
      texto: "<b>No vas solo.</b> Cada Guardián te acompaña en su dimensión.",
    },
  ],
  cifras: [
    { color: "var(--ct-dq)", valor: "7", texto: "dimensiones, una por Guardián" },
    { color: "var(--ct-nexo)", valor: "0–4", texto: "escala sencilla en cada pregunta" },
    { color: "var(--ct-byte)", valor: "3", texto: "fases: Iniciar, Evolucionar, Posicionar" },
    { color: "var(--ct-nova)", valor: "30", texto: "días de plan para tu primer avance" },
  ],
} as const;

export const dqComo = {
  pill: "Cómo funciona",
  titulo: "Cuatro pasos.",
  destacado: "Unos minutos.",
  pasos: [
    {
      color: "var(--ct-dq)",
      titulo: "Perfila",
      texto: "Cuéntanos tu rol, tu objetivo y el tiempo que tienes para aprender.",
    },
    {
      color: "var(--ct-nexo)",
      titulo: "Responde",
      texto: "Preguntas cortas por dimensión, de 0 («aún no») a 4 («siempre, y ayudo a otros»).",
    },
    {
      color: "var(--ct-byte)",
      titulo: "Descubre",
      texto: "Tu índice, tu mapa por Guardián, tus fortalezas y lo que te frena.",
    },
    {
      color: "var(--ct-nova)",
      titulo: "Avanza",
      texto:
        "Recibes un plan de 30 días: recursos de la Biblioteca abierta y, después, los cursos de la Academia.",
    },
  ],
} as const;

export const dqDimensiones = {
  pill: "Siete dimensiones",
  titulo: "Un Guardián",
  destacado: "para cada dimensión.",
  lead: "Cada dimensión es una capacidad para habitar el mundo digital con criterio. El Guardián que la encarna te explica tu resultado y te propone el siguiente reto.",
  tarjetas: [
    {
      slug: "emi",
      nombre: "Emi",
      color: "var(--ct-emi)",
      titulo: "Empatía y bienestar",
      texto: "Cuidar tu bienestar, tus relaciones y tu convivencia en lo digital.",
      frase: "Sé cuándo desconectarme.",
    },
    {
      slug: "locky",
      nombre: "Locky",
      color: "var(--ct-locky)",
      titulo: "Seguridad y protección",
      texto: "Proteger tu información, tu privacidad y tu identidad en línea.",
      frase: "Protejo mis contraseñas y mis datos.",
    },
    {
      slug: "lex",
      nombre: "Lex",
      color: "var(--ct-lex)",
      titulo: "Pensamiento crítico y ética",
      texto: "Hacer buenas preguntas y decidir con criterio ante dilemas digitales.",
      frase: "Me pregunto si lo que hago es justo.",
    },
    {
      slug: "byte",
      nombre: "Byte",
      color: "var(--ct-byte)",
      titulo: "Alfabetización digital",
      texto: "Entender y aprender herramientas para aprender con tecnología.",
      frase: "Aprendo herramientas nuevas por mi cuenta.",
    },
    {
      slug: "detective-dq",
      nombre: "Detective DQ",
      color: "var(--ct-dq)",
      titulo: "Discernimiento",
      texto: "Contrastar fuentes y distinguir evidencia, opinión y desinformación.",
      frase: "Verifico antes de compartir.",
    },
    {
      slug: "nexo",
      nombre: "Nexo",
      color: "var(--ct-nexo)",
      titulo: "Colaboración y comunidad",
      texto: "Conectar personas y conocimientos para construir en colectivo.",
      frase: "Colaboro en línea para lograr algo juntos.",
    },
    {
      slug: "nova",
      nombre: "Nova",
      color: "var(--ct-nova)",
      titulo: "Innovación y creación",
      texto: "Usar la tecnología y la IA para crear soluciones propias.",
      frase: "Creo proyectos con IA.",
    },
  ],
  intro: {
    titulo: "No es un examen.",
    texto:
      "No hay respuestas correctas ni rankings. Es una foto honesta de hoy para decidir qué aprender mañana.",
  },
} as const;

export const dqPrueba = {
  pill: "Pruébalo ahora",
  titulo: "Tu mapa en",
  destacado: "siete preguntas.",
  lead: "Una muestra de cómo funciona DQNexus. Elige qué tan cierta es cada frase para ti.",
  panelTitulo: "Tu mapa de inteligencia digital",
  radarLabel: "Gráfico de radar con tus siete dimensiones",
  sinFase: "Responde para ver tu fase",
  mensajeInicial: "Cuando respondas las siete frases verás tu fase y por dónde empezar.",
  enlaceRecursos: "Ver recursos gratuitos →",
  aviso: "Demostración: no es el diagnóstico oficial de DQNexus y no guarda tus respuestas.",
  // Umbrales del índice (0-100) y textos de cada fase en el resultado de la prueba.
  fases: [
    {
      hasta: 39,
      nombre: "Iniciar",
      color: "#00C49A",
      texto: "Construyes tus bases. Tu ruta empieza por lo esencial y gratuito.",
    },
    {
      hasta: 69,
      nombre: "Evolucionar",
      color: "#A9A4FF",
      texto: "Tienes bases. Fortalece tus dimensiones más bajas con práctica guiada.",
    },
    {
      hasta: 100,
      nombre: "Posicionar",
      color: "#FFB37A",
      texto: "Lideras con criterio: crea, enseña y acompaña a otras personas.",
    },
  ],
  umbralBloqueo: 25,
} as const;

export const dqFases = {
  pill: "Tres fases",
  titulo: "Dónde estás",
  destacado: "define tu ruta.",
  lead: "El índice es el promedio de tus siete dimensiones, de 0 a 100.",
  fases: [
    {
      color: "var(--ct-byte)",
      rango: "0–39",
      titulo: "Iniciar",
      texto: "Construyes las bases. Tu ruta empieza por lo esencial y gratuito.",
    },
    {
      color: "var(--ct-dq)",
      rango: "40–69",
      titulo: "Evolucionar",
      texto: "Tienes bases. Fortaleces tus dimensiones más bajas con práctica guiada.",
    },
    {
      color: "var(--ct-nova)",
      rango: "70–100",
      titulo: "Posicionar",
      texto: "Lideras con criterio: creas, enseñas y acompañas a otras personas.",
    },
  ],
  alerta: {
    titulo: "Alerta de bloqueo:",
    texto:
      "si una dimensión queda por debajo de 25, la marcamos como prioridad, sin importar tu fase.",
  },
} as const;

export const dqRuta = {
  pill: "Tu ruta",
  titulo: "Del diagnóstico",
  destacado: "a la acción.",
  lead: "DQNexus no te vende un curso: te muestra el siguiente paso que tiene sentido para ti.",
  paradas: [
    {
      color: "var(--ct-byte)",
      guardian: "byte",
      etiqueta: "Paso 1 · Gratis",
      titulo: "Biblioteca abierta",
      texto:
        "Empiezas con recursos gratuitos y verificables de nuestra Biblioteca abierta, elegidos según tus dimensiones más bajas.",
      enlace: { label: "Explorar la Biblioteca abierta →", href: bibliotecaAbierta },
    },
    {
      color: "var(--ct-dq)",
      guardian: "detective-dq",
      etiqueta: "Paso 2 · Academia",
      titulo: "Academia ConcienTIC",
      texto: "Cursos, talleres y bootcamps construidos con casos reales de nuestros laboratorios.",
      enlace: { label: "Conocer la Academia →", href: "/laboratorios/academia" },
    },
    {
      color: "var(--ct-nova)",
      guardian: "nova",
      etiqueta: "Paso 3 · Acompañamiento",
      titulo: "TutorIA",
      texto: "Rutas de cápsulas cortas según tu oficio, para practicar y no avanzar sola o solo.",
      enlace: { label: "Conocer TutorIA →", href: "/laboratorios/tutoria" },
    },
  ],
  practicar: {
    texto: "¿Quieres practicar en un reto real?",
    enlaces: [
      { label: "Emprendimiento creativo", href: "/laboratorios/emprendimiento-creativo" },
      { label: "Siginex", href: "/laboratorios/siginex" },
    ],
  },
} as const;

export const dqParaQuien = {
  pill: "Para quién",
  titulo: "Para cualquier persona",
  destacado: "que quiera elegir mejor.",
  perfiles: [
    {
      color: "var(--ct-nova)",
      ico: "🚀",
      titulo: "Emprendedoras y emprendedores",
      texto: "Saber qué competencias digitales necesita tu negocio y por dónde empezar.",
    },
    {
      color: "var(--ct-byte)",
      ico: "💼",
      titulo: "Profesionales",
      texto: "Medir tu preparación para trabajar con IA y planear tu siguiente paso.",
    },
    {
      color: "var(--ct-lex)",
      ico: "🍎",
      titulo: "Docentes",
      texto: "Integrar la IA en tus clases con criterio ético y una ruta clara.",
    },
    {
      color: "var(--ct-dq)",
      ico: "🏢",
      titulo: "Organizaciones",
      texto: "Un diagnóstico por equipos para invertir en formación con datos.",
      nota: "Próximamente",
    },
  ],
} as const;

export const dqRespaldo = {
  pill: "Respaldo",
  titulo: "Inspirado en referentes",
  destacado: "internacionales.",
  referencias: [
    {
      fuente: "IEEE 3527.1-2020",
      titulo: "Marco de Inteligencia Digital (DQ)",
      texto:
        "Estándar internacional que define la inteligencia digital en ocho áreas de la vida digital y tres niveles: ciudadanía, creatividad y competitividad.",
    },
    {
      fuente: "UNESCO · 2024",
      titulo: "Marcos de competencias en IA",
      texto:
        "Los marcos de competencias en IA para estudiantes y para docentes, con foco en una mirada centrada en las personas y en la ética.",
    },
    {
      fuente: "ConcienTIC",
      titulo: "Filosofía DQUILIBRIO",
      texto:
        "Atención, información, discernimiento y autonomía: recuperar la capacidad de elegir cómo usamos la tecnología.",
    },
  ],
  avisos: [
    {
      titulo: "Orientativo",
      texto: "Es una herramienta de autoconocimiento, no una certificación ni una escala clínica.",
    },
    { titulo: "Sin rankings", texto: "No te comparamos para presionarte, sino para orientarte." },
    { titulo: "Tus datos, protegidos", texto: "Tratamiento de datos según la Ley 1581 de 2012." },
    { titulo: "IA responsable", texto: "Riesgos de IA gestionados con la norma ISO/IEC 23894." },
  ],
} as const;

export const dqCierre = {
  titulo: "Sé de los primeros en",
  destacado: "descubrir tu DQ.",
  texto:
    "DQNexus está en construcción. Déjanos tu correo y te avisamos cuando abra el autodiagnóstico gratuito.",
  cta: "Quiero que me avisen →",
  dialogoTitulo: "Lista de espera DQNexus",
  secundario: { label: "Repetir la prueba rápida", href: "#prueba" },
  guardianes: [
    { slug: "byte", alt: "" },
    { slug: "detective-dq", alt: "Detective DQ" },
    { slug: "nova", alt: "" },
  ],
} as const;
