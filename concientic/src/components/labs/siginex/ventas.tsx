"use client";

import { LeadDialog } from "@/components/ecosistema/lead-dialog";
import { LeadFormSiginex } from "@/components/ecosistema/lead-form-siginex";
import { sxVentas } from "@/content/siginex";
import type { LEAD_PLANES } from "@/lib/validations/lead";

type VentasProps = {
  plan: (typeof LEAD_PLANES)[number];
  /** Clases del botón "Hablar con ventas". */
  botonClassName?: string;
};

/** Botón "Hablar con ventas" que abre el formulario "Hablemos" (POST a /api/leads). */
export function Ventas({ plan, botonClassName = "eco-btn eco-btn--lab" }: VentasProps) {
  return (
    <LeadDialog
      etiqueta={sxVentas.boton}
      titulo={sxVentas.titulo}
      eyebrow={`${sxVentas.eyebrow} ${plan}`}
      descripcion={sxVentas.texto}
      botonClassName={botonClassName}
    >
      <LeadFormSiginex plan={plan} />
    </LeadDialog>
  );
}
