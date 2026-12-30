"use client";

import { useEffect, useRef, useState } from "react";
import { capsulaPorId, ejes, fuentes, retosPorFamilia } from "@/lib/tutoria/datos";
import { siguienteCapsula } from "@/lib/tutoria/ruta";
import type { FamiliaId, Ruta } from "@/lib/tutoria/tipos";
import { Conversacion } from "./conversacion";
import { Evaluacion } from "./evaluacion";
import { TarjetaGuardianes, type ModoVoz } from "./guardianes";
import { marcarRetoHecho } from "./mis-retos";
import { Reto } from "./reto";
import { useTutoria } from "./use-tutoria";
import { useManifiestoAudio, useVocesAzureDelNavegador } from "./use-voz";
import "./tutoria-app.css";

const FASES = [
  { largo: "1. Mira y escucha", corto: "1 Mira" },
  { largo: "2. Reto práctico", corto: "2 Reto" },
  { largo: "3. Comprueba", corto: "3 Comprueba" },
] as const;

type Props = {
  idCapsula: string;
  familia: FamiliaId;
  ruta: Ruta;
  hechas: readonly string[];
  /** Vista enfocada a pantalla completa (celular). */
  enfocada: boolean;
  alAprobar: (idCapsula: string) => void;
  alAbrirCapsula: (idCapsula: string) => void;
  alVerRuta: () => void;
};

/** Cápsula en tres partes: conversación, reto práctico y mini evaluación. Usar con `key` por cápsula. */
export function CapsulaVista({
  idCapsula,
  familia,
  ruta,
  hechas,
  enfocada,
  alAprobar,
  alAbrirCapsula,
  alVerRuta,
}: Props) {
  const capsula = capsulaPorId(idCapsula);
  const { estado } = useTutoria();
  const manifiesto = useManifiestoAudio();
  const vocesAzureDelNavegador = useVocesAzureDelNavegador();

  const [fase, setFase] = useState(0);
  const [escena, setEscena] = useState(0);
  const [conVoz, setConVoz] = useState(false);
  const [hizoReto, setHizoReto] = useState(false);
  const [indiceReto] = useState(() => {
    const hechos = estado.retos[familia] ?? [];
    const pendiente = retosPorFamilia[familia].findIndex((_, i) => !hechos.includes(i));
    return pendiente === -1 ? 0 : pendiente;
  });

  const botonVolver = useRef<HTMLButtonElement>(null);
  const verRutaRef = useRef(alVerRuta);
  useEffect(() => {
    verRutaRef.current = alVerRuta;
  });

  // Vista enfocada: el foco va a «← Mi ruta» al abrir y Escape cierra.
  useEffect(() => {
    if (!enfocada) return;
    botonVolver.current?.focus();
    const alTeclear = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") verRutaRef.current();
    };
    document.addEventListener("keydown", alTeclear);
    return () => document.removeEventListener("keydown", alTeclear);
  }, [enfocada]);

  // Al cambiar de fase o de escena, la vista vuelve al inicio.
  useEffect(() => {
    if (enfocada) window.scrollTo(0, 0);
  }, [enfocada, fase, escena]);

  if (!capsula) return null;

  const hayAudio = Object.keys(manifiesto).some((clave) => clave.startsWith(`${capsula.id}-`));
  const modoVoz: ModoVoz = hayAudio ? "audio" : vocesAzureDelNavegador ? "navegador" : "apagada";

  const idSiguiente = siguienteCapsula(ruta, hechas, capsula.id);
  const siguiente = idSiguiente
    ? { id: idSiguiente, titulo: capsulaPorId(idSiguiente)?.titulo ?? "" }
    : null;

  const irAFase = (nueva: number) => {
    setFase(nueva);
    if (nueva === 0) {
      setEscena(0);
      setConVoz(false);
    }
  };

  return (
    <section
      className={`tv1-banda tv1-banda--player ${enfocada ? "tv1-banda--enfocada" : ""}`}
      id="capsula"
      aria-labelledby="tv1-capsula-titulo"
    >
      {enfocada ? (
        <div className="tv1-sheet-top">
          <button ref={botonVolver} type="button" className="tv1-volver" onClick={alVerRuta}>
            ← Mi ruta
          </button>
          <b>{capsula.titulo}</b>
        </div>
      ) : null}
      <div className="tv1-banda__in tv1-dos">
        <div className="tv1-card tv1-capsula">
          <div className="tv1-card__enc">
            <b>{ejes[capsula.eje].n}</b>
            <span className="tv1-etiqueta">{capsula.minutos} min</span>
          </div>
          <h2 id="tv1-capsula-titulo">{capsula.titulo}</h2>
          <ol className="tv1-tabs" aria-label="Partes de la cápsula">
            {FASES.map((nombre, i) => (
              <li
                key={nombre.largo}
                className={i === fase ? "tv1-tab--on" : ""}
                aria-current={i === fase ? "step" : undefined}
              >
                <span className="tv1-tab-largo">{nombre.largo}</span>
                <span className="tv1-tab-corto">{nombre.corto}</span>
              </li>
            ))}
          </ol>

          {fase === 0 ? (
            <Conversacion
              key={`${capsula.id}-${escena}`}
              capsula={capsula}
              escena={escena}
              familia={familia}
              manifiesto={manifiesto}
              vocesAzureDelNavegador={vocesAzureDelNavegador}
              conVoz={conVoz}
              alCambiarVoz={setConVoz}
              alAnterior={() => setEscena((e) => Math.max(0, e - 1))}
              alSiguiente={() => setEscena((e) => Math.min(capsula.escenas.length - 1, e + 1))}
              alIrAlReto={() => {
                setConVoz(false);
                setFase(1);
              }}
            />
          ) : null}

          {fase === 1 ? (
            <Reto
              key={`${familia}-${indiceReto}`}
              familia={familia}
              indice={indiceReto}
              guardian={capsula.experto}
              alCompletar={() => {
                marcarRetoHecho(familia, indiceReto);
                setHizoReto(true);
              }}
              acciones={({ completo }) => (
                <>
                  <button type="button" className="tv1-btn tv1-btn--sec" onClick={() => irAFase(0)}>
                    Volver al video
                  </button>
                  {completo ? (
                    <button type="button" className="tv1-btn" onClick={() => setFase(2)}>
                      Ir a la mini evaluación
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="tv1-btn tv1-btn--sec"
                      onClick={() => setFase(2)}
                    >
                      Saltar el reto por ahora
                    </button>
                  )}
                </>
              )}
            />
          ) : null}

          {fase === 2 ? (
            <Evaluacion
              capsula={capsula}
              hizoReto={hizoReto}
              siguiente={siguiente}
              alAprobar={() => alAprobar(capsula.id)}
              alIrASiguiente={alAbrirCapsula}
              alVerRuta={alVerRuta}
              alRepasar={() => irAFase(0)}
            />
          ) : null}

          <p className="tv1-fuentes">
            Fuentes:{" "}
            {capsula.fuentes.map((clave, i) => {
              const fuente = fuentes[clave];
              return (
                <span key={clave}>
                  {i > 0 ? " · " : ""}
                  <a href={fuente.url} target="_blank" rel="noopener noreferrer">
                    {fuente.nombre}
                  </a>
                  {fuente.en_ingles ? " (en inglés)" : ""}
                </span>
              );
            })}
            . Cápsula de la biblioteca revisada por ConcienTIC.
          </p>
        </div>

        <aside className="tv1-lateral">
          <TarjetaGuardianes experto={capsula.experto} curioso={capsula.curioso} modo={modoVoz} />
        </aside>
      </div>
    </section>
  );
}
