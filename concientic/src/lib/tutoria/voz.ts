/**
 * Voz de TutorIA: solo Microsoft Azure AI Speech.
 * - Audios MP3 generados con Azure (manifest.json), servidos como archivos estáticos.
 * - Respaldo: voces de Azure del navegador (Edge) con nombre Salome o Gonzalo y lang es-CO.
 * Cualquier otra voz está prohibida: sin audio de Azure, la narración queda apagada.
 */
import type { Guardian } from "./tipos";

export const RUTA_AUDIO = "/tutoria/";
export const URL_MANIFIESTO = `${RUTA_AUDIO}audio/manifest.json`;

export const AVISO_SIN_AZURE =
  "Narración con voces de Azure: ábrelo en Microsoft Edge o espera los audios generados";

export type ManifiestoAudio = Record<string, string>;

/** Descarga el manifiesto; si no existe todavía (404) devuelve un manifiesto vacío. */
export async function cargarManifiesto(): Promise<ManifiestoAudio> {
  try {
    const respuesta = await fetch(URL_MANIFIESTO, { cache: "no-store" });
    if (!respuesta.ok) return {};
    const datos: unknown = await respuesta.json();
    if (typeof datos !== "object" || datos === null) return {};
    return Object.fromEntries(
      Object.entries(datos).filter((par): par is [string, string] => typeof par[1] === "string"),
    );
  } catch {
    return {};
  }
}

export const urlAudio = (archivo: string) => `${RUTA_AUDIO}${archivo}`;

/** Nombre de la voz de Azure que corresponde al Guardián ("Gonzalo" o "Salome"). */
export const nombreVoz = (guardian: Guardian) =>
  guardian.voz_azure.includes("Salome") ? "Salome" : "Gonzalo";

function vocesDisponibles(): SpeechSynthesisVoice[] {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  return window.speechSynthesis.getVoices();
}

/** Voz de Azure del navegador para el Guardián, o null si el navegador no la tiene. */
export function buscarVozNavegador(guardian: Guardian): SpeechSynthesisVoice | null {
  const nombre = nombreVoz(guardian);
  return (
    vocesDisponibles().find(
      (voz) => voz.lang.replace("_", "-").toLowerCase() === "es-co" && voz.name.includes(nombre),
    ) ?? null
  );
}

export function navegadorTieneVocesAzure(guardianes: readonly Guardian[]): boolean {
  return guardianes.every((guardian) => buscarVozNavegador(guardian) !== null);
}

export function detenerVozNavegador(): void {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

/** Lee el texto con la voz de Azure del navegador a velocidad normal. Resuelve al terminar. */
export function hablarConVozNavegador(texto: string, voz: SpeechSynthesisVoice): Promise<void> {
  return new Promise((resolver) => {
    const locucion = new SpeechSynthesisUtterance(texto);
    locucion.voice = voz;
    locucion.lang = "es-CO";
    locucion.rate = 1;
    locucion.onend = () => resolver();
    locucion.onerror = () => resolver();
    window.speechSynthesis.speak(locucion);
  });
}
