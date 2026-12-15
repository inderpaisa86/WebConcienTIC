"use client";

import Link from "next/link";
import { useState } from "react";
import { GuardianAvatar } from "@/components/ecosistema/guardian-avatar";
import { bibliotecaAbierta, dqPrueba } from "@/content/dqnexus";
import { dimensiones, escala } from "@/content/dqnexus-prueba";

/* Geometría del radar (viewBox y medidas de la referencia v14). */
const VIEWBOX = "-45 0 390 285";
const CX = 150;
const CY = 140;
const RADIO = 105;
const SEPARACION_ETIQUETA = 22;
const ANILLOS = [0.25, 0.5, 0.75, 1] as const;
const MINIMO_VISIBLE = 0.03;
const MAX_ESCALA = escala.length - 1;
const PUNTOS_POR_NIVEL = 100 / MAX_ESCALA;
const TOTAL = dimensiones.length;

const punto = (indice: number, radio: number) => {
  const angulo = -Math.PI / 2 + (indice * 2 * Math.PI) / TOTAL;
  return [CX + radio * Math.cos(angulo), CY + radio * Math.sin(angulo)] as const;
};
const poligono = (radios: readonly number[]) =>
  radios.map((radio, indice) => punto(indice, radio).join(",")).join(" ");

type Respuestas = readonly (number | null)[];

function describirRadar(respuestas: Respuestas) {
  const valores = dimensiones
    .map((dimension, indice) => {
      const valor = respuestas[indice];
      return `${dimension.d} ${valor === null ? "sin responder" : `${valor} de ${MAX_ESCALA}`}`;
    })
    .join(", ");
  return `${dqPrueba.radarLabel}: ${valores}.`;
}

function Radar({ respuestas }: { respuestas: Respuestas }) {
  const proporciones = respuestas.map((valor) => (valor === null ? 0 : valor / MAX_ESCALA));
  return (
    <svg viewBox={VIEWBOX} role="img" aria-label={describirRadar(respuestas)}>
      {ANILLOS.map((factor) => (
        <polygon
          key={factor}
          points={poligono(dimensiones.map(() => RADIO * factor))}
          fill="none"
          stroke="rgba(255,255,255,.14)"
        />
      ))}
      {dimensiones.map((dimension, indice) => {
        const [x, y] = punto(indice, RADIO);
        const [lx, ly] = punto(indice, RADIO + SEPARACION_ETIQUETA);
        return (
          <g key={dimension.k}>
            <line x1={CX} y1={CY} x2={x} y2={y} stroke="rgba(255,255,255,.1)" />
            <text
              x={lx}
              y={ly}
              fill={dimension.c}
              fontSize="10.5"
              fontWeight="700"
              textAnchor="middle"
              dominantBaseline="middle"
            >
              {dimension.d}
            </text>
          </g>
        );
      })}
      <polygon
        points={poligono(proporciones.map((p) => RADIO * Math.max(p, MINIMO_VISIBLE)))}
        fill="rgba(108,99,255,.35)"
        stroke="#8E88FF"
        strokeWidth="2"
      />
      {proporciones.map((p, indice) => {
        if (respuestas[indice] === null) return null;
        const [x, y] = punto(indice, RADIO * Math.max(p, MINIMO_VISIBLE));
        return <circle key={indice} cx={x} cy={y} r="5" fill={dimensiones[indice].c} />;
      })}
    </svg>
  );
}

function calcularResultado(respuestas: Respuestas) {
  const respondidas = respuestas.filter((valor) => valor !== null).length;
  if (respondidas < TOTAL) return { completo: false as const, respondidas };
  const puntajes = respuestas.map((valor) => (valor ?? 0) * PUNTOS_POR_NIVEL);
  const indice = Math.round(puntajes.reduce((a, b) => a + b, 0) / TOTAL);
  const fase = dqPrueba.fases.find((f) => indice <= f.hasta) ?? dqPrueba.fases[0];
  const masBaja = dimensiones[puntajes.indexOf(Math.min(...puntajes))];
  const bloqueos = puntajes.filter((p) => p < dqPrueba.umbralBloqueo).length;
  return { completo: true as const, indice, fase, masBaja, bloqueos };
}

/**
 * Prueba rápida de DQNexus: 7 frases con escala 0-4, radar SVG en vivo, índice (0-100),
 * fase y Guardián de la dimensión más baja. No guarda ni envía nada: sin fetch ni almacenamiento.
 */
export function PruebaRapidaDQ() {
  const [respuestas, setRespuestas] = useState<Respuestas>(() => dimensiones.map(() => null));
  const resultado = calcularResultado(respuestas);

  const responder = (pregunta: number, valor: number) =>
    setRespuestas((previas) => previas.map((v, i) => (i === pregunta ? valor : v)));

  const faltan = resultado.completo ? 0 : TOTAL - resultado.respondidas;
  let mensaje: string = dqPrueba.mensajeInicial;
  if (resultado.completo) {
    const { bloqueos } = resultado;
    mensaje =
      resultado.fase.texto +
      (bloqueos
        ? ` Tienes ${bloqueos} dimensión${bloqueos > 1 ? "es" : ""} en alerta de bloqueo.`
        : "");
  } else if (resultado.respondidas > 0) {
    mensaje = `Te faltan ${faltan} frase${faltan === 1 ? "" : "s"}.`;
  }

  return (
    <div className="prueba">
      <div className="prueba__qs">
        {dimensiones.map((dimension, pregunta) => (
          <div
            className="prueba__q"
            key={dimension.k}
            style={{ "--g": dimension.c } as React.CSSProperties}
          >
            <div className="prueba__qt">
              <GuardianAvatar slug={dimension.k} alt="" sizes="38px" />
              <p>{dimension.q}</p>
            </div>
            <div className="prueba__scale" role="group" aria-label={dimension.q}>
              {escala.map((texto, valor) => (
                <button
                  key={texto}
                  type="button"
                  aria-pressed={respuestas[pregunta] === valor}
                  onClick={() => responder(pregunta, valor)}
                >
                  <b>{valor}</b>
                  <br />
                  {texto}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <aside className="prueba__panel">
        <h3>{dqPrueba.panelTitulo}</h3>
        <Radar respuestas={respuestas} />
        <div aria-live="polite">
          <div className="prueba__out">
            <strong>
              {resultado.completo
                ? resultado.indice
                : resultado.respondidas
                  ? `${resultado.respondidas}/${TOTAL}`
                  : "–"}
            </strong>
            <span
              style={
                resultado.completo
                  ? ({ "--pc": resultado.fase.color } as React.CSSProperties)
                  : undefined
              }
              data-completo={resultado.completo}
            >
              {resultado.completo ? `Fase: ${resultado.fase.nombre}` : dqPrueba.sinFase}
            </span>
          </div>
          <p>{mensaje}</p>
          {resultado.completo ? (
            <div
              className="prueba__next"
              style={{ "--nc": resultado.masBaja.c } as React.CSSProperties}
            >
              <GuardianAvatar slug={resultado.masBaja.k} alt="" sizes="48px" />
              <p>
                <b>Empieza por {resultado.masBaja.d.toLowerCase()}.</b> {resultado.masBaja.n} te
                acompaña en tu primer reto.{" "}
                <Link href={bibliotecaAbierta} style={{ color: resultado.masBaja.c }}>
                  {dqPrueba.enlaceRecursos}
                </Link>
              </p>
            </div>
          ) : null}
        </div>
        <p className="prueba__disc">{dqPrueba.aviso}</p>
      </aside>
    </div>
  );
}
