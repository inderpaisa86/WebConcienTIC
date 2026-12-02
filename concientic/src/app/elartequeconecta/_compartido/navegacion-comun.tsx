"use client";

// Navegación común de las páginas de El Arte que Conecta (referencia V3.8: bloque "Navegación común").
// La cabecera es pegajosa dentro de `children`, así que cada página debe pasar todo su contenido como hijos.
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";

import "./navegacion-comun.css";

const BASE = "/elartequeconecta";
const WHATSAPP_SIMPLE_HREF = "https://wa.me/573133072355";
/** Enlace de WhatsApp del tercer elemento de la barra inferior del Catálogo ("Pedir"). Texto de la referencia V3.8. */
export const WHATSAPP_PEDIDO_HREF =
  "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Vi%20el%20cat%C3%A1logo%20y%20quiero%20hacer%20un%20pedido.";
// Navidad se apaga automáticamente después de esta fecha (hora de Colombia, UTC-5).
const NAVIDAD_HASTA = new Date("2026-12-31T23:59:59-05:00");

export type PaginaActiva = "inicio" | "escuela" | "bolsos" | "catalogo";

/** Devuelve true mientras la campaña de Navidad sigue vigente. Se evalúa en el navegador, al montar. */
export function useNavidadVigente(): boolean {
  const [vigente, setVigente] = useState(true);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- lectura única del reloj al montar
    setVigente(new Date() <= NAVIDAD_HASTA);
  }, []);
  return vigente;
}

export type EnlaceEscritorio = { href: string; texto: string; activo?: boolean; claseBoton?: boolean };

const ENLACES_ESCRITORIO_INICIO: EnlaceEscritorio[] = [
  { href: `${BASE}#escuela`, texto: "La escuela" },
  { href: `${BASE}#talleres`, texto: "Talleres presenciales" },
  { href: `${BASE}#comunidad`, texto: "Comunidad" },
  { href: `${BASE}/catalogo`, texto: "Ver catálogo", claseBoton: true },
];

type Props = {
  paginaActiva: PaginaActiva;
  /** Muestra la barra inferior fija (solo Inicio y Catálogo). */
  barraInferior?: boolean;
  /** Tercer elemento de la barra inferior: "catalogo" (por defecto, Inicio) o "pedir" por WhatsApp (Catálogo). */
  terceraAccion?: "catalogo" | "pedir";
  /** Selector del botón que, si está en pantalla, oculta la barra inferior para evitar duplicados. */
  objetivoOcultarBarra?: string;
  /** Enlaces del menú de escritorio. Cada página de la referencia tiene los suyos. */
  enlacesEscritorio?: EnlaceEscritorio[];
  /** Cinta superior propia de la página. Si no se pasa, se muestra la barra de Navidad común. */
  barraSuperior?: ReactNode;
  children: ReactNode;
};

export function NavegacionComun({
  paginaActiva,
  barraInferior = false,
  terceraAccion = "catalogo",
  objetivoOcultarBarra = "#catalogo .cp-cta",
  enlacesEscritorio = ENLACES_ESCRITORIO_INICIO,
  barraSuperior,
  children,
}: Props) {
  const vigente = useNavidadVigente();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [menuTop, setMenuTop] = useState(60);
  const [barraOculta, setBarraOculta] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuAbierto) return;
    const alPulsarTecla = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setMenuAbierto(false);
    };
    window.addEventListener("keydown", alPulsarTecla);
    return () => window.removeEventListener("keydown", alPulsarTecla);
  }, [menuAbierto]);

  // Oculta la barra inferior mientras el objetivo está en pantalla (sin botones duplicados a la vista).
  useEffect(() => {
    if (!barraInferior || !("IntersectionObserver" in window)) return;
    const objetivos = Array.from(document.querySelectorAll(objetivoOcultarBarra));
    if (objetivos.length === 0) return;
    const visibles = new Set<Element>();
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) visibles.add(entrada.target);
          else visibles.delete(entrada.target);
        });
        setBarraOculta(visibles.size > 0);
      },
      { threshold: 0.01 },
    );
    objetivos.forEach((objetivo) => observador.observe(objetivo));
    return () => observador.disconnect();
  }, [barraInferior, objetivoOcultarBarra]);

  function alternarMenu() {
    if (!menuAbierto) {
      setMenuTop(headerRef.current?.getBoundingClientRect().bottom ?? 60);
    }
    setMenuAbierto(!menuAbierto);
  }

  function cerrarMenuSiEsEnlace(evento: MouseEvent<HTMLDivElement>) {
    const destino = evento.target as HTMLElement;
    if (destino === evento.currentTarget || destino.closest("a")) setMenuAbierto(false);
  }

  const clases = ["v38-chrome-capa"];
  if (!vigente) clases.push("xm-end");
  if (menuAbierto) clases.push("mm-open");

  const marcaActiva = (pagina: PaginaActiva) => (paginaActiva === pagina ? "on" : undefined);

  return (
    <div className="v38-chrome">
      <div className={clases.join(" ")}>
        {barraSuperior ?? (
          <div className="xm-bar xm-only">
            🎄 <span className="xm-l"><b>Navidad en El Arte que Conecta:</b> 40% en formación virtual · precios especiales en talleres presenciales · </span>
            <span className="xm-s"><b>40% en cursos</b> · talleres de Navidad · </span>
            <a href={`${BASE}#escuela`}>Ver cursos</a>
          </div>
        )}

        <header ref={headerRef}>
          <div className="wrap nav">
            <a className="brand" href={BASE} style={{ textDecoration: "none" }}>
              ♥ El Arte que Conecta
            </a>
            <button
              className="mm-btn"
              type="button"
              aria-label="Abrir menú"
              aria-controls="mm-panel"
              aria-expanded={menuAbierto}
              onClick={alternarMenu}
            >
              <i />
              <i />
              <i />
            </button>
            <nav>
              {enlacesEscritorio.map((enlace) => (
                <a
                  key={enlace.href}
                  href={enlace.href}
                  className={enlace.claseBoton ? "nav-btn" : undefined}
                  aria-current={enlace.activo ? "page" : undefined}
                >
                  {enlace.texto}
                </a>
              ))}
            </nav>
          </div>
        </header>

        <div
          className="mm-panel"
          id="mm-panel"
          hidden={!menuAbierto}
          style={{ "--mm-top": `${menuTop}px` } as CSSProperties}
          onClick={cerrarMenuSiEsEnlace}
        >
          <div className="mm-in">
            <a className={`mm-home ${marcaActiva("inicio") ?? ""}`.trim()} href={BASE}>
              ♥ Inicio
            </a>
            <div className="mm-g">
              <div className="mm-t">Estudia en línea</div>
              <a className={marcaActiva("escuela")} href={`${BASE}/escuela`}>
                <span>🎓</span>Escuela de Macramé · programa completo
              </a>
              <a className={marcaActiva("bolsos")} href={`${BASE}/bolsos`}>
                <span>👜</span>Curso de Bolsos
              </a>
            </div>
            <div className="mm-g">
              <div className="mm-t">Teje en persona</div>
              <a href={`${BASE}#talleres`}>
                <span>📍</span>Talleres presenciales en Ibagué
              </a>
            </div>
            <div className="mm-g">
              <div className="mm-t">Compra piezas tejidas a mano</div>
              <a className={marcaActiva("catalogo")} href={`${BASE}/catalogo`}>
                <span>🛍️</span>Catálogo de piezas
              </a>
            </div>
            <a className="mm-wa" href={WHATSAPP_SIMPLE_HREF} target="_blank" rel="noopener">
              💬 Escríbenos por WhatsApp
            </a>
          </div>
        </div>

        {children}

        {barraInferior && (
          <nav className={`tabbar${barraOculta ? " sc-off" : ""}`} aria-label="Accesos rápidos">
            <a href={`${BASE}/escuela`} className="tb-escuela">
              <span>🎓</span>Estudia online
            </a>
            <a href={`${BASE}#talleres`} className="tb-talleres">
              <span>📍</span>Talleres
            </a>
            {terceraAccion === "pedir" ? (
              <a href={WHATSAPP_PEDIDO_HREF} className="tb-wa" target="_blank" rel="noopener">
                <span>💬</span>Pedir
              </a>
            ) : (
              <a href={`${BASE}/catalogo`} className="tb-catalogo">
                <span>🛍️</span>Catálogo
              </a>
            )}
          </nav>
        )}
      </div>
    </div>
  );
}
