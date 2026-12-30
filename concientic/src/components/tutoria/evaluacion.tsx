"use client";

import { useState } from "react";
import type { Capsula } from "@/lib/tutoria/tipos";
import { Burbuja } from "./guardianes";
import "./tutoria-app.css";

const ACIERTOS_PARA_APROBAR = 2;

type Props = {
  capsula: Capsula;
  hizoReto: boolean;
  /** Título de la siguiente cápsula de la ruta, o null si no quedan. */
  siguiente: { id: string; titulo: string } | null;
  /** Con 2 o más aciertos, o al seguir de todos modos. */
  alAprobar: () => void;
  alIrASiguiente: (id: string) => void;
  alVerRuta: () => void;
  alRepasar: () => void;
};

/** Mini evaluación de 3 preguntas. Con 2 o más aciertos sigue la ruta; con menos, Emi propone repasar. */
export function Evaluacion({
  capsula,
  hizoReto,
  siguiente,
  alAprobar,
  alIrASiguiente,
  alVerRuta,
  alRepasar,
}: Props) {
  const [elegidas, setElegidas] = useState<Array<number | undefined>>([]);
  const [comprobada, setComprobada] = useState(false);

  const completa = capsula.evaluacion.every((_, i) => elegidas[i] !== undefined);
  const aciertos = capsula.evaluacion.filter((p, i) => elegidas[i] === p.correcta).length;
  const aprobo = aciertos >= ACIERTOS_PARA_APROBAR;

  const comprobar = () => {
    setComprobada(true);
    if (aprobo) alAprobar();
  };

  const elegir = (pregunta: number, opcion: number) =>
    setElegidas((actuales) => {
      const copia = [...actuales];
      copia[pregunta] = opcion;
      return copia;
    });

  return (
    <div className="tv1-evaluacion">
      {capsula.evaluacion.map((p, i) => {
        const elegida = elegidas[i];
        return (
          <fieldset key={p.pregunta} className="tv1-pregunta" aria-live="polite">
            <legend>
              {i + 1}. {p.pregunta}
            </legend>
            {p.opciones.map((opcion, j) => {
              const marca = !comprobada
                ? ""
                : j === p.correcta
                  ? "tv1-opcion--ok"
                  : elegida === j
                    ? "tv1-opcion--mal"
                    : "";
              return (
                <label key={opcion} className={`tv1-opcion ${marca}`}>
                  <input
                    type="radio"
                    name={`eval-${capsula.id}-${i}`}
                    checked={elegida === j}
                    disabled={comprobada}
                    onChange={() => elegir(i, j)}
                  />
                  {opcion}
                </label>
              );
            })}
            {comprobada ? (
              <p className="tv1-explicacion">
                {elegida === p.correcta ? "Correcto. " : "La respuesta es la marcada en verde. "}
                {p.explicacion}
              </p>
            ) : null}
          </fieldset>
        );
      })}

      {!comprobada ? (
        <div className="tv1-acciones tv1-acciones--barra">
          <button type="button" className="tv1-btn" disabled={!completa} onClick={comprobar}>
            Comprobar respuestas
          </button>
        </div>
      ) : aprobo ? (
        <>
          <Burbuja id={capsula.experto}>
            Acertaste {aciertos} de 3.{" "}
            {hizoReto
              ? "Y hiciste el reto: eso es lo que más cuenta."
              : "Cuando puedas, haz el reto: es la parte que más se aprende."}{" "}
            {siguiente
              ? `Tu siguiente cápsula es «${siguiente.titulo}».`
              : "Terminaste las cápsulas de tu ruta."}
          </Burbuja>
          <div className="tv1-acciones tv1-acciones--barra">
            {siguiente ? (
              <button
                type="button"
                className="tv1-btn"
                onClick={() => alIrASiguiente(siguiente.id)}
              >
                Seguir con la siguiente
              </button>
            ) : null}
            <button type="button" className="tv1-btn tv1-btn--sec" onClick={alVerRuta}>
              Ver mi ruta
            </button>
          </div>
        </>
      ) : (
        <>
          <Burbuja id="emi">
            Acertaste {aciertos} de 3. Está bien: equivocarse aquí es parte de aprender. Te propongo
            repasar el video antes de seguir.
          </Burbuja>
          <div className="tv1-acciones tv1-acciones--barra">
            <button type="button" className="tv1-btn" onClick={alRepasar}>
              Repasar el video
            </button>
            <button
              type="button"
              className="tv1-btn tv1-btn--sec"
              onClick={() => {
                alAprobar();
                if (siguiente) alIrASiguiente(siguiente.id);
                else alVerRuta();
              }}
            >
              Seguir de todos modos
            </button>
          </div>
        </>
      )}
    </div>
  );
}
