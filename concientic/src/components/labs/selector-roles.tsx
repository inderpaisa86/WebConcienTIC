"use client";

import { useId } from "react";
import { GuardianAvatar } from "@/components/ecosistema/guardian-avatar";
import { useTablist } from "@/components/labs/use-tablist";
import { guardians } from "@/content/guardians";
import { nivelesTutoria, roles } from "@/content/tutoria-roles";
import { tuRoles } from "@/content/tutoria";

const nombreGuardian = (slug: string) => guardians.find((g) => g.slug === slug)?.name ?? slug;

/**
 * Selector de los 8 roles de TutorIA (tablist con flechas ←/→, Home y End).
 * Abre en "SST y sistemas de gestión".
 */
export function SelectorRoles() {
  const id = useId();
  const { activo, propsTab } = useTablist(roles.length, tuRoles.inicial);
  const rol = roles[activo];
  const guardian = nombreGuardian(rol.g);

  return (
    <>
      <div className="roles" role="tablist" aria-label={tuRoles.tablistLabel}>
        {roles.map((item, indice) => (
          <button
            key={item.n}
            id={`${id}-rol-${indice}`}
            aria-controls={`${id}-panel`}
            className="roles__btn"
            style={{ "--c": item.c } as React.CSSProperties}
            {...propsTab(indice)}
          >
            <span aria-hidden="true">{item.i}</span>
            {item.n}
          </button>
        ))}
      </div>
      <div
        id={`${id}-panel`}
        className="roles__card"
        role="tabpanel"
        aria-labelledby={`${id}-rol-${activo}`}
        aria-live="polite"
        tabIndex={0}
        style={{ "--c": rol.c } as React.CSSProperties}
      >
        <div className="roles__side">
          <small>{rol.lab}</small>
          <h3>{rol.n}</h3>
          <p>{rol.d}</p>
          <div className="roles__meta">
            {rol.meta.map((meta) => (
              <span key={meta}>{meta}</span>
            ))}
            <span>
              {tuRoles.acompana} {guardian}
            </span>
          </div>
          <GuardianAvatar slug={rol.g} alt={guardian} sizes="160px" />
        </div>
        <div className="roles__main">
          <h4>{tuRoles.usosTitulo}</h4>
          <ul className="roles__uses">
            {rol.uses.map((uso) => (
              <li key={uso}>{uso}</li>
            ))}
          </ul>
          <h4>{tuRoles.nivelesTitulo}</h4>
          <div className="roles__levels">
            {rol.lv.map((texto, indice) => {
              const [nombre, color] = nivelesTutoria[indice];
              return (
                <div
                  key={nombre}
                  className="roles__lvl"
                  style={{ "--lc": color } as React.CSSProperties}
                >
                  <em>
                    {tuRoles.nivel} {indice + 1}
                  </em>
                  <b>{nombre}</b>
                  {texto}
                </div>
              );
            })}
          </div>
          <div className="roles__foot">
            <div className="roles__ch">
              <b>{tuRoles.retoTitulo}</b>
              <span>{rol.ch}</span>
            </div>
            <div className="roles__rk">
              <b>{tuRoles.riesgoTitulo}</b>
              <span>{rol.rk}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
