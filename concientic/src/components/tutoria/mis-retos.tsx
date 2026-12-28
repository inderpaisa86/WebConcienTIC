"use client";

import { useState } from "react";
import { familias, retosPorFamilia } from "@/lib/tutoria/datos";
import { actualizarEstado } from "@/lib/tutoria/estado";
import type { FamiliaId } from "@/lib/tutoria/tipos";
import { AvatarGuardian } from "./guardianes";
import { Reto } from "./reto";
import { useTutoria } from "./use-tutoria";
import "./tutoria-app.css";

/** Marca el reto como hecho en el estado del navegador (sin duplicados). */
export function marcarRetoHecho(familia: FamiliaId, indice: number): void {
  actualizarEstado((actual) => {
    const hechos = actual.retos[familia] ?? [];
    if (hechos.includes(indice)) return actual;
    return { ...actual, retos: { ...actual.retos, [familia]: [...hechos, indice] } };
  });
}

/** Los 10 retos de la familia de oficio, con su estado, y el reto abierto con Nexo como guía. */
export function MisRetos({ familia }: { familia: FamiliaId }) {
  const { estado } = useTutoria();
  const [abierto, setAbierto] = useState<number | null>(null);

  const retos = retosPorFamilia[familia];
  const hechos = estado.retos[familia] ?? [];

  return (
    <section
      className="tv1-banda tv1-banda--suave"
      id="mis-retos"
      aria-labelledby="tv1-retos-titulo"
    >
      <div className="tv1-banda__in">
        <span className="tv1-sobretitulo">Práctica con casos reales</span>
        <h2 id="tv1-retos-titulo">Mis retos: {familias[familia]}</h2>
        <p className="tv1-lead">
          Has hecho {hechos.length} de {retos.length}. Son los procesos de tu oficio que más se
          apoyan en la IA. En cada cápsula aparece el siguiente; también puedes abrir cualquiera
          aquí.
        </p>
        <div className="tv1-caps">
          {retos.map((reto, i) => (
            <button
              key={reto.id}
              type="button"
              className={`tv1-cap ${hechos.includes(i) ? "tv1-cap--hecha" : ""} ${abierto === i ? "tv1-cap--ahora" : ""}`}
              aria-pressed={abierto === i}
              onClick={() => setAbierto(i)}
            >
              <AvatarGuardian id="nexo" tamano={36} />
              <span>
                <b>
                  {i + 1}. {reto.titulo}
                </b>
                <span className="tv1-cap__estado">
                  {hechos.includes(i) ? "Hecho" : "Por hacer"}
                </span>
              </span>
            </button>
          ))}
        </div>

        {abierto !== null ? (
          <div className="tv1-card tv1-reto-abierto">
            <Reto
              key={`${familia}-${abierto}`}
              familia={familia}
              indice={abierto}
              guardian="nexo"
              alCompletar={() => marcarRetoHecho(familia, abierto)}
              acciones={({ completo }) => (
                <>
                  <button
                    type="button"
                    className="tv1-btn tv1-btn--sec"
                    onClick={() => setAbierto(null)}
                  >
                    Cerrar
                  </button>
                  {completo && abierto < retos.length - 1 ? (
                    <button
                      type="button"
                      className="tv1-btn"
                      onClick={() => setAbierto(abierto + 1)}
                    >
                      Siguiente reto
                    </button>
                  ) : null}
                </>
              )}
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
