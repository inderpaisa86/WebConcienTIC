"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { enlaceWhatsApp } from "./config";
import { ESTILOS_CATALOGO } from "./_datos/estilos";
import { TARJETAS, type CategoriaPieza, type TarjetaPieza } from "./_datos/tarjetas";
import { ModalPieza, type PiezaAbierta } from "./modal-pieza";
import { IconoRayo, IconoWhatsApp, TarjetaPiezaCatalogo } from "./tarjeta-pieza";
import {
  SeccionAprenderTejer,
  SeccionComoPedir,
  SeccionCursosYTalleres,
  SeccionPersonalizados,
  SeccionPreguntas,
  SeccionProceso,
} from "./secciones-catalogo";

// Fin de la promoción "Descuento por Navidad": 31/12/2026 23:59 (UTC-5).
const PROMO_FIN = new Date("2026-12-31T23:59:59-05:00");

// La fecha no cambia durante la visita, así que no hay nada que suscribir.
const suscribirsePromo = () => () => {};

// El CSS original define --serif/--sans/--hand con nombres literales. Los
// redefinimos con las fuentes next/font que carga el layout de /elartequeconecta.
const FONT_ALIAS = `
  .eac-catalogo{
    --serif: var(--eac-font-serif), "Fraunces", Georgia, serif;
    --sans: var(--eac-font-sans), "DM Sans", Arial, sans-serif;
    --hand: var(--eac-font-hand), "Caveat", cursive;
    font-family: var(--sans);
  }
`;

type Filtro = "all" | "promo" | "stock" | CategoriaPieza;

const CATEGORIAS: { valor: CategoriaPieza; texto: string }[] = [
  { valor: "bolsos", texto: "Bolsos" },
  { valor: "accesorios", texto: "Accesorios" },
  { valor: "hogar", texto: "Hogar" },
  { valor: "navidad", texto: "Navidad" },
];

const ENLACE_PEDIDO = enlaceWhatsApp(
  "Hola, El Arte que Conecta 👋 Vi el catálogo y quiero hacer un pedido.",
);

/**
 * Catálogo de piezas de El Arte que Conecta (V3.7). Reproduce la referencia
 * original: filtros, promoción que termina el 31/12/2026 y vista rápida con
 * opciones. El marcado vive en JSX; los datos, en ./_datos.
 */
export function PaginaCatalogo() {
  // En el servidor y en la hidratación la promoción figura activa; después se
  // compara con la fecha real, como hacía el script original al montar.
  const promoActiva = useSyncExternalStore(
    suscribirsePromo,
    () => new Date() <= PROMO_FIN,
    () => true,
  );
  const [filtro, setFiltro] = useState<Filtro>("all");
  const [abierta, setAbierta] = useState<PiezaAbierta | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAbierta(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const estaVisible = (t: TarjetaPieza): boolean => {
    if (filtro === "all") return true;
    if (filtro === "promo") return promoActiva;
    if (filtro === "stock") return t.enStock;
    return t.categoria === filtro;
  };

  const visibles = TARJETAS.filter(estaVisible).length;
  const enStock = TARJETAS.filter((t) => t.enStock).length;

  const irAPiezas = () => {
    document.getElementById("piezas")?.scrollIntoView({ behavior: "smooth" });
  };

  const abrirPieza = (clave: string) => setAbierta({ clave, opcion: 0 });

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: ESTILOS_CATALOGO + FONT_ALIAS }} />
      <div className={promoActiva ? "eac-catalogo" : "eac-catalogo promo-off"}>
        <div className="topbar" id="topbar-promo">
          🎄 <b>Descuento por Navidad:</b> hasta 50% en piezas tejidas a mano · solo hasta el 31 de
          diciembre ·{" "}
          <a
            href="#piezas"
            onClick={(e) => {
              e.preventDefault();
              setFiltro("promo");
              irAPiezas();
            }}
          >
            Ver ofertas
          </a>
        </div>

        <header>
          <div className="wrap nav">
            <a
              className="brand"
              href="https://www.concientic.com/elartequeconecta"
              style={{ textDecoration: "none" }}
            >
              ♥ El Arte que Conecta
            </a>
            <nav>
              <a href="#piezas">Piezas</a>
              <a href="#personalizados">Personalizados</a>
              <a href="#como-pedir">Cómo pedir</a>
              <a href="https://www.concientic.com/elartequeconecta/escuela">Aprende</a>
              <a href="#preguntas">Preguntas</a>
            </nav>
          </div>
        </header>

        <main>
          <section className="cat-intro">
            <div className="wrap">
              <h1>
                Catálogo <em>de piezas</em>
              </h1>
              <p>Elige tu pieza y pídela por WhatsApp.</p>
              <p className="ent-line">
                Tejido a mano en Ibagué · <b>entrega inmediata</b> en piezas disponibles o en{" "}
                <b>10 días hábiles</b> por pedido
              </p>
              <div className="cat-jump">
                <a href="#grid">Piezas</a>
                <a href="#aprende">Cursos virtuales</a>
                <a href="#talleres-presenciales">Talleres presenciales</a>
              </div>
            </div>
          </section>

          <div className="filters" id="piezas">
            <div className="wrap">
              <button
                type="button"
                className={filtro === "all" ? "on" : undefined}
                onClick={() => setFiltro("all")}
              >
                Todo ({TARJETAS.length})
              </button>
              <button
                type="button"
                className={filtro === "promo" ? "f-promo on" : "f-promo"}
                onClick={() => setFiltro("promo")}
              >
                <IconoRayo />
                Descuento por Navidad ({TARJETAS.length})
              </button>
              <button
                type="button"
                className={filtro === "stock" ? "f-stock on" : "f-stock"}
                onClick={() => setFiltro("stock")}
              >
                ✓ Entrega inmediata ({enStock})
              </button>
              {CATEGORIAS.map((c) => (
                <button
                  key={c.valor}
                  type="button"
                  className={filtro === c.valor ? "on" : undefined}
                  onClick={() => setFiltro(c.valor)}
                >
                  {c.texto}
                </button>
              ))}
              <span className="count" id="count">
                {visibles} piezas
              </span>
            </div>
          </div>

          <section style={{ paddingTop: 0 }}>
            <div className="wrap">
              <div className="grid" id="grid">
                {TARJETAS.map((t) => (
                  <TarjetaPiezaCatalogo
                    key={t.clave}
                    tarjeta={t}
                    oculta={!estaVisible(t)}
                    promoActiva={promoActiva}
                    onAbrir={abrirPieza}
                  />
                ))}
              </div>
            </div>
          </section>

          <SeccionProceso />
          <SeccionPersonalizados />
          <SeccionCursosYTalleres />
          <SeccionComoPedir />
          <SeccionAprenderTejer />
          <SeccionPreguntas />
        </main>

        <ModalPieza
          abierta={abierta}
          promoActiva={promoActiva}
          onCerrar={() => setAbierta(null)}
          onElegirOpcion={(indice) =>
            setAbierta((previa) => (previa ? { ...previa, opcion: indice } : previa))
          }
        />

        <a className="sticky-wa" href={ENLACE_PEDIDO} target="_blank" rel="noopener">
          <IconoWhatsApp />
          Hacer un pedido
        </a>

        <footer>
          <div className="wrap">
            El Arte que Conecta · Tejemos creatividad, calma y comunidad ♥<br />
            <small>Piezas hechas a mano · Pedidos por WhatsApp</small>
          </div>
        </footer>
      </div>
    </>
  );
}
