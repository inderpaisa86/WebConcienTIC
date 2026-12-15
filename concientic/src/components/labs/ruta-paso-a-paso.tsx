"use client";

import { useId, useState } from "react";
import { GuardianAvatar } from "@/components/ecosistema/guardian-avatar";
import { ecRuta } from "@/content/emprendimiento-creativo";

type IdFase = (typeof ecRuta.fases)[number]["id"];
type Filtro = "all" | IdFase;

const FILTROS: readonly { id: Filtro; label: string; color?: string }[] = [
  { id: "all", label: ecRuta.filtroTodo },
  ...ecRuta.fases.map((fase) => ({ id: fase.id, label: fase.filtro, color: fase.color })),
];

const estiloColor = (color?: string) =>
  color ? ({ "--c": color } as React.CSSProperties) : undefined;

/**
 * Ruta de 10 pasos de Emprendimiento creativo: filtros por fase (aria-pressed) y pasos
 * desplegables (aria-expanded). Todo el texto, incluido el detalle, viene en el HTML del
 * servidor; el detalle cerrado solo lleva el atributo `hidden`.
 */
export function RutaPasoAPaso() {
  const id = useId();
  const [filtro, setFiltro] = useState<Filtro>("all");
  const [abiertos, setAbiertos] = useState<ReadonlySet<string>>(() => new Set());

  const alternar = (numero: string) =>
    setAbiertos((previos) => {
      const siguientes = new Set(previos);
      if (siguientes.has(numero)) siguientes.delete(numero);
      else siguientes.add(numero);
      return siguientes;
    });

  return (
    <>
      <div className="ruta-tabs" role="group" aria-label={ecRuta.filtrosLabel}>
        {FILTROS.map((opcion) => (
          <button
            key={opcion.id}
            type="button"
            aria-pressed={filtro === opcion.id}
            style={estiloColor(opcion.color)}
            onClick={() => setFiltro(opcion.id)}
          >
            {opcion.label}
          </button>
        ))}
      </div>

      {ecRuta.fases.map((fase) => (
        <div
          key={fase.id}
          className="ruta-fase"
          hidden={filtro !== "all" && filtro !== fase.id}
          style={estiloColor(fase.color)}
        >
          <div className="ruta-fase__head">
            <span>{fase.etiqueta}</span>
            <p>{fase.texto}</p>
            <GuardianAvatar slug={fase.guardian} alt="" sizes="64px" />
          </div>
          <ul className="ruta-pasos">
            {fase.pasos.map((paso) => {
              const abierto = abiertos.has(paso.n);
              const detalleId = `${id}-paso-${paso.n}`;
              return (
                <li key={paso.n} className="ruta-paso" data-abierto={abierto}>
                  <div className="ruta-paso__n">{paso.n}</div>
                  <h3>{paso.titulo}</h3>
                  <p className="ruta-paso__meta">
                    <b>Meta:</b> {paso.meta}
                  </p>
                  <div id={detalleId} className="ruta-paso__more" hidden={!abierto}>
                    <p>
                      <b>Tú:</b> {paso.tu}
                    </p>
                    <p>
                      <b>El sistema:</b> {paso.sistema}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="ruta-paso__tog"
                    aria-expanded={abierto}
                    aria-controls={detalleId}
                    onClick={() => alternar(paso.n)}
                  >
                    {abierto ? ecRuta.ocultarDetalle : ecRuta.verDetalle}
                    <span className="sr-only">
                      {" "}
                      · {paso.n} {paso.titulo}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </>
  );
}
