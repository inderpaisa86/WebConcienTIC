/**
 * Estado de TutorIA en el navegador (clave `tutoria.v1`). Solo cliente.
 * Lectura y escritura dentro de try/catch; si localStorage falla, la sesión sigue en memoria.
 * Se expone como store externo para useSyncExternalStore (sin efectos que fijen estado).
 */
import type { EstadoTutoria, FamiliaId } from "./tipos";
import { esFamilia } from "./datos";

export const CLAVE_ALMACEN = "tutoria.v1";

export const ESTADO_INICIAL: EstadoTutoria = {
  diag: [null, null, null, null],
  hechas: [],
  retos: {},
  letraGrande: false,
};

type Almacen = { estado: EstadoTutoria; persiste: boolean };

const SERVIDOR: Almacen = { estado: ESTADO_INICIAL, persiste: true };

let almacen: Almacen | null = null;
const oyentes = new Set<() => void>();

const esTextoONulo = (v: unknown): v is string | null => v === null || typeof v === "string";

/** Valida lo leído: lo que no cuadra con el formato se descarta. */
export function normalizarEstado(crudo: unknown): EstadoTutoria {
  if (typeof crudo !== "object" || crudo === null) return ESTADO_INICIAL;
  const dato = crudo as Record<string, unknown>;

  const diag =
    Array.isArray(dato.diag) && dato.diag.length === 4 && dato.diag.every(esTextoONulo)
      ? (dato.diag as Array<string | null>)
      : ESTADO_INICIAL.diag;
  const hechas = Array.isArray(dato.hechas)
    ? dato.hechas.filter((x): x is string => typeof x === "string")
    : [];

  const retos: EstadoTutoria["retos"] = {};
  if (typeof dato.retos === "object" && dato.retos !== null) {
    for (const [familia, lista] of Object.entries(dato.retos)) {
      if (esFamilia(familia) && Array.isArray(lista)) {
        retos[familia as FamiliaId] = lista.filter((n): n is number => Number.isInteger(n));
      }
    }
  }
  return { diag, hechas, retos, letraGrande: dato.letraGrande === true };
}

function cargar(): Almacen {
  try {
    const texto = window.localStorage.getItem(CLAVE_ALMACEN);
    return { estado: texto ? normalizarEstado(JSON.parse(texto)) : ESTADO_INICIAL, persiste: true };
  } catch {
    return { estado: ESTADO_INICIAL, persiste: false };
  }
}

export function obtenerAlmacen(): Almacen {
  if (almacen === null) almacen = cargar();
  return almacen;
}

export const obtenerAlmacenServidor = (): Almacen => SERVIDOR;

export function suscribir(oyente: () => void): () => void {
  oyentes.add(oyente);
  return () => {
    oyentes.delete(oyente);
  };
}

/** Reemplaza el estado, intenta guardarlo y avisa a los componentes. */
export function guardarEstado(siguiente: EstadoTutoria): void {
  let persiste = obtenerAlmacen().persiste;
  try {
    window.localStorage.setItem(CLAVE_ALMACEN, JSON.stringify(siguiente));
    persiste = true;
  } catch {
    persiste = false;
  }
  almacen = { estado: siguiente, persiste };
  oyentes.forEach((oyente) => oyente());
}

export function actualizarEstado(cambio: (actual: EstadoTutoria) => EstadoTutoria): void {
  guardarEstado(cambio(obtenerAlmacen().estado));
}
