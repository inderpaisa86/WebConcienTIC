"use client";

import { useEffect, useRef } from "react";
import { GuardianAvatar } from "@/components/ecosistema/guardian-avatar";
import { TextoConEnfasis } from "@/components/ecosistema/texto-enfasis";

export type MensajeChat =
  | { tipo: "usuario"; avatar: string; texto: string; retraso: number }
  | { tipo: "ruta"; texto: string; retraso: number }
  | {
      tipo: "guardian";
      slug: "locky" | "detective-dq";
      alt: string;
      rotulo: string;
      color: string;
      texto: string;
      retraso: number;
    };
type ChatDemoProps = {
  label: string;
  nombre: string;
  /** Rótulo obligatorio: "Ejemplo ilustrativo". */
  rotulo: string;
  mensajes: readonly MensajeChat[];
};

const retraso = (segundos: number) => ({ "--retraso": `${segundos}s` }) as React.CSSProperties;

/**
 * Conversación de ejemplo de TutorIA. Todo el texto viene en el HTML del servidor.
 * La aparición escalonada se reproduce una sola vez al entrar en pantalla y nunca con
 * prefers-reduced-motion; el punto de estado solo late mientras el chat está visible.
 * El estado vive en atributos data-* del DOM, no en estado de React.
 */
export function ChatDemo({ label, nombre, rotulo, mensajes }: ChatDemoProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const chat = ref.current;
    if (!chat || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    chat.dataset.anim = "pendiente";
    const observer = new IntersectionObserver(
      (entradas) => {
        const visible = entradas.some((entrada) => entrada.isIntersecting);
        chat.dataset.visible = String(visible);
        if (visible && chat.dataset.anim === "pendiente") chat.dataset.anim = "reproducir";
      },
      { threshold: 0.2 },
    );
    observer.observe(chat);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="chat" role="group" aria-label={label}>
      <div className="chat__top">
        <span className="chat__dot" aria-hidden="true" />
        <b>{nombre}</b>
        <small>{rotulo}</small>
      </div>
      <div className="chat__msgs">
        {mensajes.map((mensaje, indice) => {
          if (mensaje.tipo === "ruta") {
            return (
              <p key={indice} className="chat__route" style={retraso(mensaje.retraso)}>
                <TextoConEnfasis texto={mensaje.texto} />
              </p>
            );
          }
          if (mensaje.tipo === "usuario") {
            return (
              <div key={indice} className="chat__m chat__m--u" style={retraso(mensaje.retraso)}>
                <div className="chat__av" aria-hidden="true">
                  {mensaje.avatar}
                </div>
                <div className="chat__b">{mensaje.texto}</div>
              </div>
            );
          }
          return (
            <div
              key={indice}
              className="chat__m"
              style={{ ...retraso(mensaje.retraso), "--g": mensaje.color } as React.CSSProperties}
            >
              <GuardianAvatar slug={mensaje.slug} alt={mensaje.alt} sizes="38px" />
              <div className="chat__b">
                <small>{mensaje.rotulo}</small>
                {mensaje.texto}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
