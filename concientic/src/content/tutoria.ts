// Copy de la landing de TutorIA v1 (spec tutoria-v1 y correcciones-concientic, 28 de diciembre de 2026).
// Las eras de la IA viven en ./ia-eras.ts; las cápsulas, retos y familias en ./tutoria-v1/*.json.
// Las cadenas pueden contener <b>…</b>; se renderizan con TextoConEnfasis (sin HTML crudo).

export const tuMeta = {
  title: "TutorIA · Entiende la IA y prepárate para el trabajo que viene | ConcienTIC",
  description:
    "TutorIA es una IA de ConcienTIC para mayores de 18 años: rutas de cápsulas de máximo 10 minutos sobre qué es la IA, su impacto en el trabajo y las habilidades para adquirir, cambiar y potenciar.",
  ruta: "/laboratorios/tutoria",
  imagen: "/guardians/byte.png",
} as const;

export const rutaApp = "/laboratorios/tutoria/ruta";

export const tuLabBar = {
  nombre: "TutorIA · Laboratorio 04",
  anclas: [
    { label: "Tus tres ejes", href: "#ejes" },
    { label: "Tu oficio", href: "#oficio" },
    { label: "Cómo funciona", href: "#funciona" },
    { label: "Evolución de la IA", href: "#historia" },
  ],
  cta: { label: "Quiero mi tutor", href: rutaApp },
} as const;

export const tuHero = {
  pill: "● Laboratorio 04 · En entrenamiento",
  titulo: "Entiende la IA y",
  destacado: "prepárate para el trabajo que viene.",
  lead: "Rutas de cápsulas de máximo 10 minutos sobre qué es la IA, cómo cambia el trabajo y qué habilidades adquirir, cambiar y potenciar. Los Guardianes te lo cuentan en conversación y practicas con casos reales de tu oficio.",
  nota: "TutorIA es una IA de ConcienTIC para personas mayores de 18 años. No pide registro, nombre ni datos personales.",
  ctaPrincipal: { label: "Armar mi ruta →", href: "#diagnostico" },
  ctaSecundario: { label: "Cómo llegamos aquí", href: "#historia" },
} as const;

export const tuEjes = {
  pill: "Tres ejes",
  titulo: "Una ruta de 10 cápsulas",
  destacado: "en tres ejes.",
  lead: "El diagnóstico ordena los ejes según lo que quieras resolver primero.",
  cierre: "cápsulas",
} as const;

export const tuFamilias = {
  pill: "Tu oficio",
  titulo: "Siete familias de oficio,",
  destacado: "una ruta para cada una.",
  lead: "En cada cápsula, los ejemplos y los retos son de tu familia de oficio. Eliges la tuya en la primera pregunta del diagnóstico.",
} as const;

export const tuFunciona = {
  pill: "Cómo funciona",
  titulo: "Cada cápsula tiene",
  destacado: "tres partes.",
  pasos: [
    {
      color: "var(--ct-dq)",
      titulo: "Mira y escucha",
      texto:
        "Una conversación entre el Guardián experto y Detective DQ, la curiosa. El texto aparece al ritmo de la voz.",
    },
    {
      color: "var(--ct-nova)",
      titulo: "Reto práctico",
      texto:
        "Un reto guiado de tu familia de oficio, con tres decisiones y la explicación de cada una.",
    },
    {
      color: "var(--ct-lex)",
      titulo: "Comprueba",
      texto:
        "Una mini evaluación de 3 preguntas. Con 2 o más aciertos sigues la ruta; con menos, Emi te propone repasar.",
    },
  ],
  nota: "Todo el contenido viene de una biblioteca revisada y aprobada por ConcienTIC, con sus fuentes a la vista. TutorIA no genera respuestas en vivo.",
} as const;

export const tuEvolucion = {
  pill: "La evolución del aprendizaje en ConcienTIC",
  titulo: "De los recursos a los cursos,",
  destacado: "y de los cursos a las rutas.",
  lead: "La Academia ConcienTIC en Hotmart sigue siendo nuestra escuela. TutorIA es el siguiente paso: rutas cortas para entender la IA y prepararte para el trabajo que viene.",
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
      etiqueta: "Practica · A tu ritmo",
      titulo: "TutorIA",
      texto: "Cápsulas de máximo 10 minutos y retos de tu oficio, a tu ritmo y sin registro.",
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

/**
 * OBSOLETO: lo usa solo components/labs/selector-roles.tsx, que ya no se muestra en ninguna página.
 * Se elimina junto con selector-roles.tsx y content/tutoria-roles.ts cuando Jose autorice borrarlos.
 */
export const tuRoles = {
  tablistLabel: "Roles",
  acompana: "Te acompaña",
  usosTitulo: "Hoy la IA te ayuda a",
  nivelesTitulo: "Tu ruta en 4 niveles",
  nivel: "Nivel",
  retoTitulo: "Tu primer reto",
  riesgoTitulo: "El riesgo que cuidamos",
  inicial: 1,
} as const;

export const tuResponsable = {
  pill: "Una IA con criterio",
  titulo: "La IA tiene un papel.",
  destacado: "Tú conservas el protagonismo.",
  items: [
    {
      color: "var(--ct-emi)",
      guardian: "emi",
      titulo: "Tu salud, con un profesional",
      texto:
        "TutorIA no acompaña temas de salud mental ni asume responsabilidad en ellos. Si notas malestar, busca a un profesional de la salud y las líneas de atención de tu ciudad o de tu país.",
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
        "El diagnóstico no pide nombre ni datos personales y tu avance se guarda solo en tu navegador, según la Ley 1581 de 2012.",
    },
    {
      color: "var(--ct-dq)",
      guardian: "detective-dq",
      titulo: "Transparencia",
      texto:
        "Siempre sabrás que TutorIA es una IA y de dónde viene lo que te enseña: cada cápsula muestra sus fuentes.",
    },
  ],
} as const;

export const tuCierre = {
  titulo: "Entiende la IA",
  destacado: "a tu ritmo.",
  texto:
    "TutorIA está en entrenamiento. Arma tu ruta ahora, sin registro ni datos personales. También podemos acompañar pilotos con equipos de organizaciones.",
  tutor: { cta: "Quiero mi tutor →", href: rutaApp },
  piloto: { cta: "Piloto para mi equipo", dialogoTitulo: "TutorIA · Piloto para mi equipo" },
  guardianes: [
    { slug: "emi", alt: "" },
    { slug: "byte", alt: "Byte" },
    { slug: "nova", alt: "" },
  ],
} as const;
