// Copy alineado con kiro/steering/content.md. v8: se agregan `slug` y `tutorDe`
// (laboratorio que guía cada Guardián en las landings v14).
// Nota: ya no existe un campo "tag" — la línea "Agente virtual · Equipo ConcienTIC"
// se eliminó de las tarjetas en esta iteración (ver concientic-web-redesign.md).

export const guardians = [
  {
    name: "Emi",
    role: "Agente de Empatía Digital",
    competence: "Empatía y bienestar digital",
    color: "#FF6EB6",
    image: "/guardians/emi.png",
    slug: "emi",
    tutorDe: "pilar Atención (DQUILIBRIO)",
    description:
      "Acompaña conversaciones sobre bienestar, convivencia y relaciones humanas en entornos digitales.",
  },
  {
    name: "Locky",
    role: "Agente de Seguridad Digital",
    competence: "Seguridad y protección",
    color: "#0077FF",
    image: "/guardians/locky.png",
    slug: "locky",
    tutorDe: "siginex",
    description:
      "Ayuda a proteger información, privacidad, identidad y prácticas seguras en línea.",
  },
  {
    name: "Lex",
    role: "Agente de Pensamiento Crítico",
    competence: "Pensamiento crítico y ética",
    color: "#FFC857",
    image: "/guardians/lex.png",
    slug: "lex",
    tutorDe: "pilar Autonomía (DQUILIBRIO)",
    description:
      "Formula preguntas, explora dilemas y ayuda a tomar decisiones digitales con criterio.",
  },
  {
    name: "Byte",
    role: "Agente de Alfabetización Digital",
    competence: "Aprendizaje e inteligencia digital",
    color: "#00C49A",
    image: "/guardians/byte.png",
    slug: "byte",
    tutorDe: "tutoria",
    description:
      "Hace comprensible lo complejo y acompaña el desarrollo de capacidades para aprender con tecnología.",
  },
  {
    name: "Detective DQ",
    role: "Agente de Discernimiento Digital",
    competence: "Investigación y verificación",
    color: "#6C63FF",
    image: "/guardians/detective-dq.png",
    slug: "detective-dq",
    tutorDe: "dqnexus",
    description:
      "Investiga, contrasta fuentes y ayuda a distinguir evidencia, interpretación y desinformación.",
  },
  {
    name: "Nexo",
    role: "Agente de Conexión Digital",
    competence: "Colaboración y comunidad",
    color: "#00B4D8",
    image: "/guardians/nexo.png",
    slug: "nexo",
    tutorDe: "academia",
    description:
      "Conecta personas, conocimientos y oportunidades para construir soluciones colectivas.",
  },
  {
    name: "Nova",
    role: "Agente de Innovación Digital",
    competence: "Innovación y transformación",
    color: "#FF7A00",
    image: "/guardians/nova.png",
    slug: "nova",
    tutorDe: "emprendimiento-creativo",
    description:
      "Impulsa ideas, experimentación y proyectos que convierten posibilidades tecnológicas en impacto.",
  },
] as const;

// Texto de la tarjeta de cita (8vo elemento de la grilla de Equipo)
export const guardiansQuote =
  "Cada guardián tiene un territorio de competencia y una función real dentro de las experiencias del Ecosistema ConcienTIC.";
