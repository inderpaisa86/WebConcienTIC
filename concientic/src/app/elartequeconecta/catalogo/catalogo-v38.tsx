"use client";

// La referencia V3.8 usa <img> con object-fit y clases propias; se mantiene así para reproducirla fielmente.
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";

import {
  NavegacionComun,
  useNavidadVigente,
  WHATSAPP_PEDIDO_HREF,
  type EnlaceEscritorio,
} from "../_compartido/navegacion-comun";
import { useBotonFijoOculto } from "../_compartido/oferta-curso";
import { PIEZAS, type Pieza, type PrecioPieza } from "./piezas-v38";

const BASE = "/elartequeconecta";
const ASSETS = `${BASE}/assets/`;
const WHATSAPP = "https://wa.me/573133072355?text=";
const FORMULARIO_TALLERES =
  "https://docs.google.com/forms/d/e/1FAIpQLSfKp_aeGPwpa4fF2RzFAuGejDIPZDTm5svUGnof1QmB237SJw/viewform?usp=header";
const PERSONALIZADO_HREF = `${WHATSAPP}Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Quiero%20una%20pieza%20personalizada%20en%20macram%C3%A9.%20Te%20cuento%20la%20idea%3A`;

const ENLACES_ESCRITORIO: EnlaceEscritorio[] = [
  { href: "#piezas", texto: "Piezas" },
  { href: "#personalizados", texto: "Personalizados" },
  { href: "#como-pedir", texto: "Cómo pedir" },
  { href: `${BASE}/escuela`, texto: "Escuela" },
  { href: `${BASE}#talleres`, texto: "Talleres" },
  { href: "#preguntas", texto: "Preguntas" },
];

type Filtro = "all" | "promo" | "stock" | "bolsos" | "accesorios" | "hogar" | "navidad";

const FILTROS_CATEGORIA: { clave: Filtro; texto: string }[] = [
  { clave: "bolsos", texto: "Bolsos" },
  { clave: "accesorios", texto: "Accesorios" },
  { clave: "hogar", texto: "Hogar" },
  { clave: "navidad", texto: "Navidad" },
];

const PROCESO = [
  { video: "prana", texto: "espirales de color" },
  { video: "arbolito", texto: "detalles de temporada" },
  { video: "paris", texto: "acabados que se notan" },
];

const PASOS = [
  { titulo: "Elige", texto: "Encuentra la pieza que te enamora en el catálogo." },
  { titulo: "Escríbenos", texto: "Toca “Pedir” y te llega un mensaje listo con el nombre de la pieza." },
  { titulo: "Personaliza", texto: "Confirmamos colores, medidas, precio y tiempo de entrega." },
  {
    titulo: "Recíbela",
    texto:
      "Pagas y coordinamos el envío: de inmediato si está en inventario, o en 10 días hábiles si la tejemos para ti.",
  },
];

const PREGUNTAS = [
  {
    pregunta: "¿Las piezas están listas para entrega?",
    respuesta:
      "Cada pieza se teje a mano. Las que están en inventario (marcadas con ✓ Entrega inmediata) se envían de una vez; las demás se tejen por pedido con entrega en 10 días hábiles.",
  },
  {
    pregunta: "¿Puedo elegir los colores?",
    respuesta:
      "Sí. La mayoría de piezas se pueden tejer en los colores que prefieras. Cuéntanos qué tienes en mente y te mostramos opciones de hilos.",
  },
  {
    pregunta: "¿Hacen envíos?",
    respuesta:
      "Sí, coordinamos el envío contigo por WhatsApp. El costo depende de tu ciudad y se confirma antes del pago.",
  },
  {
    pregunta: "¿Cómo pago?",
    respuesta: "Te compartimos los medios de pago disponibles por WhatsApp al confirmar tu pedido.",
  },
  {
    pregunta: "¿Cómo cuido mi pieza de macramé?",
    respuesta:
      "Mantenla lejos de la humedad y del sol directo. Para limpiarla, sacude el polvo o usa un paño húmedo suave; los flecos se peinan con un peine de dientes anchos.",
  },
  {
    pregunta: "¿Puedo aprender a tejerlas yo?",
    respuesta: "¡Claro! Casi todas estas piezas se enseñan paso a paso en la Escuela de Macramé y en el Curso de Bolsos.",
  },
];

// Mismo escape que la referencia: encodeURIComponent más los caracteres !'()* (por ejemplo "(" pasa a %28).
function codificar(texto: string): string {
  return encodeURIComponent(texto).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
}

/** Enlace de WhatsApp de una pieza o de una de sus opciones; lleva el nombre de la pieza en el mensaje. */
function mensajeWhatsApp(pieza: Pieza, opcion?: string, precio: PrecioPieza = pieza.precio): string {
  const variante = opcion ? ` (${opcion})` : "";
  return `${WHATSAPP}${codificar(
    `Hola, El Arte que Conecta 👋 Me interesa la pieza ${pieza.nombre}${variante} con el Descuento por Navidad (${precio.ahora}). ¿Me cuentas colores disponibles y tiempo de entrega?`,
  )}`;
}

function IconoRayo() {
  return (
    <svg className="ic-bolt" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"
      />
    </svg>
  );
}

function IconoWhatsApp() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z" />
    </svg>
  );
}

/** Precio con descuento mientras dura la promoción; al terminar, solo el precio normal. */
function Precio({ precio, promo, etiqueta = false }: { precio: PrecioPieza; promo: boolean; etiqueta?: boolean }) {
  if (!promo) {
    return (
      <span className="pc-price">
        <b className="pr-now">{precio.normal}</b>
      </span>
    );
  }
  return (
    <span className="pc-price promo" data-normal={precio.normal}>
      {etiqueta && (
        <span className="pr-tag">
          <IconoRayo />
          <span className="t-pre">Descuento por </span>Navidad
        </span>
      )}
      <span className="pr-row">
        {precio.desde && (
          <>
            <small className="pr-from">Desde</small>{" "}
          </>
        )}
        <b className="pr-now">{precio.ahora}</b>
        <s className="pr-old" aria-label={`Precio normal ${precio.normal}`}>
          {precio.normal}
        </s>
      </span>
    </span>
  );
}

function TarjetaPieza({ pieza, visible, promo, alAbrir }: { pieza: Pieza; visible: boolean; promo: boolean; alAbrir: () => void }) {
  return (
    <article
      className={`pc${promo ? " is-promo" : ""}`}
      data-cat={pieza.categoria}
      data-id={pieza.id}
      data-promo={promo ? "1" : "0"}
      data-stock={pieza.entregaInmediata ? "1" : "0"}
      style={visible ? undefined : { display: "none" }}
    >
      <button className="pc-img" type="button" aria-label={`Ver detalles de ${pieza.nombre}`} onClick={alAbrir}>
        <img
          src={pieza.thumb}
          alt={pieza.alt}
          style={{ objectPosition: pieza.posicion }}
          loading="lazy"
          decoding="async"
        />
        {promo && (
          <span className="pc-off" title="Descuento por Navidad">
            <IconoRayo />
            {pieza.descuento}
          </span>
        )}
        <span className="pc-view">Ver detalles</span>
      </button>
      <div className="pc-body">
        <h3>
          <button className="pc-name" type="button" onClick={alAbrir}>
            {pieza.nombre}
          </button>
        </h3>
        <div className="pc-foot">
          <Precio precio={pieza.precio} promo={promo} />
          <a
            className="pc-wa"
            href={mensajeWhatsApp(pieza)}
            target="_blank"
            rel="noopener"
            aria-label={`Pedir ${pieza.nombre} por WhatsApp`}
            title="Pedir por WhatsApp"
          >
            <IconoWhatsApp />
          </a>
        </div>
        {(pieza.entregaInmediata || pieza.extra) && (
          <div className="pc-meta">
            {pieza.entregaInmediata && <span className="pc-ok">● Entrega inmediata</span>}
            {pieza.entregaInmediata && pieza.extra && " · "}
            {pieza.extra && <span>{pieza.extra}</span>}
          </div>
        )}
      </div>
    </article>
  );
}

function VentanaDetalle({ pieza, promo, alCerrar }: { pieza: Pieza | null; promo: boolean; alCerrar: () => void }) {
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    if (!pieza) return;
    const alPulsarTecla = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") alCerrar();
    };
    document.addEventListener("keydown", alPulsarTecla);
    return () => document.removeEventListener("keydown", alPulsarTecla);
  }, [pieza, alCerrar]);

  const opcion = pieza?.opciones[indice];
  // Con precios por opción (Portamacetas) el bloque de precio principal queda vacío, como en la referencia.
  const precioActual = pieza && !pieza.matriz ? (opcion?.precio ?? pieza.precio) : null;

  return (
    <div
      className={`modal${pieza ? " on" : ""}`}
      id="modal"
      onClick={(evento) => {
        const destino = evento.target as HTMLElement;
        if (destino === evento.currentTarget || destino.classList.contains("mclose")) alCerrar();
      }}
    >
      <div className="mbox" role="dialog" aria-modal="true" aria-label={pieza?.nombre}>
        <button className="mclose" type="button" aria-label="Cerrar">
          ×
        </button>
        {pieza && <img id="mimg" src={opcion?.imagen ?? pieza.imagen} alt={pieza.nombre} />}
        <div className="minfo">
          <span className="pc-cat" id="mcat">
            {pieza?.etiquetaCategoria}
          </span>
          <h3 id="mname">{pieza?.nombre}</h3>
          <p id="mdesc">{pieza?.descripcion}</p>
          <ul id="mlist">
            {pieza?.detalles.map((detalle) => (
              <li key={detalle}>{detalle}</li>
            ))}
          </ul>
          <p className={`ment${pieza?.entrega.includes("inmediata") ? " ok" : ""}`} id="ment">
            {pieza?.entrega}
          </p>
          <div className="mopts" id="mopts">
            {pieza?.opciones.map((o, i) => (
              <button key={o.nombre} type="button" className={`mopt${i === indice ? " on" : ""}`} onClick={() => setIndice(i)}>
                <img alt="" src={o.imagen} />
                <span>{o.nombre}</span>
              </button>
            ))}
          </div>
          <div id="mprice" style={{ margin: "6px 0 14px" }}>
            {precioActual && <Precio precio={precioActual} promo={promo} etiqueta />}
          </div>
          <div id="mextra">
            {pieza?.matriz?.map((fila) => (
              <div className="mx" key={fila.nombre}>
                <span className="mx-n">{fila.nombre}</span>
                <Precio precio={fila} promo={promo} />
              </div>
            ))}
          </div>
          <a
            className="btn"
            id="mwa"
            href={pieza ? mensajeWhatsApp(pieza, opcion?.nombre, opcion?.precio) : undefined}
            target="_blank"
            rel="noopener"
            style={{ margin: 0 }}
          >
            Pedir por WhatsApp
          </a>
          <p className="note" style={{ marginTop: 14 }}>
            colores a tu gusto ♥
          </p>
        </div>
      </div>
    </div>
  );
}

/** Videos de "Detrás de cada pieza": no cargan hasta estar cerca de la pantalla; se pausan al salir. */
function SeccionProceso() {
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const videos = Array.from(raiz.current?.querySelectorAll<HTMLVideoElement>("video[data-auto]") ?? []);
    if (videos.length === 0) return;
    if (!("IntersectionObserver" in window)) {
      videos.forEach((video) => {
        video.preload = "auto";
        video.play().catch(() => {});
      });
      return;
    }
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          const video = entrada.target as HTMLVideoElement;
          if (entrada.isIntersecting) video.play().catch(() => {});
          else video.pause();
        });
      },
      { rootMargin: "200px 0px" },
    );
    videos.forEach((video) => observador.observe(video));
    return () => observador.disconnect();
  }, []);

  return (
    <section>
      <div className="wrap">
        <div className="process">
          <div className="eyebrow">Detrás de cada pieza</div>
          <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
            Horas de trabajo, <em>nudo a nudo.</em>
          </h2>
          <p style={{ maxWidth: 620 }}>
            Nada de esto sale de una fábrica. Cada pieza pasa por las manos de quien la teje, con hilos elegidos para
            durar.
          </p>
          <div className="process-grid" ref={raiz}>
            {PROCESO.map((item) => (
              <figure key={item.video}>
                <video
                  src={`${ASSETS}catalogo/video/${item.video}.mp4`}
                  poster={`${ASSETS}catalogo/video/${item.video}.jpg`}
                  muted
                  loop
                  playsInline
                  preload="none"
                  data-auto
                />
                <figcaption>{item.texto}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CatalogoV38() {
  const vigente = useNavidadVigente();
  const [filtro, setFiltro] = useState<Filtro>("all");
  const [abierta, setAbierta] = useState<Pieza | null>(null);
  const cerrar = () => setAbierta(null);
  const pedidoOculto = useBotonFijoOculto("footer");

  const esPromo = (pieza: Pieza) => vigente && pieza.precio.ahora !== pieza.precio.normal;
  const coincide = (pieza: Pieza) =>
    filtro === "all" ||
    pieza.categoria === filtro ||
    (filtro === "promo" && esPromo(pieza)) ||
    (filtro === "stock" && pieza.entregaInmediata);
  const visibles = PIEZAS.filter(coincide).length;
  const totalPromo = PIEZAS.filter(esPromo).length;
  const totalStock = PIEZAS.filter((pieza) => pieza.entregaInmediata).length;

  const cintaSuperior = (
    <div className="topbar xm-only" id="topbar-promo">
      🎄 <b>Descuento por Navidad:</b> hasta 50% en piezas tejidas a mano · solo hasta el 31 de diciembre ·{" "}
      <a href="#piezas" onClick={() => setFiltro("promo")}>
        Ver ofertas
      </a>
    </div>
  );

  return (
    <div className="v38-catalogo has-tabbar">
      <div className={vigente ? undefined : "promo-off"}>
        <NavegacionComun
          paginaActiva="catalogo"
          enlacesEscritorio={ENLACES_ESCRITORIO}
          barraSuperior={cintaSuperior}
          barraInferior
          terceraAccion="pedir"
        >
          <main>
            <section className="cat-intro lv-wrap">
              <div className="lv-leaves" aria-hidden="true">
                <img className="lv-l" src={`${ASSETS}home/hoja-izq.webp`} alt="" />
                <img className="lv-t" src={`${ASSETS}home/hoja-sup.webp`} alt="" />
              </div>
              <div className="wrap">
                <h1>
                  Catálogo <em>de piezas</em>
                </h1>
                <p>Elige tu pieza y pídela por WhatsApp.</p>
                <p className="ent-line">
                  Tejido a mano en Ibagué · <b>entrega inmediata</b> en piezas disponibles o en <b>10 días hábiles</b>{" "}
                  por pedido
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
                <button type="button" className={filtro === "all" ? "on" : undefined} onClick={() => setFiltro("all")}>
                  Todo ({PIEZAS.length})
                </button>
                <button
                  type="button"
                  className={`f-promo${filtro === "promo" ? " on" : ""}`}
                  onClick={() => setFiltro("promo")}
                >
                  <IconoRayo />
                  Descuento por Navidad ({totalPromo})
                </button>
                <button
                  type="button"
                  className={`f-stock${filtro === "stock" ? " on" : ""}`}
                  onClick={() => setFiltro("stock")}
                >
                  ✓ Entrega inmediata ({totalStock})
                </button>
                {FILTROS_CATEGORIA.map((f) => (
                  <button
                    key={f.clave}
                    type="button"
                    className={filtro === f.clave ? "on" : undefined}
                    onClick={() => setFiltro(f.clave)}
                  >
                    {f.texto}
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
                  {PIEZAS.map((pieza) => (
                    <TarjetaPieza
                      key={pieza.id}
                      pieza={pieza}
                      visible={coincide(pieza)}
                      promo={esPromo(pieza)}
                      alAbrir={() => setAbierta(pieza)}
                    />
                  ))}
                </div>
              </div>
            </section>

            <SeccionProceso />

            <section id="personalizados" style={{ paddingTop: 20 }}>
              <div className="wrap custom">
                <div>
                  <div className="eyebrow">Por encargo</div>
                  <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
                    ¿Tienes una idea? <em>La tejemos.</em>
                  </h2>
                  <p style={{ color: "var(--text)" }}>
                    Cuéntanos qué imaginas y lo hacemos realidad, en tus colores y a tu medida.
                  </p>
                  <ul>
                    <li>Tapices a la medida de tu pared</li>
                    <li>Bolsos en los colores de tu marca</li>
                    <li>Recordatorios para eventos y regalos corporativos</li>
                  </ul>
                  <a className="btn" href={PERSONALIZADO_HREF} target="_blank" rel="noopener">
                    Contar mi idea por WhatsApp
                  </a>
                </div>
                <img
                  src={`${ASSETS}fotos/personalizados.webp`}
                  alt="Piezas de macramé tejidas a mano: bolsos, tapices, espejo, cojín y portamateros"
                  loading="lazy"
                />
              </div>
            </section>

            <section id="aprende" style={{ paddingTop: 10 }}>
              <div className="wrap">
                <div className="section-head">
                  <div className="eyebrow">¿Prefieres tejerla tú?</div>
                  <h2>
                    Cursos y <em>talleres</em>
                  </h2>
                  <p>Aprende a hacer estas piezas desde cero: en línea a tu ritmo o en persona en Ibagué.</p>
                </div>
                <h3 className="ap-h">
                  Cursos virtuales <span className="ap-chip bf">-40% con el cupón NAVIDAD · hasta el 31 de diciembre</span>
                </h3>
                <div className="ap-grid">
                  <article className="ap-card">
                    <a className="ap-img" href={`${BASE}/escuela`}>
                      <img src={`${ASSETS}fotos/v3_1.webp`} alt="Programa principal · Escuela de Macramé" loading="lazy" />
                      <span className="pc-off ap-bf">
                        <IconoRayo />
                        -40%
                      </span>
                    </a>
                    <div className="ap-body">
                      <h3>Programa principal · Escuela de Macramé</h3>
                      <p>
                        Todos los proyectos que quieres aprender, en un solo lugar: rutas guiadas, comunidad de
                        tejedoras y acompañamiento.
                      </p>
                      <a className="ap-link" href={`${BASE}/escuela`}>
                        Explora el programa →
                      </a>
                    </div>
                  </article>
                  <article className="ap-card">
                    <a className="ap-img" href={`${BASE}/bolsos`}>
                      <img src={`${ASSETS}catalogo/curso-bolsos.webp`} alt="Curso de Bolsos" loading="lazy" />
                      <span className="pc-off ap-bf">
                        <IconoRayo />
                        -40%
                      </span>
                    </a>
                    <div className="ap-body">
                      <h3>Curso de Bolsos</h3>
                      <p>Aprende a crear bolsos artesanales con técnicas y detalles únicos.</p>
                      <a className="ap-link" href={`${BASE}/bolsos`}>
                        Ver el Curso de Bolsos →
                      </a>
                    </div>
                  </article>
                </div>
                <h3 className="ap-h" id="talleres-presenciales">
                  Talleres presenciales en Ibagué <span className="ap-chip">🎁 Precios de Navidad</span>
                </h3>
                <p className="ap-inc">Todos los talleres incluyen kit de insumos, ficha técnica del curso y snack.</p>
                <div className="ap-grid">
                  <article className="ap-card">
                    <a className="ap-img ap-fit" href={`${BASE}/#talleres`}>
                      <img
                        className="ap-bg"
                        loading="lazy"
                        src={`${ASSETS}catalogo/portacelular-taller.webp`}
                        alt=""
                        aria-hidden="true"
                      />
                      <img
                        className="ap-main"
                        src={`${ASSETS}catalogo/portacelular-taller.webp`}
                        alt="Taller Porta celular"
                        loading="lazy"
                      />
                    </a>
                    <div className="ap-body">
                      <span className="pc-cat">Nivel principiante</span>
                      <h3>Taller Porta celular</h3>
                      <p>Una tarde de 3 horas y te llevas tu porta celular terminado.</p>
                      <p className="ap-when">📅 Miércoles 9 de diciembre · 2:00 p. m. – 5:00 p. m.</p>
                      <div className="ap-price">
                        <span className="ap-pl">🎁 Precio especial · regalo de Navidad</span>
                        <b>$90.000</b>
                        <s className="pr-old">$120.000</s>
                      </div>
                      <a className="pc-wa ap-wa" href={FORMULARIO_TALLERES} target="_blank" rel="noopener">
                        Inscribirme · Porta celular
                      </a>
                    </div>
                  </article>
                  <article className="ap-card">
                    <a className="ap-img ap-fit" href={`${BASE}/#talleres`}>
                      <img
                        className="ap-bg"
                        loading="lazy"
                        src={`${ASSETS}catalogo/paris-sinforro-card-v3.webp`}
                        alt=""
                        aria-hidden="true"
                      />
                      <img
                        className="ap-main"
                        src={`${ASSETS}catalogo/paris-sinforro-card-v3.webp`}
                        alt="Taller Bolso París"
                        loading="lazy"
                      />
                    </a>
                    <div className="ap-body">
                      <span className="pc-cat">Nivel principiante</span>
                      <h3>Taller Bolso París</h3>
                      <p>Una mañana de 5 horas y te llevas tu bolso completamente terminado.</p>
                      <p className="ap-when">📅 Sábado 19 de diciembre · 8:00 a. m. – 1:00 p. m.</p>
                      <div className="ap-price">
                        <span className="ap-pl">🎁 Precio especial · regalo de Navidad</span>
                        <b>$130.000</b>
                        <s className="pr-old">$160.000</s>
                      </div>
                      <a className="pc-wa ap-wa" href={FORMULARIO_TALLERES} target="_blank" rel="noopener">
                        Inscribirme · París
                      </a>
                    </div>
                  </article>
                </div>
              </div>
            </section>

            <section id="como-pedir" className="workshops">
              <div className="wrap">
                <div className="section-head">
                  <div className="eyebrow">Cómo pedir</div>
                  <h2>
                    Tu pieza en <em>4 pasos</em>
                  </h2>
                </div>
                <div className="steps">
                  {PASOS.map((paso) => (
                    <article key={paso.titulo}>
                      <h3>{paso.titulo}</h3>
                      <p>{paso.texto}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section id="preguntas" style={{ paddingTop: 10 }}>
              <div className="wrap" style={{ maxWidth: 780 }}>
                <div className="section-head">
                  <div className="eyebrow">Preguntas frecuentes</div>
                  <h2>
                    Antes de <em>pedir</em>
                  </h2>
                </div>
                <div className="faq">
                  {PREGUNTAS.map((item) => (
                    <details key={item.pregunta}>
                      <summary>{item.pregunta}</summary>
                      <p>{item.respuesta}</p>
                    </details>
                  ))}
                </div>
              </div>
            </section>
          </main>

          <VentanaDetalle key={abierta?.id ?? "cerrada"} pieza={abierta} promo={vigente} alCerrar={cerrar} />

          <a
            className={`sticky-wa${pedidoOculto ? " sc-off" : ""}`}
            href={WHATSAPP_PEDIDO_HREF}
            target="_blank"
            rel="noopener"
          >
            <IconoWhatsApp />
            Hacer un pedido
          </a>

          <footer>
            <div className="wrap">
              El Arte que Conecta · Tejemos creatividad, calma y comunidad ♥
              <br />
              <small>Piezas hechas a mano · Pedidos por WhatsApp</small>
            </div>
          </footer>
        </NavegacionComun>
      </div>
    </div>
  );
}
