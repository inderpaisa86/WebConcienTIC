"use client";

import type { CSSProperties } from "react";
import { capsulaPorId, ejes, familias, guardianes } from "@/lib/tutoria/datos";
import {
  fechaCierre,
  formatearFecha,
  planPorSemanas,
  rangoSemana,
  siguienteCapsula,
} from "@/lib/tutoria/ruta";
import type { EjeId, FamiliaId, Ruta } from "@/lib/tutoria/tipos";
import { AvatarGuardian } from "./guardianes";
import "./tutoria-app.css";

type Props = {
  ruta: Ruta;
  familia: FamiliaId;
  objetivo: EjeId;
  hechas: readonly string[];
  hoy: Date | null;
  alAbrir: (idCapsula: string) => void;
};

type EstadoCapsula = { clase: string; texto: string };

function estadoDe(
  id: string,
  opcional: boolean,
  hechas: readonly string[],
  siguiente: string | null,
): EstadoCapsula {
  if (hechas.includes(id)) return { clase: "tv1-cap--hecha", texto: "Hecha" };
  if (opcional) return { clase: "tv1-cap--opcional", texto: "Ya lo sabes · opcional" };
  if (siguiente === id) return { clase: "tv1-cap--ahora", texto: "Sigue esta" };
  return { clase: "", texto: "Lista" };
}

/** Plan por semanas y cápsulas por eje con su estado: Sigue esta, Lista, Hecha u Opcional. */
export function RutaPlan({ ruta, familia, objetivo, hechas, hoy, alAbrir }: Props) {
  const siguiente = siguienteCapsula(ruta, hechas);
  const semanas = planPorSemanas(ruta);
  const ejesEnRuta = [...new Set(ruta.items.map((i) => i.eje))];
  const ritmo = ruta.porSemana === 1 ? "una cápsula" : `${ruta.porSemana} cápsulas`;

  return (
    <section className="tv1-banda" id="ruta" aria-labelledby="tv1-ruta-titulo">
      <div className="tv1-banda__in">
        <span className="tv1-sobretitulo">Tu ruta</span>
        <h2 id="tv1-ruta-titulo">Tu ruta: {familias[familia]}</h2>
        <p className="tv1-lead">
          Empieza por «{ejes[objetivo].n}». Cada cápsula dura máximo 10 minutos; tu ritmo es de{" "}
          {ritmo} por semana
          {hoy ? ` y terminas hacia el ${formatearFecha(fechaCierre(hoy, ruta.semanas))}` : ""}.
        </p>

        <h3 className="tv1-subtitulo">Tu plan por semanas</h3>
        <div className="tv1-semanas">
          {semanas.map((items, indice) => (
            <div key={items[0]?.id ?? indice} className="tv1-semana">
              <b>Semana {indice + 1}</b>
              {hoy ? <small>{rangoSemana(hoy, indice)}</small> : null}
              <ul>
                {items.map((item) => (
                  <li key={item.id} className={hechas.includes(item.id) ? "tv1-hecha" : ""}>
                    {capsulaPorId(item.id)?.titulo}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h3 className="tv1-subtitulo">Todas tus cápsulas por eje</h3>
        {ejesEnRuta.map((eje) => (
          <div key={eje} className="tv1-eje">
            <h4
              className="tv1-eje__titulo"
              style={{ "--gc": guardianes[ejes[eje].gu].color } as CSSProperties}
            >
              <i aria-hidden="true" />
              {ejes[eje].n}
            </h4>
            <div className="tv1-caps">
              {ruta.items
                .filter((item) => item.eje === eje)
                .map((item) => {
                  const capsula = capsulaPorId(item.id);
                  if (!capsula) return null;
                  const estado = estadoDe(item.id, item.opcional, hechas, siguiente);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`tv1-cap ${estado.clase}`}
                      onClick={() => alAbrir(item.id)}
                    >
                      <AvatarGuardian id={capsula.experto} tamano={40} />
                      <span>
                        <b>{capsula.titulo}</b>
                        <small>
                          {capsula.minutos} min · {guardianes[capsula.experto].nombre} y{" "}
                          {guardianes[capsula.curioso].nombre}
                        </small>
                        <span className="tv1-cap__estado">{estado.texto}</span>
                      </span>
                    </button>
                  );
                })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
