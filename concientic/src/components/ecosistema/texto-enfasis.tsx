import { Fragment } from "react";

const PATRON_ENFASIS = /<b>(.*?)<\/b>/g;

type TextoConEnfasisProps = {
  /** Cadena que puede contener fragmentos `<b>…</b>`; el resto se trata como texto plano. */
  texto: string;
};

/**
 * Convierte los fragmentos `<b>…</b>` de una cadena de contenido en nodos `<b>` de React.
 * No interpreta ningún otro HTML: todo lo demás se escapa como texto.
 */
export function TextoConEnfasis({ texto }: TextoConEnfasisProps) {
  // Con un grupo de captura, split alterna texto plano (pares) y énfasis (impares).
  const partes = texto.split(PATRON_ENFASIS);
  return (
    <>
      {partes.map((parte, indice) =>
        indice % 2 === 1 ? <b key={indice}>{parte}</b> : <Fragment key={indice}>{parte}</Fragment>,
      )}
    </>
  );
}
