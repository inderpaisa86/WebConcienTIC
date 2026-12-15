"use client";

import { useEffect, useId, useRef } from "react";
import { GuardianAvatar } from "@/components/ecosistema/guardian-avatar";
import { TextoConEnfasis } from "@/components/ecosistema/texto-enfasis";
import { normas, tiposNorma } from "@/content/normas";
import { sxNormas } from "@/content/siginex";

type NormaDialogProps = {
  abierto: boolean;
  /** Posición en sxNormas.orden de la norma que se muestra. */
  indice: number;
  /** Avanza (+1) o retrocede (-1) de forma circular. */
  onNavegar: (paso: 1 | -1) => void;
  /** Se llama cuando el <dialog> se cierra (Esc, ×, fondo). */
  onCerrar: () => void;
};

/**
 * Ficha de una norma en un <dialog> nativo modal. Al abrir lleva el foco al botón ×;
 * Esc, × y clic en el fondo cierran; ← / → y los botones Anterior/Siguiente navegan.
 */
export function NormaDialog({ abierto, indice, onNavegar, onCerrar }: NormaDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cerrarRef = useRef<HTMLButtonElement>(null);
  const tituloId = useId();
  const { ficha } = sxNormas;

  // Sincroniza el estado de React con el <dialog> del DOM (no hay setState aquí).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (abierto && !dialog.open) {
      dialog.showModal();
      cerrarRef.current?.focus();
    } else if (!abierto && dialog.open) {
      dialog.close();
    }
  }, [abierto]);

  const cerrar = () => dialogRef.current?.close();

  const alHacerClic = (evento: React.MouseEvent<HTMLDialogElement>) => {
    // El contenido ocupa todo el <dialog>; un clic directo sobre él solo ocurre en el fondo.
    if (evento.target === evento.currentTarget) cerrar();
  };

  const alPresionarTecla = (evento: React.KeyboardEvent<HTMLDialogElement>) => {
    if (evento.key === "ArrowRight") {
      evento.preventDefault();
      onNavegar(1);
    } else if (evento.key === "ArrowLeft") {
      evento.preventDefault();
      onNavegar(-1);
    }
  };

  const norma = normas[sxNormas.orden[indice].clave];
  const tipo = tiposNorma[norma.t];

  return (
    <dialog
      ref={dialogRef}
      className="eco sx-norma"
      aria-labelledby={tituloId}
      style={{ "--c": tipo.c, "--c2": tipo.c2 } as React.CSSProperties}
      onClick={alHacerClic}
      onKeyDown={alPresionarTecla}
      onClose={onCerrar}
    >
      <div className="sx-norma__head">
        <small>{tipo.l}</small>
        <h3 id={tituloId}>{norma.n}</h3>
        <p>{norma.f}</p>
        <button
          ref={cerrarRef}
          type="button"
          className="sx-norma__close"
          aria-label={ficha.cerrar}
          onClick={cerrar}
        >
          ×
        </button>
      </div>
      <div className="sx-norma__body">
        <ul className="sx-norma__chips">
          {norma.chips.map((chip) => (
            <li key={chip}>{chip}</li>
          ))}
        </ul>
        <div className="sx-norma__sec">
          <h4>{ficha.que}</h4>
          <p>{norma.what}</p>
        </div>
        <div className="sx-norma__sec">
          <h4>{ficha.quien}</h4>
          <p>{norma.who}</p>
        </div>
        <div className="sx-norma__grid">
          <div>
            <h4>{ficha.aporta}</h4>
            <p>{norma.gain}</p>
          </div>
          <div className="sx-norma__riesgo">
            <h4>{ficha.riesgo}</h4>
            <p>{norma.risk}</p>
          </div>
        </div>
        <div className="sx-norma__sx">
          <GuardianAvatar slug={norma.g} alt="" sizes="46px" />
          <p>
            {ficha.mide}
            <TextoConEnfasis texto={norma.sx} />
          </p>
        </div>
        <p className="sx-norma__aviso">{ficha.aviso}</p>
      </div>
      <div className="sx-norma__nav">
        <button type="button" onClick={() => onNavegar(-1)}>
          {ficha.anterior}
        </button>
        <button type="button" onClick={() => onNavegar(1)}>
          {ficha.siguiente}
        </button>
      </div>
    </dialog>
  );
}
