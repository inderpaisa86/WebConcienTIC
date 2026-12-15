"use client";

import { useRef, useState } from "react";

/**
 * Estado y teclado de un tablist WAI-ARIA con activación automática: tabIndex roving,
 * flechas ←/→ (cíclicas), Home y End. Lo comparten programas, eras y roles.
 */
export function useTablist(total: number, inicial = 0) {
  const [activo, setActivo] = useState(inicial);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const irA = (indice: number) => {
    const destino = (indice + total) % total;
    setActivo(destino);
    tabs.current[destino]?.focus();
  };

  const alTeclear = (evento: React.KeyboardEvent<HTMLButtonElement>, indice: number) => {
    const destinos: Record<string, number> = {
      ArrowRight: indice + 1,
      ArrowLeft: indice - 1,
      Home: 0,
      End: total - 1,
    };
    const destino = destinos[evento.key];
    if (destino === undefined) return;
    evento.preventDefault();
    irA(destino);
  };

  /** Props comunes de cada <button role="tab">. */
  const propsTab = (indice: number) => ({
    ref: (elemento: HTMLButtonElement | null) => {
      tabs.current[indice] = elemento;
    },
    type: "button" as const,
    role: "tab" as const,
    "aria-selected": indice === activo,
    tabIndex: indice === activo ? 0 : -1,
    onClick: () => setActivo(indice),
    onKeyDown: (evento: React.KeyboardEvent<HTMLButtonElement>) => alTeclear(evento, indice),
  });

  return { activo, seleccionar: (indice: number) => setActivo((indice + total) % total), propsTab };
}
