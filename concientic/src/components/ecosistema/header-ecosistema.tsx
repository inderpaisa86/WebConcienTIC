"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";

import { ctaHeader, navEcosistema } from "@/content/ecosistema";
import { esRutaAutonoma } from "@/components/ecosistema/rutas";

/** Desplazamiento (px) a partir del cual el encabezado de la home pasa a fondo oscuro. */
const UMBRAL_SCROLL = 40;
const MENU_ID = "eco-menu";

function suscribirScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

const leerScroll = () => window.scrollY > UMBRAL_SCROLL;
const leerScrollServidor = () => false;

export function HeaderEcosistema() {
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);
  const desplazado = useSyncExternalStore(suscribirScroll, leerScroll, leerScrollServidor);

  if (esRutaAutonoma(pathname)) {
    return null;
  }

  const esHome = pathname === "/";
  const cerrar = () => setAbierto(false);

  return (
    <header
      className="eco eco-header"
      data-variant={esHome ? "home" : "lab"}
      data-scrolled={!esHome || desplazado || abierto ? "true" : "false"}
    >
      <div className="ct-container eco-header__bar">
        <Link className="eco-header__logo" href="/" aria-label="ConcienTIC Nexus, inicio">
          <Image
            src="/brand/concientic-nexus-wordmark-transparente-fondo-oscuro.png"
            alt="ConcienTIC Nexus · Conciencia Digital para un mundo mejor"
            width={1026}
            height={368}
            sizes="160px"
            loading="eager"
          />
        </Link>
        <button
          className="eco-header__toggle"
          type="button"
          aria-expanded={abierto}
          aria-controls={MENU_ID}
          onClick={() => setAbierto((valor) => !valor)}
        >
          Menú
        </button>
        <nav
          id={MENU_ID}
          className="eco-header__nav"
          data-open={abierto ? "true" : "false"}
          aria-label="Navegación principal"
        >
          <ul>
            {navEcosistema.map((enlace) => (
              <li key={enlace.href}>
                <a href={enlace.href} onClick={cerrar}>
                  {enlace.label}
                </a>
              </li>
            ))}
            <li>
              <a
                className="eco-btn eco-btn--grad eco-btn--sm"
                href={ctaHeader.href}
                onClick={cerrar}
              >
                <span>{ctaHeader.label}</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
