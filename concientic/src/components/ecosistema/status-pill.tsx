import type { EstadoLab } from "@/content/laboratorios";

export type EstadoPill = EstadoLab | "entrenamiento";

const ETIQUETAS: Record<EstadoPill, string> = {
  lanzamiento: "En lanzamiento",
  desarrollo: "En desarrollo",
  preparacion: "En preparación",
  proximamente: "Próximamente",
  entrenamiento: "En entrenamiento",
};

type StatusPillProps = {
  estado: EstadoPill;
  /** Texto alternativo (p. ej. "En lanzamiento · diciembre 2026"). */
  label?: string;
  className?: string;
};

export function StatusPill({ estado, label, className }: StatusPillProps) {
  return (
    <span className={`eco-status${className ? ` ${className}` : ""}`} data-estado={estado}>
      {label ?? ETIQUETAS[estado]}
    </span>
  );
}
