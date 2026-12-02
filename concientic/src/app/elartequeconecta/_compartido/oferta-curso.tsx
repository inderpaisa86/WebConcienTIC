"use client";

// Bloques de oferta comunes a los cursos (Escuela y Bolsos): cuenta regresiva, cupón, botones de pago.
import { useEffect, useState } from "react";

export const CODIGO_CUPON = "NAVIDAD";

// La oferta termina el 31 de diciembre de 2026 a las 23:59:59, hora de Colombia (UTC-5).
const FIN_OFERTA = new Date("2026-12-31T23:59:59-05:00").getTime();

export const TEXTO_AFILIACION =
  "El Arte que Conecta es afiliada de la Escuela de Macramé: te asesoramos y te acompañamos a elegir tu curso, y recibimos una comisión por las compras hechas con estos enlaces, sin costo adicional para ti. El pago y el acceso a las clases se gestionan en Hotmart.";

export type CuentaRegresiva = { finalizada: boolean; d: string; h: string; m: string; s: string };

const CUENTA_INICIAL: CuentaRegresiva = { finalizada: false, d: "--", h: "--", m: "--", s: "--" };

function calcularCuenta(): CuentaRegresiva {
  const restante = FIN_OFERTA - Date.now();
  if (restante <= 0) return { ...CUENTA_INICIAL, finalizada: true };
  const segundos = Math.floor(restante / 1000);
  const dos = (n: number) => String(n).padStart(2, "0");
  return {
    finalizada: false,
    d: dos(Math.floor(segundos / 86400)),
    h: dos(Math.floor((segundos % 86400) / 3600)),
    m: dos(Math.floor((segundos % 3600) / 60)),
    s: dos(segundos % 60),
  };
}

/** Cuenta regresiva de la oferta. Cuando termina, la página pasa a precio regular. */
export function useCuentaRegresiva(): CuentaRegresiva {
  const [cuenta, setCuenta] = useState<CuentaRegresiva>(CUENTA_INICIAL);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- primera lectura del reloj al montar
    setCuenta(calcularCuenta());
    const intervalo = setInterval(() => {
      const actual = calcularCuenta();
      setCuenta(actual);
      if (actual.finalizada) clearInterval(intervalo);
    }, 1000);
    return () => clearInterval(intervalo);
  }, []);
  return cuenta;
}

/** Copia el cupón al portapapeles y devuelve true durante dos segundos para mostrar la confirmación. */
export function useCopiarCupon(): { copiado: boolean; copiarCupon: () => Promise<void> } {
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    if (!copiado) return;
    const temporizador = setTimeout(() => setCopiado(false), 2000);
    return () => clearTimeout(temporizador);
  }, [copiado]);

  async function copiarCupon() {
    try {
      await navigator.clipboard.writeText(CODIGO_CUPON);
      setCopiado(true);
    } catch {
      // Sin permiso de portapapeles, el código sigue visible para copiarlo a mano.
    }
  }

  return { copiado, copiarCupon };
}

/**
 * Devuelve true mientras algún elemento de `selector` esté a la vista.
 * Sirve para ocultar el botón fijo de pago cuando ya hay otro botón igual en pantalla.
 */
export function useBotonFijoOculto(selector: string): boolean {
  const [oculto, setOculto] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const objetivos = Array.from(document.querySelectorAll(selector));
    if (objetivos.length === 0) return;
    const visibles = new Set<Element>();
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) visibles.add(entrada.target);
          else visibles.delete(entrada.target);
        });
        setOculto(visibles.size > 0);
      },
      { threshold: 0.01 },
    );
    objetivos.forEach((objetivo) => observador.observe(objetivo));
    return () => observador.disconnect();
  }, [selector]);
  return oculto;
}

/** Botón de pago de Hotmart. Los enlaces se pasan tal cual, con sus parámetros (incluido BLACKNOV50). */
export function BotonCompra({
  href,
  posicion,
  className = "btn",
}: {
  href: string;
  posicion: string;
  className?: string;
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener sponsored" data-pos={posicion}>
      <span className="promo-only">Quiero mi 40% de descuento</span>
      <span className="after-promo">Quiero inscribirme</span>
    </a>
  );
}
