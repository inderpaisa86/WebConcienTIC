"use client";

import { useRef, useState } from "react";
import { NormaDialog } from "@/components/labs/siginex/norma-dialog";
import { normas, tiposNorma } from "@/content/normas";
import { sxNormas } from "@/content/siginex";

const TOTAL = sxNormas.orden.length;

const colorTipo = (color: string) => ({ "--c": color }) as React.CSSProperties;

/** Leyenda de tipos + 12 botones de norma; cada uno abre su ficha en NormaDialog. */
export function NormasGrid() {
  const [indice, setIndice] = useState(0);
  const [abierto, setAbierto] = useState(false);
  const origenRef = useRef<HTMLButtonElement | null>(null);

  const abrir = (posicion: number, boton: HTMLButtonElement) => {
    origenRef.current = boton;
    setIndice(posicion);
    setAbierto(true);
  };

  const navegar = (paso: 1 | -1) => setIndice((actual) => (actual + paso + TOTAL) % TOTAL);

  const alCerrar = () => {
    setAbierto(false);
    origenRef.current?.focus();
  };

  return (
    <>
      <ul className="sx-legend">
        {sxNormas.leyenda.map((item) => (
          <li key={item.tipo} style={colorTipo(tiposNorma[item.tipo].c)}>
            {item.label}
          </li>
        ))}
      </ul>
      <ul className="sx-stds">
        {sxNormas.orden.map((item, posicion) => (
          <li key={item.clave}>
            <button
              type="button"
              aria-haspopup="dialog"
              style={colorTipo(tiposNorma[normas[item.clave].t].c)}
              onClick={(evento) => abrir(posicion, evento.currentTarget)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
      <NormaDialog abierto={abierto} indice={indice} onNavegar={navegar} onCerrar={alCerrar} />
    </>
  );
}
