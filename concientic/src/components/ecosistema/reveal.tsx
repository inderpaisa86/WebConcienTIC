"use client";

import { useEffect, useRef } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

/**
 * Aparición suave al entrar en pantalla. En SSR el contenido es visible; solo se oculta
 * al montar si hay movimiento permitido y el elemento todavía no está en el viewport.
 * El estado vive en el atributo data-reveal del DOM, no en estado de React.
 */
export function Reveal({ children, className, style }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elemento = ref.current;
    if (!elemento || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = elemento.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;

    elemento.dataset.reveal = "pending";
    const observer = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) {
            elemento.dataset.reveal = "in";
            observer.disconnect();
          }
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(elemento);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`eco-reveal${className ? ` ${className}` : ""}`} style={style}>
      {children}
    </div>
  );
}
