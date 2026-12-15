"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

import { navLinks, site } from "@/content/site";

/** Rutas que se renderizan de forma autónoma, sin el encabezado del sitio. */
const STANDALONE_ROUTES = ["/elartequeconecta"];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  if (STANDALONE_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`))) {
    return null;
  }

  return (
    <header className="site-header">
      <div className="ct-container header-inner">
        <Link className="brand-link brand" href="/" aria-label={`${site.name}, inicio`}>
          <span className="brand-wordmark">
            concienTIC
            <small>INTELIGENCIA DIGITAL CONSCIENTE</small>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Principal">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <Link className="ct-button ct-button--dark" href="/#experiencia">
            Encuentra tu ruta ↗
          </Link>
          <button
            className="mobile-menu-button"
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav id="mobile-nav" className="mobile-nav" data-open={open} aria-label="Principal móvil">
        <div className="ct-container">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/#experiencia" onClick={() => setOpen(false)}>
                Encuentra tu ruta ↗
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
