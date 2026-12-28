// Fuente: ECOSISTEMA.md (proyecto raíz "Supersistema ConcienTIC") + landings v14.
// Numeración oficial de laboratorios según las carpetas del ecosistema:
// 1 Siginex · 2 El Arte que Conecta / Emprendimiento creativo · 3 DQNexus · 4 TutorIA · 5 Academia ConcienTIC.
// Estados: confirmar con Jeimy antes de cada publicación (no presuponer funcionalidades publicadas).

export type EstadoLab = "lanzamiento" | "desarrollo" | "preparacion" | "proximamente";

export const laboratorios = [
  {
    numero: 1,
    slug: "siginex",
    nombre: "Siginex",
    area: "Gestión inteligente",
    descripcion:
      "Sistema inteligente para los sistemas integrales de gestión y la seguridad y salud en el trabajo. Apoya la información, la identificación de riesgos y las decisiones preventivas, con supervisión humana.",
    esencia: "Menos tiempo en trámites, más tiempo para cuidar a las personas.",
    estado: "desarrollo" as EstadoLab,
    guardian: "locky",
    color: "#0077FF",
    ruta: "/laboratorios/siginex",
    demo: "https://siginex.vercel.app/diagnostico",
  },
  {
    numero: 2,
    slug: "emprendimiento-creativo",
    nombre: "El Arte que Conecta",
    area: "Emprendimiento creativo",
    descripcion:
      "Sistema inteligente para emprendimientos creativos. Ayuda a quienes crean con sus manos a ordenar su marca, su contenido y sus ventas con apoyo de IA.",
    esencia: "La IA se encarga de lo repetitivo para que el tiempo vuelva al taller.",
    estado: "lanzamiento" as EstadoLab, // "En lanzamiento · diciembre 2026"
    guardian: "nova",
    color: "#FF7A00",
    ruta: "/laboratorios/emprendimiento-creativo", // landing intermedia
    destino: "/elartequeconecta", // CONFIRMAR ruta definitiva
  },
  {
    numero: 3,
    slug: "dqnexus",
    nombre: "DQNexus",
    area: "Autodiagnóstico digital",
    descripcion:
      "Autodiagnóstico de competencias digitales. Te ubica en tu nivel y te propone una ruta: primero la Biblioteca abierta, gratuita, y luego la Academia.",
    esencia: "Conocerte antes de consumir más contenido.",
    estado: "proximamente" as EstadoLab,
    guardian: "detective-dq",
    color: "#6C63FF",
    ruta: "/laboratorios/dqnexus",
  },
  {
    numero: 4,
    slug: "tutoria",
    nombre: "TutorIA",
    area: "Aprendizaje acompañado",
    descripcion:
      "Rutas de cápsulas de máximo 10 minutos para entender la IA, su impacto en el trabajo y las habilidades que necesitas, según tu oficio.",
    esencia: "Aprender a tu ritmo, sin perder el criterio propio.",
    estado: "proximamente" as EstadoLab, // landing: "En entrenamiento"
    guardian: "byte",
    color: "#00C49A",
    ruta: "/laboratorios/tutoria",
  },
  {
    numero: 5,
    slug: "academia",
    nombre: "Academia ConcienTIC",
    area: "Formación",
    descripcion:
      "Cursos, workshops, bootcamps y talleres prácticos en Hotmart, construidos con la evidencia real de los laboratorios.",
    esencia: "Enseñamos lo que ya probamos.",
    estado: "preparacion" as EstadoLab,
    guardian: "nexo",
    color: "#00B4D8",
    ruta: "/laboratorios/academia",
    hotmart: null as string | null, // PENDIENTE: URL real de la Academia en Hotmart
  },
] as const;

// Orden de presentación en la home (El Arte que Conecta destacado por lanzamiento):
export const ordenHome = [
  "emprendimiento-creativo",
  "siginex",
  "dqnexus",
  "tutoria",
  "academia",
] as const;

export const filosofia = {
  frase: "En ConcienTIC creemos que la tecnología bien usada nos devuelve tiempo para lo esencial.",
  usoInteligente:
    "Usarla para aprender, crear y emprender, y saber cuándo soltarla para conectar con las manos, con el tiempo y con otras personas.",
  firma: "Proyecto del Ecosistema ConcienTIC",
} as const;

// Formato común de evidencia (lo usan la Academia y TutorIA):
export const campoEvidencia = [
  "Antes, sin IA (roles y tiempos)",
  "Con IA (roles y tiempo de la IA)",
  "Tiempo liberado como aporte humano",
  "Riesgos de IA activados (ISO/IEC 23894)",
] as const;
