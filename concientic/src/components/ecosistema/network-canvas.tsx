"use client";

import { useEffect, useRef } from "react";

/** Colores de los nodos (marca + Guardianes), como en reference-v14/index.html. */
const COLORES = ["#2ECC71", "#00B4D8", "#0077FF", "#6C63FF", "#FF6EB6", "#FFC857", "#FF7A00"];
const MAX_NODOS = 70;
const PX_POR_NODO = 18;
const VELOCIDAD = 0.35;
const DISTANCIA_ENLACE = 150;
const RADIO_NODO = 2.2;

type Nodo = { x: number; y: number; vx: number; vy: number; c: string };

type NetworkCanvasProps = {
  className?: string;
};

/**
 * Red de nodos decorativa de la portada. Solo anima mientras está en pantalla y la
 * pestaña es visible; con prefers-reduced-motion dibuja un único frame estático.
 */
export function NetworkCanvas({ className }: NetworkCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ancho = 0;
    let alto = 0;
    let nodos: Nodo[] = [];
    let enPantalla = false;
    let frame = 0;

    const dimensionar = () => {
      const dpr = window.devicePixelRatio || 1;
      ancho = canvas.width = canvas.offsetWidth * dpr;
      alto = canvas.height = canvas.offsetHeight * dpr;
      const total = Math.min(MAX_NODOS, Math.floor(canvas.offsetWidth / PX_POR_NODO));
      nodos = Array.from({ length: total }, () => ({
        x: Math.random() * ancho,
        y: Math.random() * alto,
        vx: (Math.random() - 0.5) * VELOCIDAD,
        vy: (Math.random() - 0.5) * VELOCIDAD,
        c: COLORES[Math.floor(Math.random() * COLORES.length)],
      }));
    };

    const dibujar = (mover: boolean) => {
      const dpr = window.devicePixelRatio || 1;
      const distancia = DISTANCIA_ENLACE * dpr;
      ctx.clearRect(0, 0, ancho, alto);
      for (let i = 0; i < nodos.length; i++) {
        const p = nodos[i];
        if (mover) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > ancho) p.vx *= -1;
          if (p.y < 0 || p.y > alto) p.vy *= -1;
        }
        for (let j = i + 1; j < nodos.length; j++) {
          const q = nodos[j];
          const r = Math.hypot(p.x - q.x, p.y - q.y);
          if (r < distancia) {
            ctx.strokeStyle = `rgba(0,180,216,${(1 - r / distancia) * 0.35})`;
            ctx.lineWidth = dpr;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, RADIO_NODO * dpr, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const bucle = () => {
      dibujar(true);
      frame = requestAnimationFrame(bucle);
    };

    const detener = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const actualizar = () => {
      if (quieto) return;
      if (enPantalla && document.visibilityState === "visible") {
        if (!frame) frame = requestAnimationFrame(bucle);
      } else {
        detener();
      }
    };

    const alRedimensionar = () => {
      dimensionar();
      dibujar(false);
    };

    dimensionar();
    dibujar(false);

    const observer = new IntersectionObserver((entradas) => {
      enPantalla = entradas.some((entrada) => entrada.isIntersecting);
      actualizar();
    });
    observer.observe(canvas);
    document.addEventListener("visibilitychange", actualizar);
    window.addEventListener("resize", alRedimensionar);

    return () => {
      detener();
      observer.disconnect();
      document.removeEventListener("visibilitychange", actualizar);
      window.removeEventListener("resize", alRedimensionar);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className={`eco-network${className ? ` ${className}` : ""}`}
      aria-hidden="true"
    />
  );
}
