"use client";

import { useMemo, useSyncExternalStore } from "react";
import { obtenerAlmacen, obtenerAlmacenServidor, suscribir } from "@/lib/tutoria/estado";

/** Estado de TutorIA guardado en el navegador. En el servidor devuelve el estado vacío. */
export function useTutoria() {
  return useSyncExternalStore(suscribir, obtenerAlmacen, obtenerAlmacenServidor);
}

const sinSuscripcion = () => () => {};

/** Clave AAAA-M-D del día local; cambia solo cuando cambia el día. */
const claveDeHoy = () => {
  const ahora = new Date();
  return `${ahora.getFullYear()}-${ahora.getMonth()}-${ahora.getDate()}`;
};

/** Fecha de hoy (a las 00:00 locales) o null mientras se renderiza en el servidor. */
export function useHoy(): Date | null {
  const clave = useSyncExternalStore(sinSuscripcion, claveDeHoy, () => "");
  return useMemo(() => {
    if (!clave) return null;
    const [anio, mes, dia] = clave.split("-").map(Number);
    return new Date(anio, mes, dia);
  }, [clave]);
}

const CONSULTA_MENOS_MOVIMIENTO = "(prefers-reduced-motion: reduce)";

function suscribirMovimiento(avisar: () => void) {
  const consulta = window.matchMedia(CONSULTA_MENOS_MOVIMIENTO);
  consulta.addEventListener("change", avisar);
  return () => consulta.removeEventListener("change", avisar);
}

/** True si la persona pidió menos movimiento. */
export function usePrefiereMenosMovimiento(): boolean {
  return useSyncExternalStore(
    suscribirMovimiento,
    () => window.matchMedia(CONSULTA_MENOS_MOVIMIENTO).matches,
    () => false,
  );
}
