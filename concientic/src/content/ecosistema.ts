// Contenido común del Ecosistema ConcienTIC v8: menú, pie, firma y notas legales.
// Fuente: entregables_v8/docs/reference-v14/*.html (header y footer de cada referencia).
// "Laboratorios" apunta a /laboratorios (spec §16.4); en la home v14 iba a #laboratorios.

export const navEcosistema = [
  { label: "Filosofía", href: "/#filosofia" },
  { label: "Laboratorios", href: "/laboratorios" },
  { label: "Guardianes", href: "/#guardianes" },
  { label: "Cómo trabajamos", href: "/#como-trabajamos" },
] as const;

export const ctaHeader = { label: "Conversemos", href: "/#contacto" } as const;

export const footerLinks = [...navEcosistema, { label: "Contacto", href: "/#contacto" }] as const;

export const firma = "Proyecto del Ecosistema ConcienTIC";

/** Nota legal del pie por ruta (texto literal del <p> del footer de cada referencia v14). */
export const notasLegales: Readonly<Record<string, string>> = {
  "/laboratorios/siginex":
    "Siginex es un laboratorio de ConcienTIC. El diagnóstico es orientativo y no sustituye una auditoría formal. Precios en pesos colombianos.",
  "/laboratorios/dqnexus":
    "DQNexus es un laboratorio de ConcienTIC. El autodiagnóstico es orientativo y no sustituye una evaluación profesional ni otorga certificación.",
  "/laboratorios/emprendimiento-creativo":
    "Emprendimiento creativo es un laboratorio de ConcienTIC. Su caso piloto es El Arte que Conecta.",
  "/laboratorios/academia":
    "La Academia ConcienTIC es el laboratorio de formación del ecosistema. Sus programas se publican en Hotmart.",
  "/laboratorios/tutoria":
    "TutorIA es un laboratorio de ConcienTIC en entrenamiento. Es una herramienta educativa basada en IA para personas mayores de 18 años. No reemplaza el criterio profesional ni la asesoría especializada, y no ofrece acompañamiento en salud mental: ante cualquier malestar, consulta a un profesional de la salud.",
};

export const copyrightHome = "© 2026 ConcienTIC · Conciencia · Aprendizaje · Transformación";

export const copyrightLab = "© 2026 ConcienTIC";
