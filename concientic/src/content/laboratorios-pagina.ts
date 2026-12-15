// Contenido tipado de la página /laboratorios (LaboratoriosIA).
// Reproduce "tal cual" los textos en español del mock
// concientic_laboratoriosIA_v2.html (solo las secciones <main>).
// v8 (spec §23): cinco laboratorios; las tarjetas se generan desde laboratorios.ts.

export const laboratoriosPagina = {
  meta: {
    title: "LaboratoriosIA — ConcienTIC",
    description:
      "Explora los laboratorios de inteligencia artificial de ConcienTIC: El Arte que Conecta · Emprendimiento creativo, Siginex, DQNexus, TutorIA y Academia ConcienTIC.",
  },
  hero: {
    id: "inicio",
    pill: "Experimenta con intención. Aplica con criterio.",
    titleLead: "La inteligencia artificial empieza cuando la llevas",
    titleEmphasis: "a la práctica.",
    copy: "Conoce los laboratorios de ConcienTIC: espacios para explorar, aprender y aplicar inteligencia artificial en retos reales. Elige el que conecta con tu necesidad y continúa hacia su experiencia interactiva.",
    primaryCta: { label: "Explorar laboratorios", arrow: "↘", href: "#laboratorios" },
    secondaryCta: { label: "Conoce ConcienTIC ↗", href: "/" },
    note: "Menos ruido. Más criterio. Tecnología al servicio de las personas.",
  },
  labs: {
    id: "laboratorios",
    eyebrow: "Ecosistema de innovación aplicada",
    titleLead: "Cinco laboratorios.",
    titleTail: "Un propósito compartido.",
    intro:
      "Cada laboratorio responde a un reto diferente. Descubre su propósito y accede a la herramienta inteligente que te permitirá explorar, aprender o actuar.",
    // Las tarjetas salen de src/content/laboratorios.ts en el orden de la home (ordenHome).
    // Aquí solo vive el texto propio de esta página.
    tarjetas: {
      numeroLabel: "LABORATORIO",
      guiaAlt: "Guardián guía:",
      nombres: {
        "emprendimiento-creativo": "El Arte que Conecta · Emprendimiento creativo",
      },
      // TutorIA se muestra "En entrenamiento", igual que su landing.
      estados: {
        tutoria: "entrenamiento",
      },
      enlaces: {
        "emprendimiento-creativo": "Entrar al laboratorio",
        siginex: "Conocer Siginex",
        dqnexus: "Conocer DQNexus",
        tutoria: "Conocer TutorIA",
        academia: "Conocer la Academia",
      },
    },
    introBand: [
      {
        variant: "",
        miniLabel: "Cómo funciona",
        title: "Una introducción antes de la experiencia",
        description:
          "Esta página presenta el propósito de cada laboratorio y ayuda a elegir el punto de entrada adecuado antes de pasar al artefacto que opera el motor de IA.",
      },
      {
        variant: "accent",
        miniLabel: "Una experiencia coherente",
        title: "Identidades propias, visión compartida",
        description:
          "Cada laboratorio podrá incorporar su logo, lenguaje y color de acento, manteniendo la misma estructura editorial y el sistema visual de ConcienTIC.",
      },
    ],
  },
  enfoque: {
    id: "enfoque",
    eyebrow: "Tecnología con intención",
    title: "La IA tiene un papel. Las personas conservan el protagonismo.",
    paragraph:
      "En ConcienTIC, la inteligencia artificial es un medio para comprender, crear y decidir mejor. Cada experiencia debe responder a una necesidad concreta y dejar espacio para el criterio humano.",
    cta: { label: "Conoce nuestra visión ↗", href: "/" },
    cards: [
      {
        title: "Propósito antes que ruido",
        description:
          "Experiencias que empiezan por una necesidad clara, no por consumir más contenido.",
      },
      {
        title: "Criterio y responsabilidad",
        description: "La IA acompaña el análisis; las personas interpretan, verifican y deciden.",
      },
      {
        title: "Aprender haciendo",
        description: "Explorar, probar y aplicar el conocimiento a situaciones concretas.",
      },
      {
        title: "Equilibrio digital",
        description: "Usar la tecnología de forma consciente, con intención y límites claros.",
      },
    ],
  },
  finalCta: {
    eyebrow: "Tu siguiente paso empieza aquí",
    title: "Encuentra el laboratorio que conecta con tu reto.",
    paragraph:
      "Explora las opciones, elige la experiencia que necesitas y continúa hacia el artefacto correspondiente.",
    cta: { label: "Elegir un laboratorio ↗", href: "#laboratorios" },
  },
} as const;
