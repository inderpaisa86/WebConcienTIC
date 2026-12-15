// Copy literal de la home v14 (entregables_v8/docs/reference-v14/index.html).
// Los datos de cada laboratorio (nombre, área, descripción, esencia, estado, Guardián y ruta)
// salen de src/content/laboratorios.ts; aquí solo vive el copy propio de la home.
import type { GuardianSlug } from "@/components/ecosistema/guardian-avatar";

export const homeMeta = {
  title: "ConcienTIC · Tecnología bien usada, tiempo para lo esencial",
  description:
    "ConcienTIC es un ecosistema de laboratorios que usan la inteligencia artificial con criterio para aprender, crear y emprender. Nos acompañan los Guardianes de la Inteligencia Digital.",
} as const;

export const homeHero = {
  pill: "● Ecosistema de inteligencia digital",
  titulo: "La tecnología bien usada nos devuelve",
  destacado: "tiempo para lo esencial.",
  lead: "Somos un ecosistema de laboratorios donde la IA se usa con criterio para aprender, crear y emprender. También se aprende a soltarla, para volver a las manos, al tiempo y a las personas.",
  ctaPrincipal: { label: "Explora los laboratorios →", href: "#laboratorios" },
  ctaSecundario: { label: "Conoce a los Guardianes", href: "#guardianes" },
  squadLabel: "Guardianes de la Inteligencia Digital",
  /** Orden de la fila de la portada (distinto del orden de la grilla). */
  squad: [
    { slug: "emi", nombre: "Emi", etiqueta: "Emi · Empatía" },
    { slug: "locky", nombre: "Locky", etiqueta: "Locky · Seguridad" },
    { slug: "lex", nombre: "Lex", etiqueta: "Lex · Pensamiento crítico" },
    { slug: "nova", nombre: "Nova", etiqueta: "Nova · Innovación" },
    { slug: "byte", nombre: "Byte", etiqueta: "Byte · Alfabetización" },
    { slug: "detective-dq", nombre: "Detective DQ", etiqueta: "Detective DQ · Discernimiento" },
    { slug: "nexo", nombre: "Nexo", etiqueta: "Nexo · Conexión" },
  ] as const satisfies readonly { slug: GuardianSlug; nombre: string; etiqueta: string }[],
} as const;

export const homeFilosofia = {
  pill: "Filosofía · DQUILIBRIO",
  titulo: "No se trata de usar menos tecnología.",
  destacado: "Se trata de elegir.",
  lead: "DQUILIBRIO es nuestra forma de habitar lo digital: recuperar la capacidad de decidir dónde, cuándo y para qué usamos la tecnología.",
  manifiesto: {
    frase:
      "“En ConcienTIC creemos que la tecnología bien usada nos devuelve tiempo para lo esencial.”",
    small:
      "La usamos para aprender, crear y emprender, y sabemos cuándo soltarla para conectar con las manos, con el tiempo y con otras personas.",
    guardianes: ["emi", "nexo"] as const satisfies readonly GuardianSlug[],
  },
  pilares: [
    {
      numero: "01",
      titulo: "Atención",
      texto: "Recuperar presencia. Notar qué nos interrumpe y qué nos dispersa.",
      guardian: "emi",
      nombreGuardian: "Emi",
      href: "/dquilibrio/atencion.html",
    },
    {
      numero: "02",
      titulo: "Información",
      texto: "Reducir la saturación. Decidir qué merece entrar.",
      guardian: "byte",
      nombreGuardian: "Byte",
      href: "/dquilibrio/informacion.html",
    },
    {
      numero: "03",
      titulo: "Discernimiento",
      texto: "Decidir con criterio. Comparar y verificar antes de responder.",
      guardian: "detective-dq",
      nombreGuardian: "Detective DQ",
      href: "/dquilibrio/discernimiento.html",
    },
    {
      numero: "04",
      titulo: "Autonomía",
      texto: "Elegir conscientemente. Convertir decisiones en prácticas.",
      guardian: "lex",
      nombreGuardian: "Lex",
      href: "/dquilibrio/autonomia.html",
    },
  ] as const satisfies readonly {
    numero: string;
    titulo: string;
    texto: string;
    guardian: GuardianSlug;
    nombreGuardian: string;
    href: string;
  }[],
  ciclo: {
    label: "Ciclo DQUILIBRIO",
    titulo: "Un ciclo, no una carrera:",
    pasos: [
      { texto: "Detener", color: "var(--ct-emi)" },
      { texto: "Observar", color: "var(--ct-byte)" },
      { texto: "Discernir", color: "var(--ct-dq)", claro: true },
      { texto: "Elegir", color: "var(--ct-lex)" },
      { texto: "Equilibrar", color: "var(--ct-nexo)" },
    ],
  },
} as const;

export const homeLaboratorios = {
  pill: "Laboratorios",
  titulo: "Cinco laboratorios que convierten la filosofía",
  destacado: "en práctica.",
  lead: "Cada laboratorio responde a un reto real y lo acompaña un Guardián. En todos, la IA tiene un papel y las personas conservan el protagonismo.",
  destacadoSlug: "emprendimiento-creativo",
  estadoDestacado: "En lanzamiento · diciembre 2026",
  altDestacado: "Nova, Guardián de la Innovación Digital",
  esenciaLabel: "Esencia:",
  enlaces: {
    "emprendimiento-creativo": "Entrar al laboratorio →",
    siginex: "Conocer Siginex →",
    dqnexus: "Conocer DQNexus →",
    tutoria: "Conocer TutorIA →",
    academia: "Conocer la Academia →",
  },
  /** Texto del Guardián guía; los fragmentos <b>…</b> se muestran en negrita. */
  guias: {
    siginex: "Lo acompaña <b>Locky</b>, Guardián de la Seguridad",
    dqnexus: "Lo acompaña <b>Detective DQ</b>, Guardián del Discernimiento",
    tutoria: "Lo acompaña <b>Byte</b>, Guardián de la Alfabetización",
    academia: "La acompaña <b>Nexo</b>, Guardián de la Conexión",
  },
} as const;

export const homeGuardianes = {
  pill: "Guardianes de la Inteligencia Digital",
  titulo: "Siete guardianes.",
  destacado: "Una misma misión.",
  lead: "Cada Guardián encarna una competencia para habitar el mundo digital con criterio. Juntos acompañan a las personas en todos los laboratorios del ecosistema.",
  intro: {
    titulo: "La IA tiene un papel. Las personas, el protagonismo.",
    texto:
      "Los Guardianes no deciden por ti: te ayudan a hacer mejores preguntas, a cuidar tu atención y a elegir con criterio.",
  },
} as const;

export const homeComoTrabajamos = {
  pill: "Cómo trabajamos",
  titulo: "Probamos, documentamos",
  destacado: "y enseñamos.",
  lead: "Los laboratorios no son vitrinas: allí aprendemos haciendo. Lo que funciona se convierte en formación.",
  pasos: [
    {
      numero: "01",
      titulo: "Probamos",
      texto:
        "Cada laboratorio resuelve un reto real con apoyo de IA, y siempre es una persona quien toma las decisiones.",
      c1: "var(--ct-nova)",
      c2: "var(--ct-emi)",
    },
    {
      numero: "02",
      titulo: "Documentamos",
      texto:
        "Registramos cómo se hacía antes sin IA, cómo se hace ahora, en qué usamos el tiempo liberado y qué riesgos aparecen.",
      c1: "var(--ct-dq)",
      c2: "var(--ct-blue)",
    },
    {
      numero: "03",
      titulo: "Enseñamos",
      texto:
        "Esa evidencia se vuelve cursos y talleres de la Academia ConcienTIC, con casos reales y no supuestos.",
      c1: "#2ecc71",
      c2: "var(--ct-cyan)",
    },
  ],
  gobernanza: {
    guardian: "locky",
    alt: "Locky",
    titulo: "IA con responsabilidad.",
    texto:
      "Gestionamos los riesgos de la IA con la norma ISO/IEC 23894 y nos alineamos con ISO/IEC 42001, el NIST AI RMF, el EU AI Act y la normativa colombiana, incluida la Ley 1581 de 2012 de protección de datos.",
  },
} as const;

export const homeContacto = {
  titulo: "¿Construimos juntos?",
  texto:
    "Si tu organización, tu emprendimiento o tu equipo quiere usar la IA con criterio, los Guardianes y nosotros te esperamos.",
  cta: "Escríbenos →",
  dialogoTitulo: "¿Construimos juntos?",
  secundario: { label: "Ver laboratorios", href: "#laboratorios" },
  guardian: "nova",
  alt: "Nova saludando",
} as const;
