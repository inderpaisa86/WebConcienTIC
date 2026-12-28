/** Tipos del contenido aprobado de TutorIA (src/content/tutoria-v1/*.json). */

export type FamiliaId = "of" | "co" | "pr" | "cr" | "mo" | "ed" | "ot";
export type EjeId = "E" | "I" | "H";
/** Clave en guardianes.json (Detective DQ es "dq"). */
export type GuardianId = "byte" | "nova" | "nexo" | "lex" | "dq" | "locky" | "emi";
export type NivelUso = "0" | "1" | "2";
export type CapsulasPorSemana = "1" | "3" | "6";

export type Guardian = {
  nombre: string;
  genero: "masculino" | "femenino";
  competencia: string;
  color: string;
  imagen: string;
  voz_azure: string;
};

export type Fuente = { nombre: string; url: string; en_ingles: boolean };

export type Linea = { habla: "experto" | "curioso"; texto: string };
export type Escena = { titulo: string; lineas: Linea[] };
export type PreguntaEvaluacion = {
  pregunta: string;
  opciones: string[];
  correcta: number;
  explicacion: string;
};

export type Capsula = {
  id: string;
  eje: EjeId;
  titulo: string;
  minutos: number;
  experto: GuardianId;
  curioso: GuardianId;
  fuentes: string[];
  escenas: Escena[];
  ejemplos_por_familia: Record<FamiliaId, string>;
  evaluacion: PreguntaEvaluacion[];
};

export type Decision = {
  pregunta: string;
  opciones: string[];
  /** Siempre 0: la interfaz mezcla las opciones con un orden fijo por reto. */
  correcta: number;
  explicacion: string;
};

export type Reto = {
  id: string;
  titulo: string;
  situacion: string;
  decisiones: Decision[];
};

export type OpcionDiagnostico = { valor: string; texto: string };
export type PreguntaDiagnostico = { pregunta: string; opciones: OpcionDiagnostico[] };

/** Respuestas del diagnóstico, en orden: familia, uso previo, qué resolver primero, cápsulas por semana. */
export type RespuestasDiagnostico = [FamiliaId, NivelUso, EjeId, CapsulasPorSemana];

/** Una cápsula dentro de la ruta; `opcional` cuando la persona ya usa la IA seguido (solo c1). */
export type ItemRuta = { id: string; eje: EjeId; opcional: boolean };

export type Ruta = {
  items: ItemRuta[];
  /** Cantidad de cápsulas no opcionales. */
  total: number;
  semanas: number;
  porSemana: number;
};

/** Estado guardado en el navegador bajo la clave `tutoria.v1`. */
export type EstadoTutoria = {
  diag: Array<string | null>;
  hechas: string[];
  /** Índices de retos hechos por familia. */
  retos: Partial<Record<FamiliaId, number[]>>;
  letraGrande: boolean;
};
