"use client";

import { GuardianAvatar } from "@/components/ecosistema/guardian-avatar";
import { useTablist } from "@/components/labs/use-tablist";
import { acProgramas } from "@/content/academia";

const { programas } = acProgramas;
const estiloColor = (variable: string, color: string) =>
  ({ [variable]: color }) as React.CSSProperties;

/**
 * Pestañas de programas de la Academia (tablist WAI-ARIA: flechas ←/→, Home y End).
 * Los cinco paneles (ids p1-p5, como la referencia) vienen en el HTML del servidor;
 * los inactivos solo llevan `hidden`.
 */
export function ProgramasTabs() {
  const { activo, propsTab } = useTablist(programas.length);

  return (
    <>
      <div className="ac-tabs" role="tablist" aria-label={acProgramas.tablistLabel}>
        {programas.map((programa, indice) => (
          <button
            key={programa.id}
            id={`tab-${programa.id}`}
            aria-controls={programa.id}
            style={estiloColor("--c", programa.color)}
            {...propsTab(indice)}
          >
            <i aria-hidden="true" />
            {programa.tab}
          </button>
        ))}
      </div>

      {programas.map((programa, indice) => (
        <div
          key={programa.id}
          id={programa.id}
          className="ac-prog"
          role="tabpanel"
          aria-labelledby={`tab-${programa.id}`}
          tabIndex={0}
          hidden={indice !== activo}
          style={estiloColor("--c", programa.color)}
        >
          <div>
            <div className="ac-prog__meta">
              <span className="ac-prog__st" data-claro={"estadoClaro" in programa || undefined}>
                {programa.estado}
              </span>
              {programa.etiquetas.map((etiqueta) => (
                <span key={etiqueta}>{etiqueta}</span>
              ))}
            </div>
            <h3>{programa.titulo}</h3>
            <p className="ac-prog__desc">{programa.descripcion}</p>
            <div className="ac-prog__out">
              <b>{acProgramas.llevasLabel}</b> {programa.llevas}
            </div>
            <div className="ac-prog__art">
              {programa.guardianes.map((slug) => (
                <GuardianAvatar key={slug} slug={slug} alt="" sizes="120px" />
              ))}
            </div>
          </div>
          <div>
            {programa.fases.length > 0 ? (
              <div className="ac-prog__fases">
                {programa.fases.map((fase) => (
                  <span
                    key={fase.label}
                    data-oscuro={("oscuro" in fase && fase.oscuro) || undefined}
                    style={"fondo" in fase ? { background: fase.fondo } : undefined}
                  >
                    {fase.label}
                  </span>
                ))}
              </div>
            ) : null}
            <ol className="ac-mods">
              {programa.modulos.map((modulo, numero) => (
                <li key={modulo.titulo} style={estiloColor("--g", modulo.color)}>
                  <span className="ac-mods__n" aria-hidden="true">
                    {numero + 1}
                  </span>
                  <div>
                    <b>{modulo.titulo}</b>
                    {"detalle" in modulo ? <em>{modulo.detalle}</em> : null}
                  </div>
                  <small>{modulo.guardian}</small>
                </li>
              ))}
            </ol>
          </div>
        </div>
      ))}
    </>
  );
}
