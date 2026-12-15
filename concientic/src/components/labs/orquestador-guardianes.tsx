"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { GuardianAvatar } from "@/components/ecosistema/guardian-avatar";
import { guardians } from "@/content/guardians";

/** `href` opcional: las fuentes que son laboratorios enlazan a su landing (prompt 14 §B). */
type Nodo = { color: string; titulo: string; texto: string; href?: string };

type OrquestadorGuardianesProps = {
  fuentes: readonly Nodo[];
  nucleo: { titulo: string; lineas: readonly string[] };
  salidas: readonly Nodo[];
};

/** Radio de la órbita en px (referencia v14). */
const RADIO_ORBITA = 136;
const MITAD_AVATAR = 22;

function ListaNodos({ nodos }: { nodos: readonly Nodo[] }) {
  return (
    <ul className="orq__list">
      {nodos.map((nodo) => (
        <li key={nodo.titulo} style={{ "--c": nodo.color } as React.CSSProperties}>
          <b>{nodo.href ? <Link href={nodo.href}>{nodo.titulo}</Link> : nodo.titulo}</b>
          <span>{nodo.texto}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Fuentes → orquestador con la órbita de los 7 Guardianes → salidas.
 * La órbita solo gira mientras está en pantalla (data-girando, con IntersectionObserver)
 * y nunca con prefers-reduced-motion (la animación está dentro de su media query en el CSS).
 */
export function OrquestadorGuardianes({ fuentes, nucleo, salidas }: OrquestadorGuardianesProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const orbita = ref.current;
    if (!orbita || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entradas) => {
      orbita.dataset.girando = String(entradas.some((entrada) => entrada.isIntersecting));
    });
    observer.observe(orbita);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="orq">
      <ListaNodos nodos={fuentes} />
      <div className="orq__core">
        <div ref={ref} className="orq__orbit" aria-hidden="true">
          {guardians.map((guardian, indice) => {
            const angulo = (indice / guardians.length) * 2 * Math.PI - Math.PI / 2;
            const x = Math.round(Math.cos(angulo) * RADIO_ORBITA) - MITAD_AVATAR;
            const y = Math.round(Math.sin(angulo) * RADIO_ORBITA) - MITAD_AVATAR;
            return (
              <span
                key={guardian.slug}
                className="orq__sat"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                  borderColor: guardian.color,
                }}
              >
                <GuardianAvatar slug={guardian.slug} alt="" sizes="44px" />
              </span>
            );
          })}
        </div>
        <div className="orq__label">
          <b>{nucleo.titulo}</b>
          <small>
            {nucleo.lineas.map((linea, indice) => (
              <span key={linea}>
                {indice > 0 ? <br /> : null}
                {linea}
              </span>
            ))}
          </small>
        </div>
      </div>
      <ListaNodos nodos={salidas} />
    </div>
  );
}
