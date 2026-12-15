// Copy literal de entregables_v8/docs/reference-v14/tutoria.html.
// Las eras de la IA viven en ./ia-eras.ts y los roles en ./tutoria-roles.ts.
// Las cadenas pueden contener <b>…</b>; se renderizan con TextoConEnfasis (sin HTML crudo).

export const tuMeta = {
  title: "TutorIA · Tu tutor de inteligencia artificial según tu rol | ConcienTIC",
  description:
    "TutorIA es el tutor de inteligencia artificial de ConcienTIC: aprende IA según tu rol, acompañado por los Guardianes y entrenado con la evidencia real de nuestros laboratorios.",
  ruta: "/laboratorios/tutoria",
  imagen: "/guardians/byte.png",
} as const;

export const tuLabBar = {
  nombre: "TutorIA · Tutor de IA",
  anclas: [
    { label: "Evolución de la IA", href: "#historia" },
    { label: "Tu rol", href: "#roles" },
    { label: "Cómo aprende", href: "#entrenamiento" },
    { label: "Cómo te acompaña", href: "#sesion" },
  ],
  cta: { label: "Quiero mi tutor", href: "#lista" },
} as const;

export const tuHero = {
  pill: "● Laboratorio 04 · En entrenamiento",
  titulo: "Tu tutor de IA,",
  destacado: "a la medida de tu rol.",
  lead: "TutorIA te guía para aprender inteligencia artificial desde lo que haces todos los días. Está entrenado con el trabajo teórico y práctico de nuestros laboratorios, y te acompaña con los Guardianes, paso a paso y a tu ritmo.",
  ctaPrincipal: { label: "Elige tu rol →", href: "#roles" },
  ctaSecundario: { label: "Cómo llegamos aquí", href: "#historia" },
  rolesLabel: "Algunos roles",
  roles: [
    "🧶 Emprendimiento",
    "🦺 SST y gestión",
    "⚖️ Cumplimiento",
    "🍎 Docencia",
    "📊 Datos",
    "+3 roles",
  ],
} as const;

export type MensajeChat =
  | { tipo: "usuario"; avatar: string; texto: string; retraso: number }
  | { tipo: "ruta"; texto: string; retraso: number }
  | {
      tipo: "guardian";
      slug: "locky" | "detective-dq";
      alt: string;
      rotulo: string;
      color: string;
      texto: string;
      retraso: number;
    };

export const tuChat = {
  label: "Ejemplo de conversación con TutorIA",
  nombre: "TutorIA",
  rotulo: "Ejemplo ilustrativo",
  // `retraso` en segundos: orden de aparición de la animación (una sola vez).
  mensajes: [
    {
      tipo: "usuario",
      avatar: "SST",
      texto:
        "Soy responsable de SST. ¿Cómo puedo usar IA para actualizar mi matriz de peligros sin perder rigor?",
      retraso: 0.3,
    },
    {
      tipo: "ruta",
      texto: "El orquestador elige a <b>Locky</b> y <b>Detective DQ</b> para tu pregunta",
      retraso: 1.3,
    },
    {
      tipo: "guardian",
      slug: "locky",
      alt: "Locky",
      rotulo: "Locky · Seguridad",
      color: "var(--ct-locky)",
      texto:
        "La IA puede proponerte peligros por actividad, pero tú validas en campo. Empecemos con un prompt que cite el Decreto 1072 y la Resolución 0312.",
      retraso: 2,
    },
    {
      tipo: "guardian",
      slug: "detective-dq",
      alt: "Detective DQ",
      rotulo: "Detective DQ · Discernimiento",
      color: "var(--ct-dq)",
      texto:
        "Te muestro cómo verificar lo que te propone la IA. Practícalo luego en Siginex: es tu reto de esta semana.",
      retraso: 3.4,
    },
  ] satisfies readonly MensajeChat[],
} as const;

export const tuEvolucion = {
  pill: "La evolución del aprendizaje en ConcienTIC",
  titulo: "De los recursos a los cursos,",
  destacado: "y de los cursos a un tutor.",
  lead: "La Academia ConcienTIC en Hotmart sigue siendo nuestra escuela. TutorIA es el siguiente paso: un acompañamiento continuo que se adapta a ti.",
  peldanos: [
    {
      color: "var(--ct-byte)",
      etiqueta: "Explora · Gratis",
      titulo: "Biblioteca abierta",
      texto: "Recursos gratuitos y verificables para dar tus primeros pasos.",
      enlace: { label: "Ir a la Biblioteca →", href: "/servicios/contenidos" },
    },
    {
      color: "var(--ct-nexo)",
      etiqueta: "Aprende · Hotmart",
      titulo: "Academia ConcienTIC",
      texto: "Programas construidos con la evidencia real de los laboratorios.",
      enlace: { label: "Ver programas →", href: "/laboratorios/academia" },
    },
    {
      color: "#7FF0D2",
      etiqueta: "Practica · Acompañado",
      titulo: "TutorIA",
      texto: "Un tutor que conoce tu rol, recuerda tu progreso y te propone el siguiente reto.",
      nuevo: "Nuevo",
      guardianAlt: "Byte",
    },
  ],
} as const;

export const tuHistoria = {
  pill: "La evolución de la IA",
  titulo: "Siete eras.",
  destacado: "Una pregunta que cambió de dueño.",
  lead: "Durante siglos preguntamos si las máquinas podían pensar. Hoy la pregunta es otra: ¿sabemos nosotros dirigirlas? Recorre las eras y descubre qué aprendemos de cada una.",
  tablistLabel: "Eras de la inteligencia artificial",
  aprende: "Lo que aprende",
  anterior: "← Era anterior",
  siguiente: "Era siguiente →",
  /** Índice de la era "Agéntica" en ia-eras.ts. */
  inicial: 5,
} as const;

export const tuRoles = {
  pill: "Tu rol, tu ruta",
  titulo: "Elige tu rol y mira",
  destacado: "cómo te acompaña TutorIA.",
  lead: "Estos son los roles que hoy trabajan en nuestros laboratorios. Para cada uno, TutorIA sabe qué tareas transforma la IA, qué aprender primero y qué riesgos cuidar.",
  tablistLabel: "Roles",
  acompana: "Te acompaña",
  usosTitulo: "Hoy la IA te ayuda a",
  nivelesTitulo: "Tu ruta en 4 niveles",
  nivel: "Nivel",
  retoTitulo: "Tu primer reto",
  riesgoTitulo: "El riesgo que cuidamos",
  /** Índice de "SST y sistemas de gestión" en tutoria-roles.ts. */
  inicial: 1,
} as const;

export const tuEntrenamiento = {
  pill: "Cómo aprende TutorIA",
  titulo: "Entrenado con lo que",
  destacado: "ya hicimos de verdad.",
  lead: "TutorIA no aprende de internet en general: aprende de la evidencia de nuestros laboratorios, de la Academia y de la Biblioteca abierta. Un orquestador decide qué Guardián te responde según tu pregunta, tu rol y tu momento.",
  fuentes: [
    {
      color: "var(--ct-nova)",
      titulo: "El Arte que Conecta",
      texto: "Fichas de evidencia de emprendimiento creativo",
      href: "/laboratorios/emprendimiento-creativo",
    },
    {
      color: "var(--ct-locky)",
      titulo: "Siginex",
      texto: "521 preguntas normativas y planes de mejora",
      href: "/laboratorios/siginex",
    },
    {
      color: "var(--ct-dq)",
      titulo: "DQNexus",
      texto: "Diagnóstico de 7 dimensiones digitales",
      href: "/laboratorios/dqnexus",
    },
    {
      color: "var(--ct-nexo)",
      titulo: "Academia y Biblioteca",
      texto: "Programas, lecciones y recursos verificados",
      href: "/laboratorios/academia",
    },
  ],
  nucleo: {
    titulo: "Orquestador TutorIA",
    lineas: ["7 Guardianes especializados", "+ memoria de tu progreso"],
  },
  salidas: [
    { color: "var(--ct-byte)", titulo: "Explica", texto: "Conceptos según tu nivel y tu rol" },
    {
      color: "var(--ct-nova)",
      titulo: "Propone retos",
      texto: "Prácticas cortas con tus tareas reales",
    },
    {
      color: "var(--ct-dq)",
      titulo: "Revisa",
      texto: "Te da retroalimentación sobre tu evidencia",
    },
    { color: "var(--ct-emi)", titulo: "Cuida tu ritmo", texto: "Pausas y equilibrio, sin presión" },
  ],
} as const;

export const tuSesion = {
  pill: "Cómo te acompaña",
  titulo: "Un ciclo de aprendizaje",
  destacado: "que no se queda en teoría.",
  pasos: [
    { color: "var(--ct-dq)", titulo: "Te conoce", texto: "Tu rol y tu diagnóstico de DQNexus." },
    {
      color: "var(--ct-byte)",
      titulo: "Traza tu ruta",
      texto: "Un plan de 30 días según tu nivel.",
    },
    { color: "var(--ct-nova)", titulo: "Te reta", texto: "Un reto semanal con tus tareas reales." },
    {
      color: "var(--ct-nexo)",
      titulo: "Practicas",
      texto: "En un laboratorio o en tu propio trabajo.",
    },
    {
      color: "var(--ct-lex)",
      titulo: "Muestras evidencia",
      texto: "Antes, con IA y tiempo liberado.",
    },
    { color: "var(--ct-emi)", titulo: "Subes de nivel", texto: "Y el ciclo vuelve a empezar." },
  ],
  nota: "Tu evidencia también enriquece la Academia: lo que aprendes ayuda a quien viene detrás.",
} as const;

export const tuResponsable = {
  pill: "Un tutor con criterio",
  titulo: "La IA tiene un papel.",
  destacado: "Tú conservas el protagonismo.",
  items: [
    {
      color: "var(--ct-emi)",
      guardian: "emi",
      titulo: "Bienestar primero",
      texto:
        "Emi cuida tu ritmo: sin rankings, sin presión para permanecer. Si notas agotamiento, TutorIA te invita a pausar.",
    },
    {
      color: "var(--ct-lex)",
      guardian: "lex",
      titulo: "Criterio propio",
      texto:
        "TutorIA no te da respuestas para copiar: te enseña a preguntar, contrastar y decidir.",
    },
    {
      color: "var(--ct-locky)",
      guardian: "locky",
      titulo: "Tus datos, protegidos",
      texto:
        "Tratamiento de datos según la Ley 1581 de 2012 y riesgos de IA gestionados con ISO/IEC 23894.",
    },
    {
      color: "var(--ct-dq)",
      guardian: "detective-dq",
      titulo: "Transparencia",
      texto: "Siempre sabrás que hablas con una IA y de dónde viene lo que te enseña.",
    },
  ],
} as const;

export const tuCierre = {
  titulo: "Aprende IA",
  destacado: "desde lo que haces.",
  texto:
    "TutorIA está en entrenamiento. Déjanos tu correo y tu rol, y te invitamos a la primera cohorte de prueba. También podemos acompañar pilotos con equipos de organizaciones.",
  tutor: { cta: "Quiero mi tutor →", dialogoTitulo: "TutorIA · Quiero mi tutor" },
  piloto: { cta: "Piloto para mi equipo", dialogoTitulo: "TutorIA · Piloto para mi equipo" },
  guardianes: [
    { slug: "emi", alt: "" },
    { slug: "byte", alt: "Byte" },
    { slug: "nova", alt: "" },
  ],
} as const;
