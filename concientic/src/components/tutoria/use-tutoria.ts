"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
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
/** Celular: menos de 760 px (el mismo corte que usa tutoria-app.css). */
const CONSULTA_CELULAR = "(max-width: 759.98px)";

function useConsulta(consulta: string): boolean {
  const suscribir = useCallback(
    (avisar: () => void) => {
      const lista = window.matchMedia(consulta);
      lista.addEventListener("change", avisar);
      return () => lista.removeEventListener("change", avisar);
    },
    [consulta],
  );
  return useSyncExternalStore(
    suscribir,
    () => window.matchMedia(consulta).matches,
    () => false,
  );
}

/** True si la persona pidió menos movimiento. */
export function usePrefiereMenosMovimiento(): boolean {
  return useConsulta(CONSULTA_MENOS_MOVIMIENTO);
}

/** True en pantallas de menos de 760 px de ancho. */
export function useEsCelular(): boolean {
  return useConsulta(CONSULTA_CELULAR);
}
