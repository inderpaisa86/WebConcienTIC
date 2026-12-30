"use client";

import Link from "next/link";
import { useState } from "react";
import { capsulas, diagnostico, esFamilia } from "@/lib/tutoria/datos";
import { ESTADO_INICIAL, actualizarEstado } from "@/lib/tutoria/estado";
import { fechaCierre, formatearFecha, rutaDesdeRespuestas } from "@/lib/tutoria/ruta";
import type { RespuestasDiagnostico } from "@/lib/tutoria/tipos";
import { Burbuja } from "./guardianes";
import { useHoy, useTutoria } from "./use-tutoria";
import "./tutoria-app.css";

const TOTAL_PREGUNTAS = diagnostico.length;
const SALUDO = "Hola, soy Byte, una IA de ConcienTIC. Con cuatro respuestas armo tu ruta. ";

type Props = {
  /** Enlace para empezar la ruta (en la landing). En la app de la ruta se omite. */
  enlaceRuta?: string;
  /** Se ejecuta al pulsar «Empezar mi primera cápsula» (en la app de la ruta). */
  alEmpezar?: () => void;
};

function respuestasCompletas(diag: Array<string | null>): RespuestasDiagnostico | null {
  const [familia, nivel, objetivo, ritmo] = diag;
  if (!esFamilia(familia)) return null;
  if (nivel !== "0" && nivel !== "1" && nivel !== "2") return null;
  if (objetivo !== "E" && objetivo !== "I" && objetivo !== "H") return null;
  if (ritmo !== "1" && ritmo !== "3" && ritmo !== "6") return null;
  return [familia, nivel, objetivo, ritmo];
}

/** Diagnóstico de 4 preguntas, una a la vez. Guarda solo en el navegador y no pide datos personales. */
export function Diagnostico({ enlaceRuta, alEmpezar }: Props) {
  const { estado } = useTutoria();
  const hoy = useHoy();
  const [pasoManual, setPasoManual] = useState<number | null>(null);

  const completas = respuestasCompletas(estado.diag);
  const primeraSinResponder = estado.diag.findIndex((r) => r === null);
  const paso = pasoManual ?? (primeraSinResponder === -1 ? null : primeraSinResponder);

  const responder = (indice: number, valor: string) => {
    actualizarEstado((actual) => {
      const diag = [...actual.diag];
      diag[indice] = valor;
      return { ...actual, diag };
    });
    const siguiente = indice + 1;
    setPasoManual(siguiente < TOTAL_PREGUNTAS ? siguiente : null);
  };

  const reiniciar = () => {
    actualizarEstado((actual) => ({ ...actual, diag: ESTADO_INICIAL.diag }));
    setPasoManual(0);
  };

  if (paso !== null || !completas) {
    const indice = paso ?? 0;
    const { pregunta, opciones } = diagnostico[indice];
    return (
      <section className="tv1-card tv1-diag" aria-label="Diagnóstico">
        <div className="tv1-card__enc">
          <b>Arma tu ruta</b>
          <span className="tv1-etiqueta">4 preguntas · 1 minuto</span>
        </div>
        <div
          className="tv1-barra"
          role="progressbar"
          aria-label="Avance del diagnóstico"
          aria-valuemin={0}
          aria-valuemax={TOTAL_PREGUNTAS}
          aria-valuenow={indice}
        >
          <i style={{ width: `${(indice / TOTAL_PREGUNTAS) * 100}%` }} />
        </div>
        <p className="tv1-pregunta-n">
          Pregunta {indice + 1} de {TOTAL_PREGUNTAS}
        </p>
        <Burbuja id="byte">{indice === 0 ? `${SALUDO}${pregunta}` : pregunta}</Burbuja>
        <div className="tv1-opciones" role="group" aria-label={pregunta}>
          {opciones.map((opcion) => (
            <button
              key={opcion.valor}
              type="button"
              aria-pressed={estado.diag[indice] === opcion.valor}
              onClick={() => responder(indice, opcion.valor)}
            >
              {opcion.texto}
            </button>
          ))}
        </div>
        <div className="tv1-acciones">
          {indice > 0 ? (
            <button
              type="button"
              className="tv1-btn tv1-btn--sec"
              onClick={() => setPasoManual(indice - 1)}
            >
              Volver
            </button>
          ) : null}
        </div>
        <p className="tv1-chico">No te pedimos nombre ni datos personales.</p>
      </section>
    );
  }

  const ruta = rutaDesdeRespuestas(capsulas, completas);
  const nivelAlto = completas[1] === "2";
  const ritmo = completas[3] === "1" ? "una" : completas[3];

  return (
    <section className="tv1-card tv1-diag" aria-label="Diagnóstico">
      <div className="tv1-barra" aria-hidden="true">
        <i style={{ width: "100%" }} />
      </div>
      {enlaceRuta ? (
        <Burbuja id="byte">
          Listo. Armé una ruta de <b>{ruta.total} cápsulas</b> para ti
          {nivelAlto ? " (salté lo que ya sabes; puedes verlo si quieres)" : ""}. Cada cápsula dura
          máximo 10 minutos. Con {ritmo} por semana, terminas en{" "}
          <b>
            {ruta.semanas} semana{ruta.semanas > 1 ? "s" : ""}
          </b>
          {hoy ? (
            <>
              , hacia el <b>{formatearFecha(fechaCierre(hoy, ruta.semanas))}</b>
            </>
          ) : null}
          .
        </Burbuja>
      ) : null}
      <div className="tv1-acciones">
        {enlaceRuta ? (
          <Link className="tv1-btn" href={enlaceRuta}>
            Empezar mi ruta
          </Link>
        ) : (
          <button type="button" className="tv1-btn" onClick={alEmpezar}>
            Empezar mi primera cápsula
          </button>
        )}
        <button type="button" className="tv1-btn tv1-btn--sec" onClick={reiniciar}>
          Cambiar respuestas
        </button>
      </div>
    </section>
  );
}
