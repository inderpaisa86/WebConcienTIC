"use client";

import { useEffect, useState, type ReactNode } from "react";

// Fin de la campaña de Navidad: 31 de diciembre de 2026, 23:59 hora Colombia (UTC−5).
const FIN_NAVIDAD = new Date("2026-12-31T23:59:59-05:00").getTime();

/**
 * Muestra su contenido solo mientras la campaña de Navidad esté vigente. La
 * página es estática, así que la fecha se evalúa en el navegador del visitante.
 * El primer render no dibuja nada: el HTML estático no muestra una oferta
 * vencida y no hay desajuste de hidratación.
 */
export function VigenteNavidad({ children }: { children: ReactNode }) {
  const [vigente, setVigente] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setVigente(Date.now() < FIN_NAVIDAD), 0);
    return () => clearTimeout(id);
  }, []);

  if (!vigente) return null;
  return <>{children}</>;
}
