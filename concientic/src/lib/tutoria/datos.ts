/** Contenido aprobado de TutorIA, importado en compilación y tipado. No se reescribe aquí. */
import capsulasJson from "@/content/tutoria-v1/capsulas.json";
import diagnosticoJson from "@/content/tutoria-v1/diagnostico.json";
import ejesJson from "@/content/tutoria-v1/ejes.json";
import familiasJson from "@/content/tutoria-v1/familias.json";
import fuentesJson from "@/content/tutoria-v1/fuentes.json";
import guardianesJson from "@/content/tutoria-v1/guardianes.json";
import retosJson from "@/content/tutoria-v1/retos.json";
import type {
  Capsula,
  EjeId,
  FamiliaId,
  Fuente,
  Guardian,
  GuardianId,
  PreguntaDiagnostico,
  Reto,
} from "./tipos";

export const capsulas = capsulasJson as Capsula[];
export const diagnostico = diagnosticoJson as PreguntaDiagnostico[];
export const ejes = ejesJson as Record<EjeId, { n: string; gu: GuardianId }>;
export const familias = familiasJson as Record<FamiliaId, string>;
export const fuentes = fuentesJson as Record<string, Fuente>;
export const guardianes = guardianesJson as Record<GuardianId, Guardian>;
export const retosPorFamilia = retosJson.por_familia as Record<FamiliaId, Reto[]>;
export const preguntasDecision = retosJson.decisiones as string[];

export const ordenEjes: readonly EjeId[] = ["E", "I", "H"];
export const idsFamilias = Object.keys(familias) as FamiliaId[];

export const capsulaPorId = (id: string): Capsula | undefined => capsulas.find((c) => c.id === id);

/** Etiquetas de las 3 decisiones de un reto. */
export const pasosReto = ["Pídelo bien", "Cuida los datos", "Compruébalo"] as const;

export const esFamilia = (valor: string | null | undefined): valor is FamiliaId =>
  valor != null && valor in familias;
