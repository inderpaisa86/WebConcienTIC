"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { guardianes } from "@/lib/tutoria/datos";
import {
  cargarManifiesto,
  navegadorTieneVocesAzure,
  type ManifiestoAudio,
} from "@/lib/tutoria/voz";

const MANIFIESTO_VACIO: ManifiestoAudio = {};
let manifiestoEnCurso: Promise<ManifiestoAudio> | null = null;

/** Manifiesto de audios (se descarga una sola vez y bajo demanda). Vacío si aún no hay audios. */
export function useManifiestoAudio(): ManifiestoAudio {
  const [manifiesto, setManifiesto] = useState<ManifiestoAudio>(MANIFIESTO_VACIO);

  useEffect(() => {
    let activo = true;
    manifiestoEnCurso ??= cargarManifiesto();
    manifiestoEnCurso.then((datos) => {
      if (activo) setManifiesto(datos);
    });
    return () => {
      activo = false;
    };
  }, []);

  return manifiesto;
}

function suscribirVoces(avisar: () => void) {
  if (!("speechSynthesis" in window)) return () => {};
  window.speechSynthesis.addEventListener("voiceschanged", avisar);
  return () => window.speechSynthesis.removeEventListener("voiceschanged", avisar);
}

/** True si el navegador expone las voces de Azure Salome y Gonzalo (es-CO). */
export function useVocesAzureDelNavegador(): boolean {
  return useSyncExternalStore(
    suscribirVoces,
    () => navegadorTieneVocesAzure(Object.values(guardianes)),
    () => false,
  );
}
