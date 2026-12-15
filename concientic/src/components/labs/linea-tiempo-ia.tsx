"use client";

import { useId } from "react";
import { GuardianAvatar } from "@/components/ecosistema/guardian-avatar";
import { TextoConEnfasis } from "@/components/ecosistema/texto-enfasis";
import { useTablist } from "@/components/labs/use-tablist";
import { guardians } from "@/content/guardians";
import { eras } from "@/content/ia-eras";
import { tuHistoria } from "@/content/tutoria";

const nombreGuardian = (slug: string) => guardians.find((g) => g.slug === slug)?.name ?? slug;

/**
 * Línea de tiempo de la IA: 7 pestañas con el color de cada era (flechas ←/→, Home y End)
 * y botones Era anterior / Era siguiente. Abre en la era "Agéntica".
 */
export function LineaTiempoIA() {
  const id = useId();
  const { activo, seleccionar, propsTab } = useTablist(eras.length, tuHistoria.inicial);
  const era = eras[activo];

  return (
    <>
      <div className="eras" role="tablist" aria-label={tuHistoria.tablistLabel}>
        {eras.map((item, indice) => (
          <button
            key={item.s}
            id={`${id}-era-${indice}`}
            aria-controls={`${id}-panel`}
            className="eras__btn"
            style={{ "--c": item.c } as React.CSSProperties}
            {...propsTab(indice)}
          >
            <small>{item.y}</small>
            <b>{item.s}</b>
          </button>
        ))}
      </div>
      <div className="eras__track" aria-hidden="true" />
      <div
        id={`${id}-panel`}
        className="eras__panel"
        role="tabpanel"
        aria-labelledby={`${id}-era-${activo}`}
        aria-live="polite"
        tabIndex={0}
        style={{ "--c": era.c } as React.CSSProperties}
      >
        <div>
          <div className="eras__yrs">{era.y.toUpperCase()}</div>
          <h3>{era.t}</h3>
          <p className="eras__story">{era.story}</p>
          <div className="eras__lesson">
            <GuardianAvatar slug={era.g} alt="" sizes="52px" />
            <p>
              <b>
                {tuHistoria.aprende} {nombreGuardian(era.g)}:
              </b>{" "}
              <TextoConEnfasis texto={era.lesson} />
            </p>
          </div>
        </div>
        <ul className="eras__miles">
          {era.m.map(([fecha, hito]) => (
            <li key={`${fecha}-${hito}`}>
              <b>{fecha}</b>
              <span>{hito}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="eras__nav">
        <button type="button" onClick={() => seleccionar(activo - 1)}>
          {tuHistoria.anterior}
        </button>
        <button type="button" onClick={() => seleccionar(activo + 1)}>
          {tuHistoria.siguiente}
        </button>
      </div>
    </>
  );
}
