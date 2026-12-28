/**
 * Reglas puras de la ruta de TutorIA (sin React ni acceso al navegador).
 * Solo importa tipos (se borran al ejecutar), así `node --test` corre las pruebas sin compilar.
 */
import type {
  CapsulasPorSemana,
  EjeId,
  ItemRuta,
  NivelUso,
  RespuestasDiagnostico,
  Ruta,
} from "./tipos";

const MESES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
] as const;

const ID_INTRODUCCION = "c1";
const ID_CIERRE = "c10";
const DIAS_POR_SEMANA = 7;

const ORDEN_EJES: Record<EjeId, readonly EjeId[]> = {
  E: ["E", "I", "H"],
  I: ["I", "E", "H"],
  H: ["H", "E", "I"],
};

type CapsulaBasica = { id: string; eje: EjeId };

/**
 * Reglas de la ruta (diseño, puntos 1 a 5):
 * 1. Orden de ejes según lo que la persona quiere resolver primero.
 * 2. Si nunca ha usado la IA y el primer eje no es E, c1 va de primera.
 * 3. Si la usa seguido, c1 queda como opcional.
 * 4. c10 siempre al final.
 * 5. Semanas = ceil(cápsulas no opcionales / cápsulas por semana).
 */
export function construirRuta(
  capsulas: readonly CapsulaBasica[],
  nivel: NivelUso,
  objetivo: EjeId,
  porSemana: CapsulasPorSemana,
): Ruta {
  const porEje = (eje: EjeId) => capsulas.filter((c) => c.eje === eje);
  let ordenadas = ORDEN_EJES[objetivo].flatMap(porEje);

  if (nivel === "0" && objetivo !== "E") {
    const introduccion = ordenadas.find((c) => c.id === ID_INTRODUCCION);
    if (introduccion) {
      ordenadas = [introduccion, ...ordenadas.filter((c) => c.id !== ID_INTRODUCCION)];
    }
  }

  const cierre = ordenadas.find((c) => c.id === ID_CIERRE);
  if (cierre) {
    ordenadas = [...ordenadas.filter((c) => c.id !== ID_CIERRE), cierre];
  }

  const items: ItemRuta[] = ordenadas.map((c) => ({
    id: c.id,
    eje: c.eje,
    opcional: nivel === "2" && c.id === ID_INTRODUCCION,
  }));
  const total = items.filter((i) => !i.opcional).length;
  const cantidad = Number(porSemana);
  return { items, total, porSemana: cantidad, semanas: Math.ceil(total / cantidad) };
}

/** Convierte las respuestas del diagnóstico en ruta. */
export function rutaDesdeRespuestas(
  capsulas: readonly CapsulaBasica[],
  respuestas: RespuestasDiagnostico,
): Ruta {
  const [, nivel, objetivo, porSemana] = respuestas;
  return construirRuta(capsulas, nivel, objetivo, porSemana);
}

/** Suma `dias` a `base` sin modificarla. */
export function sumarDias(base: Date, dias: number): Date {
  const fecha = new Date(base);
  fecha.setDate(fecha.getDate() + dias);
  return fecha;
}

export function formatearFecha(fecha: Date): string {
  return `${fecha.getDate()} de ${MESES[fecha.getMonth()]}`;
}

/** Fecha de cierre = hoy + semanas × 7 − 1. */
export function fechaCierre(hoy: Date, semanas: number): Date {
  return sumarDias(hoy, semanas * DIAS_POR_SEMANA - 1);
}

/** Rango de la semana `indice` (0 = primera): «12 de enero al 18 de enero». */
export function rangoSemana(hoy: Date, indice: number): string {
  const inicio = sumarDias(hoy, indice * DIAS_POR_SEMANA);
  const fin = sumarDias(inicio, DIAS_POR_SEMANA - 1);
  return `${formatearFecha(inicio)} al ${formatearFecha(fin)}`;
}

/** Reparte las cápsulas no opcionales en semanas. */
export function planPorSemanas(ruta: Ruta): ItemRuta[][] {
  const activas = ruta.items.filter((i) => !i.opcional);
  return Array.from({ length: ruta.semanas }, (_, semana) =>
    activas.slice(semana * ruta.porSemana, (semana + 1) * ruta.porSemana),
  );
}

/** Siguiente cápsula no opcional y no hecha, si existe. `excepto` omite una cápsula (la actual). */
export function siguienteCapsula(
  ruta: Ruta,
  hechas: readonly string[],
  excepto?: string,
): string | null {
  const item = ruta.items.find((i) => !i.opcional && !hechas.includes(i.id) && i.id !== excepto);
  return item ? item.id : null;
}

/** Texto de la última escena: `@` = ejemplo de la familia, `{fam}` = nombre en minúsculas. */
export function resolverTexto(texto: string, ejemplo: string, nombreFamilia: string): string {
  if (texto === "@") return ejemplo;
  return texto.replace("{fam}", nombreFamilia.toLowerCase());
}

/** Hash entero estable de una cadena (semilla del orden de las opciones de un reto). */
export function hashSemilla(texto: string): number {
  let x = 7;
  for (const caracter of texto) x = (x * 31 + caracter.charCodeAt(0)) | 0;
  return Math.abs(x);
}

/** Permutación fija de [0..n-1] con un generador lineal congruencial. */
export function permutacion(n: number, semilla: number): number[] {
  const orden = Array.from({ length: n }, (_, i) => i);
  let x = semilla || 1;
  for (let i = n - 1; i > 0; i--) {
    x = (x * 1103515245 + 12345) & 0x7fffffff;
    const j = x % (i + 1);
    [orden[i], orden[j]] = [orden[j], orden[i]];
  }
  return orden;
}

/** Orden fijo de las 3 opciones de una decisión: depende solo del reto y la decisión. */
export function ordenOpciones(familia: string, indiceReto: number, decision: number): number[] {
  return permutacion(3, hashSemilla(`${familia}${indiceReto}-${decision}`));
}

/** Clave de audio: `{capsula}-{escena}-{linea}` y, si el texto depende de la familia, `-{familia}`. */
export function claveAudio(
  idCapsula: string,
  escena: number,
  linea: number,
  texto: string,
  familia: string,
): string {
  const dependeFamilia = texto === "@" || texto.includes("{fam}");
  return `${idCapsula}-${escena}-${linea}${dependeFamilia ? `-${familia}` : ""}`;
}

/** Texto visible según el avance del audio (proporción 0..1), cortado en el último espacio. */
export function textoParcial(texto: string, proporcion: number): string {
  if (proporcion >= 1) return texto;
  const limite = Math.max(0, Math.floor(texto.length * proporcion));
  const corte = texto.slice(0, limite);
  const espacio = corte.lastIndexOf(" ");
  return espacio > 0 ? corte.slice(0, espacio) : "";
}
