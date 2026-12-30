"use client";

import { useState } from "react";
import { familias, pasosReto, preguntasDecision, retosPorFamilia } from "@/lib/tutoria/datos";
import { ordenOpciones } from "@/lib/tutoria/ruta";
import type { FamiliaId, GuardianId } from "@/lib/tutoria/tipos";
import { Burbuja } from "./guardianes";
import "./tutoria-app.css";

const TOTAL_DECISIONES = 3;

type Props = {
  familia: FamiliaId;
  /** Posición del reto (0 a 9) dentro de la familia. */
  indice: number;
  guardian: GuardianId;
  /** Se llama una sola vez, al responder la tercera decisión. */
  alCompletar: (aciertos: number) => void;
  /** Botones de la parte inferior (volver, saltar, siguiente reto...). */
  acciones?: (estado: { completo: boolean }) => React.ReactNode;
};

/**
 * Reto práctico guiado: 3 decisiones una a la vez (pídelo bien, cuida los datos, compruébalo).
 * La opción correcta es la 0 en el contenido; aquí se muestra en un orden fijo por reto.
 * Usar con `key` distinto por reto para reiniciar el progreso.
 */
export function Reto({ familia, indice, guardian, alCompletar, acciones }: Props) {
  const reto = retosPorFamilia[familia][indice];
  const [decisionActual, setDecisionActual] = useState(0);
  const [elegidas, setElegidas] = useState<number[]>([]);

  const completo = elegidas.length === TOTAL_DECISIONES;
  const aciertos = elegidas.filter((opcion) => opcion === 0).length;
  const respondida = elegidas.length > decisionActual;

  const elegir = (decision: number, opcion: number) => {
    if (decision < elegidas.length) return;
    const siguientes = [...elegidas, opcion];
    setElegidas(siguientes);
    if (siguientes.length === TOTAL_DECISIONES) {
      alCompletar(siguientes.filter((o) => o === 0).length);
    }
  };

  return (
    <div className="tv1-reto">
      <p className="tv1-chico">
        Reto {indice + 1} de {retosPorFamilia[familia].length} · {familias[familia]}
      </p>
      <h3 className="tv1-reto__titulo">{reto.titulo}</h3>
      <Burbuja id={guardian}>
        <b>La situación:</b> {reto.situacion} Elige cómo lo harías.
      </Burbuja>
      <ol className="tv1-pasos" aria-label="Decisiones del reto">
        {pasosReto.map((paso, i) => (
          <li
            key={paso}
            aria-current={i === decisionActual ? "step" : undefined}
            className={
              i < elegidas.length
                ? "tv1-paso--hecho"
                : i === decisionActual
                  ? "tv1-paso--ahora"
                  : ""
            }
          >
            {i + 1}. {paso}
          </li>
        ))}
      </ol>

      {reto.decisiones.slice(0, decisionActual + 1).map((decision, i) => {
        const elegida = elegidas[i];
        const orden = ordenOpciones(familia, indice, i);
        return (
          <fieldset key={decision.pregunta} className="tv1-pregunta" aria-live="polite">
            <legend>{preguntasDecision[i] ?? decision.pregunta}</legend>
            {orden.map((opcion) => {
              const marca =
                elegida === undefined
                  ? ""
                  : opcion === 0
                    ? "tv1-opcion--ok"
                    : elegida === opcion
                      ? "tv1-opcion--mal"
                      : "";
              return (
                <label key={opcion} className={`tv1-opcion ${marca}`}>
                  <input
                    type="radio"
                    name={`reto-${familia}-${indice}-${i}`}
                    checked={elegida === opcion}
                    disabled={elegida !== undefined}
                    onChange={() => elegir(i, opcion)}
                  />
                  {decision.opciones[opcion]}
                </label>
              );
            })}
            {elegida !== undefined ? (
              <Burbuja id={guardian}>
                <b>
                  {elegida === 0 ? "¡Así es!" : "No es la mejor opción. La correcta está en verde."}
                </b>{" "}
                {decision.explicacion}
              </Burbuja>
            ) : null}
          </fieldset>
        );
      })}

      {completo ? (
        <div className="tv1-resumen" role="status">
          <b>Acertaste {aciertos} de 3.</b>{" "}
          {aciertos === 3
            ? "Ya sabes cómo hacerlo: pruébalo esta semana con un caso real."
            : "Repasa las explicaciones y, cuando lo hagas con un caso real, sigue estos tres pasos."}
        </div>
      ) : null}

      <div className="tv1-acciones tv1-acciones--barra">
        {respondida && !completo ? (
          <button type="button" className="tv1-btn" onClick={() => setDecisionActual((d) => d + 1)}>
            Siguiente decisión
          </button>
        ) : null}
        {acciones?.({ completo })}
      </div>
    </div>
  );
}
