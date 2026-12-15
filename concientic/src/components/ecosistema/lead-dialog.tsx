"use client";

import { useId, useRef } from "react";

const SELECTOR_PRIMER_CAMPO =
  'input:not([type="hidden"]):not([tabindex="-1"]), select, textarea, button:not(.eco-dialog__close)';

type LeadDialogProps = {
  /** Texto del botón que abre el diálogo. */
  etiqueta: React.ReactNode;
  titulo: string;
  /** Línea corta sobre el título (p. ej. "Plan Profesional"). */
  eyebrow?: string;
  descripcion?: React.ReactNode;
  /** Clases del botón disparador (p. ej. "eco-btn eco-btn--grad"). */
  botonClassName?: string;
  /** Formulario (LeadFormSiginex o LeadFormPreview). */
  children: React.ReactNode;
};

/**
 * Diálogo modal nativo (<dialog> + showModal). Lleva el foco al primer campo al abrir,
 * lo devuelve al botón de origen al cerrar y se cierra con Esc, con × o con clic en el fondo.
 */
export function LeadDialog({
  etiqueta,
  titulo,
  eyebrow,
  descripcion,
  botonClassName = "eco-btn eco-btn--grad",
  children,
}: LeadDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const botonRef = useRef<HTMLButtonElement>(null);
  const tituloId = useId();

  const abrir = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    dialog.querySelector<HTMLElement>(SELECTOR_PRIMER_CAMPO)?.focus();
  };

  const cerrar = () => dialogRef.current?.close();

  const alHacerClicEnDialogo = (evento: React.MouseEvent<HTMLDialogElement>) => {
    // El contenido ocupa todo el <dialog>; un clic directo sobre él solo ocurre en el fondo.
    if (evento.target === evento.currentTarget) cerrar();
  };

  return (
    <>
      <button ref={botonRef} type="button" className={botonClassName} onClick={abrir}>
        <span>{etiqueta}</span>
      </button>
      <dialog
        ref={dialogRef}
        className="eco eco-dialog"
        aria-labelledby={tituloId}
        onClick={alHacerClicEnDialogo}
        onClose={() => botonRef.current?.focus()}
      >
        <div className="eco-dialog__body">
          <button type="button" className="eco-dialog__close" aria-label="Cerrar" onClick={cerrar}>
            ×
          </button>
          {eyebrow ? <p className="eco-dialog__eyebrow">{eyebrow}</p> : null}
          <h3 id={tituloId}>{titulo}</h3>
          {descripcion ? <p className="eco-dialog__desc">{descripcion}</p> : null}
          {children}
        </div>
      </dialog>
    </>
  );
}
