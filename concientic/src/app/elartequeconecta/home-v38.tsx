"use client";

// La referencia V3.8 usa <img> con object-fit y clases propias; se mantiene así para reproducirla fielmente.
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { NavegacionComun, useNavidadVigente } from "./_compartido/navegacion-comun";

const ASSETS = "/elartequeconecta/assets/home/gen/";
const FORMULARIO_HREF =
  "https://docs.google.com/forms/d/e/1FAIpQLSfKp_aeGPwpa4fF2RzFAuGejDIPZDTm5svUGnof1QmB237SJw/viewform?usp=header";
const WHATSAPP_HREF =
  "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Quiero%20una%20pieza%20tejida%20por%20las%20alumnas%20de%20la%20escuela.";
// 1 de diciembre de 2026 es martes: una celda vacía antes del día 1 (semana empieza en lunes).
const CELDAS_VACIAS_INICIO = 1;
const CELDAS_VACIAS_FIN = 3;
const DIAS_DICIEMBRE = 31;

const EVENTOS_CALENDARIO: Record<number, { taller: string; color: string; titulo: string }> = {
  9: { taller: "portacelular", color: "#6b8fb5", titulo: "Porta celular · 2:00 p. m. – 5:00 p. m." },
  19: { taller: "paris-19dic", color: "#b9653f", titulo: "Bolso París · 8:00 a. m. – 1:00 p. m." },
};

const TALLERES = [
  {
    id: "t-portacelular",
    taller: "portacelular",
    ultimaSesion: "2026-12-09",
    color: "#6b8fb5",
    imagen: "b022a49b1ab9.webp",
    alt: "Porta celular tejido en macramé",
    titulo: "Porta celular",
    descripcion: "Una tarde de 3 horas y te llevas tu porta celular terminado.",
    fechaISO: "2026-12-09",
    dia: "9",
    diaSemana: "Miércoles 9 de diciembre",
    horario: "2:00 p. m. – 5:00 p. m.",
    precio: "$90.000",
    precioNormal: "$120.000",
    boton: "Inscribirme · Porta celular",
  },
  {
    id: "t-paris-19dic",
    taller: "paris-19dic",
    ultimaSesion: "2026-12-19",
    color: "#b9653f",
    imagen: "7d43f261a171.webp",
    alt: "Bolso París tejido en macramé",
    titulo: "Bolso París",
    descripcion: "Una mañana de 5 horas y te llevas tu bolso completamente terminado.",
    fechaISO: "2026-12-19",
    dia: "19",
    diaSemana: "Sábado 19 de diciembre",
    horario: "8:00 a. m. – 1:00 p. m.",
    precio: "$130.000",
    precioNormal: "$160.000",
    boton: "Inscribirme · París",
  },
];

function fechaISO(fecha: Date): string {
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");
  return `${fecha.getFullYear()}-${mes}-${dia}`;
}

function formatoTiempo(segundos: number): string {
  const total = Math.floor(segundos || 0);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

function registrarInscripcion(taller: string) {
  const ventana = window as Window & {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  };
  try {
    ventana.gtag?.("event", "generate_lead", { taller, canal: "presencial" });
  } catch {
    // La medición es opcional: un fallo no debe impedir la inscripción.
  }
  try {
    ventana.fbq?.("track", "Lead", { content_name: taller });
  } catch {
    // Igual que gtag: la medición no bloquea la navegación.
  }
}

export function HomeV38() {
  const navidadVigente = useNavidadVigente();
  const [hoy, setHoy] = useState<string | null>(null);
  const [modoTalleres, setModoTalleres] = useState<"ibague" | "fuera">("ibague");
  const [calendarioAbierto, setCalendarioAbierto] = useState(false);
  const [tarjetaResaltada, setTarjetaResaltada] = useState<string | null>(null);
  const [esMovil, setEsMovil] = useState(false);
  const [indiceCarrusel, setIndiceCarrusel] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [tiempo, setTiempo] = useState("0:00");
  const [progreso, setProgreso] = useState(0);

  const videoRef = useRef<HTMLVideoElement>(null);
  const tilesRef = useRef<HTMLDivElement>(null);

  // Fecha, modo de talleres y tamaño de pantalla: solo se leen en el navegador.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- lectura única de la fecha local al montar
    setHoy(fechaISO(new Date()));

    const ciudad = new URLSearchParams(window.location.search).get("ciudad");
    if (ciudad) {
      setModoTalleres(ciudad.toLowerCase().startsWith("ibag") ? "ibague" : "fuera");
    }

    const movil = window.matchMedia("(max-width:760px)");
    const sincronizar = () => setEsMovil(movil.matches);
    sincronizar();
    movil.addEventListener("change", sincronizar);
    return () => movil.removeEventListener("change", sincronizar);
  }, []);

  // Portada: el video se pausa fuera de pantalla y respeta prefers-reduced-motion.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.removeAttribute("autoplay");
      video.pause();
    }
    if (!("IntersectionObserver" in window)) return;
    const observador = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) {
            video.pause();
          } else if (!video.dataset.usuario) {
            video.play().catch(() => undefined);
          }
        }),
      { threshold: 0.2 },
    );
    observador.observe(video);
    return () => observador.disconnect();
  }, []);

  // Carrusel de cursos en celular: indicador de la tarjeta visible.
  useEffect(() => {
    const tiles = tilesRef.current;
    if (!esMovil || !tiles) return;
    const actualizar = () => {
      const desplazable = tiles.scrollWidth - tiles.clientWidth;
      const cantidad = tiles.querySelectorAll(".tile").length;
      setIndiceCarrusel(desplazable ? Math.round((tiles.scrollLeft / desplazable) * (cantidad - 1)) : 0);
    };
    actualizar();
    tiles.addEventListener("scroll", actualizar, { passive: true });
    return () => tiles.removeEventListener("scroll", actualizar);
  }, [esMovil]);

  // Se quita el resaltado de la tarjeta de taller después de un momento.
  useEffect(() => {
    if (!tarjetaResaltada) return;
    const temporizador = setTimeout(() => setTarjetaResaltada(null), 1800);
    return () => clearTimeout(temporizador);
  }, [tarjetaResaltada]);

  function pausarOReanudarVideo() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.dataset.usuario = "";
      video.play().catch(() => undefined);
    } else {
      video.dataset.usuario = "1";
      video.pause();
    }
  }

  function pantallaCompleta() {
    const video = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!video) return;
    if (video.requestFullscreen) video.requestFullscreen();
    else video.webkitEnterFullscreen?.();
  }

  function actualizarTiempo() {
    const video = videoRef.current;
    if (!video) return;
    setTiempo(`${formatoTiempo(video.currentTime)} / ${formatoTiempo(video.duration)}`);
    setProgreso((video.currentTime / (video.duration || 1)) * 100);
  }

  function esPasado(fecha: string): boolean {
    return hoy !== null && fecha < hoy;
  }

  const diasCalendario = Array.from({ length: DIAS_DICIEMBRE }, (_, indice) => indice + 1);

  return (
    <div className="v38-inicio">
      <NavegacionComun paginaActiva="inicio" barraInferior>
        <main id="inicio">
          {/* Portada */}
          <section className="hx" aria-label="Portada">
            <img className="hx-leaf l" src={`${ASSETS}47c1607cd30d.webp`} alt="" aria-hidden="true" />
            <img className="hx-leaf t" src={`${ASSETS}19406c8b092c.webp`} alt="" aria-hidden="true" />
            <div className="wrap hx-grid">
              <div className="hx-copy">
                <div className="eyebrow">Escuela de macramé</div>
                <div className="hx-div" aria-hidden="true">
                  <i />
                  <svg viewBox="0 0 24 24" width="26" height="26">
                    <path
                      d="M12 20.5s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.9c0 5.4-7.5 10-7.5 10Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                  </svg>
                  <i />
                </div>
                <h1>
                  Teje momentos.
                  <br />
                  <em className="hx-hl">Crea con el corazón.</em>
                </h1>
                <p>
                  Aprende macramé, desarrolla tu creatividad y transforma hilos en piezas llenas de
                  significado. A tu ritmo, desde donde estés.
                </p>
              </div>
              <div className="hx-media">
                <svg className="hx-spark" viewBox="0 0 60 50" aria-hidden="true">
                  <path
                    d="M8 30 4 10M24 22l2-20M38 26 50 8M44 40l14-8"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
                <div className="hx-frame">
                  <video
                    ref={videoRef}
                    src="/elartequeconecta/assets/catalogo/video/hero.mp4"
                    poster="/elartequeconecta/assets/catalogo/video/hero.jpg"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    aria-label="Extracto de video: piezas de macramé tejidas por nuestras alumnas"
                    onPlay={() => setPausado(false)}
                    onPause={() => setPausado(true)}
                    onTimeUpdate={actualizarTiempo}
                  />
                  <div className="hx-bar">
                    <button
                      type="button"
                      className={`hx-play${pausado ? " paused" : ""}`}
                      aria-label={pausado ? "Reproducir video" : "Pausar video"}
                      onClick={pausarOReanudarVideo}
                    >
                      <svg viewBox="0 0 24 24" width="20" height="20">
                        <path className="i-pause" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
                        <path className="i-play" d="M8 5v14l11-7z" fill="currentColor" />
                      </svg>
                    </button>
                    <span className="hx-time">{tiempo}</span>
                    <div className="hx-prog" aria-hidden="true">
                      <b style={{ width: `${progreso}%` }} />
                    </div>
                    <button type="button" className="hx-fs" aria-label="Ver en pantalla completa" onClick={pantallaCompleta}>
                      <svg viewBox="0 0 24 24" width="18" height="18">
                        <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Cursos */}
          <section id="escuela">
            <div className="wrap">
              <div className="section-head">
                <div className="eyebrow">Aprende y crea</div>
                <h2>Un universo de hilos y posibilidades</h2>
                <p>Encuentra inspiración, formación y proyectos para acompañar tu camino creativo.</p>
              </div>
              <div className="tiles" ref={tilesRef}>
                <article className="tile">
                  <img
                    loading="lazy"
                    decoding="async"
                    alt="Programa principal de aprendizaje de macramé"
                    src={`${ASSETS}054379b500a9.webp`}
                  />
                  <span className="xm-off xm-only">-40%</span>
                  <h3>Programa principal</h3>
                  <p>Todos los proyectos que quieres aprender, en un solo lugar.</p>
                  <a href="/elartequeconecta/escuela">Explora el programa →</a>
                </article>
                <article className="tile">
                  <img loading="lazy" decoding="async" alt="Curso de bolsos de macramé" src={`${ASSETS}414ad9a9c372.webp`} />
                  <span className="xm-off xm-only">-40%</span>
                  <h3>Curso de Bolsos</h3>
                  <p>Aprende a crear bolsos artesanales con técnicas y detalles únicos.</p>
                  <a href="/elartequeconecta/bolsos">Ver el Curso de Bolsos →</a>
                </article>
              </div>
              {esMovil && (
                <div className="m-dots">
                  {[0, 1].map((indice) => (
                    <i key={indice} className={indice === indiceCarrusel ? "on" : undefined} />
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Talleres presenciales */}
          <section className="workshops" id="talleres" data-mode={modoTalleres}>
            <div className="wrap">
              <div className="section-head">
                <div className="eyebrow">
                  Talleres presenciales · Ibagué{" "}
                  <span className="xm-only" style={{ color: "#b3202c" }}>
                    · 🎁 Precios de Navidad
                  </span>
                </div>
                <h2>Aprende en persona, nudo a nudo.</h2>
                <p>
                  Grupos pequeños, guía paso a paso y tu proyecto terminado al final. Elige la fecha que
                  mejor te quede y aparta tu cupo.
                </p>
              </div>

              <div className="pw-teaser">
                <p>
                  <strong>Talleres presenciales en Ibagué.</strong> Si vives en Ibagué o vas a estar allí en
                  diciembre, mira la agenda y aparta tu cupo.
                </p>
                <button type="button" className="btn secondary" onClick={() => setModoTalleres("ibague")}>
                  Ver agenda de Ibagué
                </button>
              </div>

              <div className="pw-full">
                <ul className="pw-perks">
                  <li>Kit de insumos incluido</li>
                  <li>Ficha técnica del curso</li>
                  <li>Snack para compartir</li>
                  <li>Acompañamiento paso a paso</li>
                </ul>

                <div className="pw-layout">
                  <button
                    type="button"
                    className="pw-caltoggle"
                    aria-expanded={calendarioAbierto}
                    onClick={() => setCalendarioAbierto(!calendarioAbierto)}
                  >
                    📅 Ver calendario de talleres <span>⌄</span>
                  </button>
                  <aside
                    className={`pw-cal${calendarioAbierto ? " m-show" : ""}`}
                    aria-label="Calendario de talleres presenciales"
                  >
                    <div className="pw-cal-head">
                      <span className="eyebrow">Calendario</span>
                      <h3>Agenda de diciembre</h3>
                    </div>
                    <div className="pw-month">
                      <div className="pw-mname">Diciembre 2026</div>
                      <div className="pw-grid">
                        {["LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB", "DOM"].map((dia) => (
                          <span key={dia} className="pw-wd">
                            {dia}
                          </span>
                        ))}
                        {Array.from({ length: CELDAS_VACIAS_INICIO }, (_, i) => (
                          <span key={`ini-${i}`} className="pw-d out" />
                        ))}
                        {diasCalendario.map((dia) => {
                          const fecha = `2026-12-${String(dia).padStart(2, "0")}`;
                          const pasado = esPasado(fecha) ? " past" : "";
                          const evento = EVENTOS_CALENDARIO[dia];
                          if (!evento) {
                            return (
                              <span key={dia} className={`pw-d${pasado}`} data-date={fecha}>
                                {dia}
                              </span>
                            );
                          }
                          return (
                            <a
                              key={dia}
                              className={`pw-d ev${pasado}`}
                              href={`#t-${evento.taller}`}
                              data-date={fecha}
                              style={{ "--c": evento.color } as CSSProperties}
                              title={evento.titulo}
                              aria-label={`${dia} de diciembre: ${evento.titulo}`}
                              onClick={() => {
                                const tarjeta = TALLERES.find((taller) => taller.taller === evento.taller);
                                if (tarjeta && !esPasado(tarjeta.ultimaSesion)) {
                                  setTarjetaResaltada(tarjeta.id);
                                }
                              }}
                            >
                              {dia}
                            </a>
                          );
                        })}
                        {Array.from({ length: CELDAS_VACIAS_FIN }, (_, i) => (
                          <span key={`fin-${i}`} className="pw-d out" />
                        ))}
                      </div>
                    </div>
                    <ul className="pw-legend">
                      <li>
                        <i style={{ "--c": "#6b8fb5" } as CSSProperties} />
                        Porta celular · principiante
                      </li>
                      <li>
                        <i style={{ "--c": "#b9653f" } as CSSProperties} />
                        Bolso París · principiante
                      </li>
                    </ul>
                  </aside>

                  <div className="pw-list">
                    {TALLERES.filter((taller) => !esPasado(taller.ultimaSesion)).map((taller) => (
                      <article
                        key={taller.id}
                        id={taller.id}
                        className={`pw-card${tarjetaResaltada === taller.id ? " flash" : ""}`}
                        style={{ "--c": taller.color } as CSSProperties}
                      >
                        <div className="pw-art">
                          <img className="pw-bg" alt="" aria-hidden="true" src={`${ASSETS}${taller.imagen}`} loading="lazy" />
                          <img className="pw-main" alt={taller.alt} src={`${ASSETS}${taller.imagen}`} loading="lazy" />
                          <span className="pw-badge open">Cupos limitados</span>
                        </div>
                        <div className="pw-body">
                          <span className="pill">Nivel principiante</span>
                          <h3>{taller.titulo}</h3>
                          <p>{taller.descripcion}</p>
                          <ul className="pw-ses">
                            <li className={esPasado(taller.fechaISO) ? "past" : undefined} data-date={taller.fechaISO}>
                              <span className="pw-date" style={{ "--c": taller.color } as CSSProperties}>
                                <b>{taller.dia}</b>dic
                              </span>
                              <span>
                                <strong>{taller.diaSemana}</strong>
                                <br />
                                {taller.horario}
                              </span>
                            </li>
                          </ul>
                          <div className="pw-foot">
                            <div className="pw-price">
                              <span className="pw-gift">🎁 Precio especial · regalo de Navidad</span>
                              <b>
                                {taller.precio} <s className="pw-old">{taller.precioNormal}</s>
                              </b>
                              <small>por persona</small>
                            </div>
                            <a
                              className="btn"
                              href={FORMULARIO_HREF}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-taller={taller.taller}
                              onClick={() => registrarInscripcion(taller.taller)}
                            >
                              {taller.boton}
                            </a>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>

                <ol className="pw-steps">
                  <li>
                    <b>1</b>
                    <span>
                      <strong>Llena el formulario</strong> con tus datos y la fecha que elegiste.
                    </span>
                  </li>
                  <li>
                    <b>2</b>
                    <span>
                      <strong>Te contactamos</strong> para confirmar tu cupo y darte la dirección del taller en
                      Ibagué.
                    </span>
                  </li>
                  <li>
                    <b>3</b>
                    <span>
                      <strong>Paga con el código QR</strong> y envía tu comprobante por WhatsApp.
                    </span>
                  </li>
                </ol>
                <div className="pw-cta">
                  <a
                    className="btn"
                    href={FORMULARIO_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-taller="general"
                    onClick={() => registrarInscripcion("general")}
                  >
                    Ir al formulario de inscripción
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Catálogo (resumen) */}
          <section id="catalogo" className="cpromo">
            <div className="wrap cp-grid">
              <div className="cp-mosaic">
                <figure>
                  <img
                    src={`${ASSETS}14b20c897d8e.webp`}
                    alt="Bolsos París en macramé tejido a mano por alumnas de la escuela"
                    loading="lazy"
                  />
                  <figcaption>Bolsos París</figcaption>
                </figure>
                <figure>
                  <img
                    src={`${ASSETS}50d9eded294d.webp`}
                    alt="Bolso Santorini en macramé tejido a mano por alumnas de la escuela"
                    loading="lazy"
                  />
                  <figcaption>Bolso Santorini</figcaption>
                </figure>
                <figure>
                  <img
                    src={`${ASSETS}ca29a5c71489.webp`}
                    alt="Portamacetas en macramé tejido a mano por alumnas de la escuela"
                    loading="lazy"
                  />
                  <figcaption>Portamacetas</figcaption>
                </figure>
              </div>
              <div className="cp-text">
                <div className="eyebrow">Catálogo · hecho a mano en Ibagué</div>
                <h2>
                  Cada pieza la tejió <em>una alumna de nuestra escuela</em>
                </h2>
                <p>
                  Bolsos y piezas tejidas a mano por la comunidad de la Escuela de Macramé en Ibagué.{" "}
                  <b>Con tu compra apoyas el talento de tejedoras locales.</b>
                </p>
                {navidadVigente && (
                  <p className="cp-promo">
                    🎄 <b>Descuento por Navidad:</b> precios especiales hasta el 31 de diciembre
                  </p>
                )}
                <div className="cp-cta">
                  <a className="btn" href="/elartequeconecta/catalogo">
                    Ver el catálogo
                  </a>
                  <a className="btn secondary" href={WHATSAPP_HREF} target="_blank" rel="noopener">
                    Pedir por WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Comunidad */}
          <section id="comunidad">
            <div className="wrap">
              <div className="community-grid cm-one">
                <div className="cta community-copy">
                  <div className="eyebrow">Hilos que nos unen</div>
                  <h2>Tu creatividad merece un espacio.</h2>
                  <div className="community-visual">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={`${ASSETS}437ade492a42.webp`}
                      alt="Ilustración de la comunidad El Arte que Conecta"
                    />
                  </div>
                  <p>Aprende, comparte y crea junto a nuestra comunidad.</p>
                  <a className="btn" href="/elartequeconecta/escuela">
                    Únete a la comunidad
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer>
          <div className="wrap">El Arte que Conecta · Tejemos creatividad, calma y comunidad ♥</div>
        </footer>
      </NavegacionComun>
    </div>
  );
}
