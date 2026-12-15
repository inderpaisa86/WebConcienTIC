"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { copyrightHome, copyrightLab, footerLinks, notasLegales } from "@/content/ecosistema";
import { esRutaAutonoma } from "@/components/ecosistema/rutas";

/** Colores territoriales de los 7 Guardianes, en el orden de la referencia v14. */
const PUNTOS = [
  "var(--ct-emi)",
  "var(--ct-locky)",
  "var(--ct-lex)",
  "var(--ct-byte)",
  "var(--ct-dq)",
  "var(--ct-nexo)",
  "var(--ct-nova)",
] as const;

export function FooterEcosistema() {
  const pathname = usePathname();

  if (esRutaAutonoma(pathname)) {
    return null;
  }

  const nota = notasLegales[pathname];

  return (
    <footer className="eco eco-footer">
      <div className="ct-container eco-footer__bar">
        <div className="eco-footer__brand">
          <Link className="eco-footer__logo" href="/" aria-label="ConcienTIC Nexus, inicio">
            <Image
              src="/brand/concientic-nexus-wordmark-transparente-fondo-oscuro.png"
              alt="ConcienTIC Nexus"
              width={1026}
              height={368}
              sizes="180px"
            />
          </Link>
          <div className="eco-footer__firma">
            Proyecto del <span className="eco-grad">Ecosistema ConcienTIC</span>
          </div>
          <div className="eco-footer__dots" aria-hidden="true">
            {PUNTOS.map((color) => (
              <i key={color} style={{ "--c": color } as React.CSSProperties} />
            ))}
          </div>
          {nota ? <p className="eco-footer__nota">{nota}</p> : null}
        </div>
        <nav className="eco-footer__nav" aria-label="Navegación del pie">
          <ul>
            {footerLinks.map((enlace) => (
              <li key={enlace.href}>
                <a href={enlace.href}>{enlace.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="eco-footer__copy">{pathname === "/" ? copyrightHome : copyrightLab}</div>
      </div>
    </footer>
  );
}
