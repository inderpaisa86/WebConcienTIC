"use client";

// La referencia V3.8 usa <img> con object-fit y clases propias; se mantiene así para reproducirla fielmente.
/* eslint-disable @next/next/no-img-element */
import { NavegacionComun, type EnlaceEscritorio } from "../_compartido/navegacion-comun";
import {
  BotonCompra,
  CODIGO_CUPON,
  TEXTO_AFILIACION,
  useBotonFijoOculto,
  useCopiarCupon,
  useCuentaRegresiva,
} from "../_compartido/oferta-curso";

// Enlace de pago exacto de la referencia. No editar ni quitar parámetros (BLACKNOV50 forma parte del enlace).
const HOTMART_ESCUELA =
  "https://pay.hotmart.com/U103888524O?checkoutMode=6&offDiscount=BLACKNOV50&ref=Q105909603A&bid=1794569282647";
const ASSETS = "/elartequeconecta/assets/";

const ENLACES_ESCRITORIO: EnlaceEscritorio[] = [
  { href: "/elartequeconecta/escuela", texto: "Escuela", activo: true },
  { href: "/elartequeconecta/bolsos", texto: "Bolsos" },
  { href: "/elartequeconecta#talleres", texto: "Talleres" },
  { href: "/elartequeconecta/catalogo", texto: "Catálogo" },
  { href: "#preguntas", texto: "Preguntas" },
];

type Proyecto = { imagen: string; alt: string; nombre: string };

const NIVELES: {
  id: string;
  numero: string;
  titulo: string;
  subtitulo: string;
  descripcion: string;
  etiqueta: string;
  proyectos: Proyecto[];
}[] = [
  {
    id: "nivel1",
    numero: "Nivel 1",
    titulo: "Principiante",
    subtitulo: "Aprende los nudos básicos",
    descripcion: "Tus primeras piezas, mientras dominas los nudos base y el cálculo de hilos.",
    etiqueta: "Proyectos del nivel Principiante",
    proyectos: [
      { imagen: "fotos/p-accesorio-corazon.webp", alt: "Proyecto Llavero en macramé", nombre: "Llavero" },
      { imagen: "fotos/portamacetas.webp", alt: "Proyecto Portamacetas en macramé", nombre: "Portamacetas" },
      { imagen: "fotos/tapiz-chakras.webp", alt: "Proyecto Tapiz de chakras en macramé", nombre: "Tapiz de chakras" },
      { imagen: "fotos/strap.webp", alt: "Proyecto Strap en macramé", nombre: "Strap" },
    ],
  },
  {
    id: "nivel2",
    numero: "Nivel 2",
    titulo: "Intermedio",
    subtitulo: "Crea proyectos más elaborados",
    descripcion: "Combina técnicas y da forma a piezas para tu casa y tu día a día.",
    etiqueta: "Proyectos del nivel Intermedio",
    proyectos: [
      { imagen: "fotos/p-cojin.webp", alt: "Proyecto Cojín en macramé", nombre: "Cojín" },
      { imagen: "fotos/p-bolso-paris.webp", alt: "Proyecto Bolso París en macramé", nombre: "Bolso París" },
      { imagen: "fotos/tapiz-hojas.webp", alt: "Proyecto Tapiz de hojas en macramé", nombre: "Tapiz de hojas" },
      { imagen: "fotos/p-bolso-bahia.webp", alt: "Proyecto Bolso Bahía en macramé", nombre: "Bolso Bahía" },
    ],
  },
  {
    id: "nivel3",
    numero: "Nivel 3",
    titulo: "Avanzado",
    subtitulo: "Decora tu hogar con estilo",
    descripcion: "Proyectos protagonistas, con estructura, volumen y acabados profesionales.",
    etiqueta: "Proyectos del nivel Avanzado",
    proyectos: [
      { imagen: "fotos/espejo.webp", alt: "Proyecto Espejo en macramé", nombre: "Espejo" },
      { imagen: "fotos/embarrilado.webp", alt: "Proyecto Embarrilado en macramé", nombre: "Embarrilado" },
      { imagen: "fotos/v3_6.webp", alt: "Proyecto Tapiz Prana en macramé", nombre: "Tapiz Prana" },
      { imagen: "fotos/p-tula-verona.webp", alt: "Proyecto Tula Verona en macramé", nombre: "Tula Verona" },
      { imagen: "fotos/p-maxibolso.webp", alt: "Proyecto Maxibolso en macramé", nombre: "Maxibolso" },
      { imagen: "fotos/hombreras.webp", alt: "Proyecto Hombreras en macramé", nombre: "Hombreras" },
    ],
  },
];

const TEMARIO: { titulo: string; items: string[]; abierto?: boolean }[] = [
  { titulo: "Bienvenida", items: ["Bienvenida a la Escuela de Macramé"], abierto: true },
  {
    titulo: "Tipos de hilos y cuerdas",
    items: ["Clase: ¿Con qué se teje? Descubre los hilos", "Ebook de materiales de macramé", "Ebook con lista de proveedores"],
  },
  {
    titulo: "Nudos básicos",
    items: [
      "Nudo alondra y sus variaciones (invertido, horizontal y vertical)",
      "Nudo festón: básico, en diagonal y con guía externa",
      "Nudo plano o cuadrado, y plano deslizado",
      "Nudo espiral o tornillo",
      "Nudos decorativos 1 y 2",
    ],
  },
  { titulo: "Cálculo de hilos", items: ["Clase: domina el cálculo de hilos en macramé", "Planilla de medidas", "Bitácora de macramé"] },
  { titulo: "Costos y finanzas", items: ["Clase de costos para macramé", "Calculadora de costos para macramé"] },
  {
    titulo: "Clases prácticas",
    items: ["Cada proyecto incluye su clase en video y su ebook o ficha técnica descargable"],
  },
];

const CONFIANZA = [
  { icono: "🛡️", titulo: "Garantía de 7 días", detalle: "Si no es para ti, te devuelven tu dinero" },
  { icono: "🎥", titulo: "Clases grabadas", detalle: "Para ver y repetir cuando quieras" },
  { icono: "♾️", titulo: "Acceso de por vida", detalle: "Vuelve a las clases cuando lo necesites" },
  { icono: "💳", titulo: "Pago único", detalle: "Sin mensualidades ni cobros extra" },
  { icono: "🌎", titulo: "Desde cualquier país", detalle: "Solo necesitas conexión a internet" },
];

const TESTIMONIOS = [
  { imagen: "testimonios/chat-velisa-maestra.webp", texto: "Velisa comparte su tapiz terminado" },
  { imagen: "testimonios/chat-paris-vendido.webp", texto: "Terminó su Bolso París y lo vendió" },
  { imagen: "testimonios/chat-velisa-calculadora.webp", texto: "Sobre la calculadora de costos" },
  { imagen: "testimonios/chat-angelica-termine.webp", texto: "Angélica terminó su bolso" },
  { imagen: "testimonios/chat-adaly-straps.webp", texto: "Adaly ya vende sus straps" },
  { imagen: "testimonios/chat-mocaronico-enamoro.webp", texto: "“Cada día me enamoro más de los proyectos”" },
  { imagen: "testimonios/chat-alexa-proceso.webp", texto: "“Me encanta el proceso”" },
  { imagen: "testimonios/chat-luz-tapiz.webp", texto: "Luz Ángela avanza en su tapiz" },
];

const PREGUNTAS = [
  {
    pregunta: "¿Necesito experiencia previa?",
    respuesta:
      "No. Todo está pensado para empezar desde cero: el nivel principiante parte de los nudos básicos, los materiales y el cálculo de hilos.",
  },
  {
    pregunta: "¿Las clases tienen horarios?",
    respuesta: "No. Las clases están grabadas y disponibles 24/7, para que las veas y repitas cuando quieras.",
  },
  {
    pregunta: "¿Desde qué país puedo acceder?",
    respuesta: "Desde cualquier país, con conexión a internet y un celular, tableta o computador.",
  },
  {
    pregunta: "¿Qué pasa si tengo dudas?",
    respuesta: "Puedes escribir tus preguntas en la plataforma o en la comunidad privada de tejedoras.",
  },
  {
    pregunta: "¿Los materiales están incluidos?",
    respuesta:
      "No. La escuela te comparte la lista de materiales y enlaces para comprarlos. En Colombia existe un kit de materiales con costo adicional.",
  },
  {
    pregunta: "¿Cómo accedo después de pagar?",
    respuesta:
      "Recibes el acceso por correo electrónico y entras a la escuela en Hotmart Club. El acceso es de por vida.",
  },
  {
    pregunta: "¿Y si no es para mí?",
    respuesta:
      "Tienes 7 días de garantía: si la escuela no es lo que esperabas, solicitas la devolución de tu dinero en Hotmart.",
  },
  {
    pregunta: "¿Quién es El Arte que Conecta?",
    respuesta:
      "El Arte que Conecta es afiliada de la Escuela de Macramé: te asesoramos y te acompañamos a elegir tu curso, y recibimos una comisión por las compras hechas con estos enlaces, sin costo adicional para ti.",
  },
];

// Desplaza un carrusel por id: avanza o retrocede el 80 % de su ancho visible.
function desplazarCarrusel(id: string, direccion: -1 | 1) {
  const carrusel = document.getElementById(id);
  carrusel?.scrollBy({ left: (carrusel.clientWidth * 0.8 * direccion), behavior: "smooth" });
}

export function EscuelaV38() {
  const cuenta = useCuentaRegresiva();
  const { copiado, copiarCupon } = useCopiarCupon();
  const ctaOculto = useBotonFijoOculto('a[href*="hotmart.com"]:not(.sticky-cta), #precio');

  const cintaSuperior = (
    <div className="ribbon promo-only">
      🎄 <b>Navidad:</b> 40% con el cupón <b>NAVIDAD</b> · hasta el 31 de diciembre ·{" "}
      <a href="#precio">Ver precio</a>
    </div>
  );

  return (
    <div className="v38-escuela">
      <div className={cuenta.finalizada ? "is-ended" : undefined}>
        <NavegacionComun paginaActiva="escuela" enlacesEscritorio={ENLACES_ESCRITORIO} barraSuperior={cintaSuperior}>
          <main id="inicio" className="lv-wrap">
            <div className="lv-leaves" aria-hidden="true">
              <img className="lv-l" src={`${ASSETS}home/hoja-izq.webp`} alt="" />
              <img className="lv-t" src={`${ASSETS}home/hoja-sup.webp`} alt="" />
            </div>

            <div className="wrap hero">
              <div>
                <div className="eyebrow">Escuela de Macramé · Aprende y emprende</div>
                <h1>
                  Aprende macramé paso a paso para
                  <br />
                  <em>decorar, vender o emprender.</em>
                </h1>
                <p>
                  A tu ritmo, con acompañamiento y proyectos que sí se terminan. Clases grabadas, comunidad de
                  tejedoras y acceso de por vida con un pago único.
                </p>
                <BotonCompra href={HOTMART_ESCUELA} posicion="hero" />
                <a className="btn secondary" href="#aprende">
                  Ver qué vas a aprender
                </a>
                <p className="lead-note">USD 58,20 con el cupón NAVIDAD (antes USD 97).</p>
              </div>
              <div className="photo-card">
                <img
                  alt="Janeth Flórez, instructora de la Escuela de Macramé, con sus piezas"
                  src={`${ASSETS}fotos/v3_1.webp`}
                  width={1000}
                  height={750}
                />
              </div>
            </div>

            <section className="trust">
              <div className="wrap trust-row">
                {CONFIANZA.map((item) => (
                  <div key={item.titulo} className="tr-i">
                    <span className="tr-ic">{item.icono}</span>
                    <b>{item.titulo}</b>
                    <small>{item.detalle}</small>
                  </div>
                ))}
              </div>
            </section>

            <section id="aprende">
              <div className="wrap">
                <div className="section-head">
                  <div className="eyebrow">Todo lo que puedes aprender en la escuela</div>
                  <h2>
                    Tres niveles, <em>un mismo camino</em>
                  </h2>
                  <p>Proyectos paso a paso, rutas de aprendizaje y herramientas para avanzar a tu propio ritmo.</p>
                </div>
                <div className="levels">
                  {NIVELES.map((nivel) => (
                    <article key={nivel.id} className="level">
                      <div className="level-head">
                        <span className="level-num">{nivel.numero}</span>
                        <div>
                          <h3>
                            {nivel.titulo} · <em>{nivel.subtitulo}</em>
                          </h3>
                          <p>{nivel.descripcion}</p>
                        </div>
                        <div className="arrows">
                          <button
                            type="button"
                            className="arrow"
                            aria-label="Anterior"
                            onClick={() => desplazarCarrusel(nivel.id, -1)}
                          >
                            ‹
                          </button>
                          <button
                            type="button"
                            className="arrow"
                            aria-label="Siguiente"
                            onClick={() => desplazarCarrusel(nivel.id, 1)}
                          >
                            ›
                          </button>
                        </div>
                      </div>
                      <div className="carousel" id={nivel.id} tabIndex={0} aria-label={nivel.etiqueta}>
                        {nivel.proyectos.map((proyecto) => (
                          <figure key={proyecto.imagen} className="slide">
                            <img src={`${ASSETS}${proyecto.imagen}`} alt={proyecto.alt} loading="lazy" />
                            <figcaption>{proyecto.nombre}</figcaption>
                          </figure>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
                <details className="fundamentos">
                  <summary>Ver el temario de fundamentos: hilos, nudos, medidas y costos</summary>
                  <div className="syllabus">
                    {TEMARIO.map((tema) => (
                      <details key={tema.titulo} open={tema.abierto}>
                        <summary>{tema.titulo}</summary>
                        <ul>
                          {tema.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </details>
                    ))}
                  </div>
                </details>
              </div>
            </section>

            <section className="offer" id="precio">
              <div className="wrap">
                <div className="offer-card">
                  <div className="eyebrow promo-only">Único pago de inscripción</div>
                  <div className="eyebrow after-promo">Inscripciones abiertas</div>
                  <h2 className="promo-only">
                    40% de descuento en <em>la Escuela de Macramé</em>
                  </h2>
                  <h2 className="after-promo">
                    Inscríbete en <em>la Escuela de Macramé</em>
                  </h2>
                  <div className="when promo-only">Hasta el 31 de diciembre</div>
                  <div className="price">
                    <span className="old promo-only">USD 97</span>
                    <span className="new">
                      <span className="promo-only">USD 58,20</span>
                      <span className="after-promo">USD 97</span>
                    </span>
                    <span className="tag promo-only">-40%</span>
                  </div>
                  <div className="coupon promo-only">
                    <div>
                      <small>Escríbelo al pagar en Hotmart</small>
                      <span className="code" id="cupon">
                        {CODIGO_CUPON}
                      </span>
                    </div>
                    <button className="copy" type="button" onClick={copiarCupon}>
                      {copiado ? "¡Copiado!" : "Copiar cupón"}
                    </button>
                  </div>
                  <div className="countdown promo-only" aria-label="Tiempo restante de la oferta">
                    Termina en{" "}
                    <span className="u">
                      <b>{cuenta.d}</b>días
                    </span>
                    <span className="u">
                      <b>{cuenta.h}</b>h
                    </span>
                    <span className="u">
                      <b>{cuenta.m}</b>min
                    </span>
                    <span className="u">
                      <b>{cuenta.s}</b>s
                    </span>
                  </div>
                  <BotonCompra href={HOTMART_ESCUELA} posicion="precio" />
                </div>
              </div>
            </section>

            <section id="incluye" className="offer" style={{ paddingTop: 0 }}>
              <div className="wrap">
                <div className="include-card">
                  <div>
                    <div className="eyebrow">Tu inscripción incluye</div>
                    <h2>Acceso de por vida al contenido completo</h2>
                    <ul className="checks two-col">
                      <li>Video tutoriales paso a paso</li>
                      <li>Acceso a la comunidad privada</li>
                      <li>6 bonos exclusivos</li>
                      <li>Un proyecto nuevo cada mes</li>
                      <li>Certificados de participación</li>
                      <li>Acceso desde cualquier país</li>
                    </ul>
                  </div>
                  <div className="guarantee">
                    <b>7</b>
                    <div>
                      <strong>Días de garantía</strong>
                      <p>
                        Si sientes que la escuela no es para ti, solicitas la devolución de tu dinero dentro de los
                        primeros 7 días.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section id="testimonios">
              <div className="wrap">
                <div className="section-head">
                  <div className="eyebrow">Testimonios</div>
                  <h2>Lo que dicen las alumnas</h2>
                  <p>Capturas reales del chat de la Comunidad de Tejedoras de la Escuela de Macramé.</p>
                </div>
                <div className="testi chat">
                  {TESTIMONIOS.map((testimonio) => (
                    <figure key={testimonio.imagen}>
                      <img
                        src={`${ASSETS}${testimonio.imagen}`}
                        alt={`Captura del chat de la comunidad: ${testimonio.texto}`}
                        loading="lazy"
                      />
                      <figcaption>{testimonio.texto}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </section>

            <section id="como-funciona" className="workshops">
              <div className="wrap">
                <div className="section-head">
                  <div className="eyebrow">¿Cómo funciona?</div>
                  <h2>
                    Del “no sé por dónde empezar” a <em>tu primera pieza</em>
                  </h2>
                </div>
                <div className="journey">
                  <article>
                    <span className="step">Antes de entrar</span>
                    <h3>Quieres crear, pero no sabes por dónde empezar</h3>
                    <ul className="checks">
                      <li>Ves piezas en redes y sientes que son difíciles.</li>
                      <li>No tienes un espacio creativo propio.</li>
                      <li>No sabes qué materiales comprar.</li>
                    </ul>
                  </article>
                  <article>
                    <span className="step">Dentro de la escuela</span>
                    <h3>Aprendes a tu ritmo y acompañada</h3>
                    <ul className="checks">
                      <li>Paso a paso, sin presión ni horarios.</li>
                      <li>Un proyecto nuevo cada mes.</li>
                      <li>Una comunidad de más de 300 mujeres que tejen contigo.</li>
                    </ul>
                  </article>
                  <article>
                    <span className="step">Lo que lograrás</span>
                    <h3>Piezas hermosas, calma real, ingresos posibles</h3>
                    <ul className="checks">
                      <li>Crear piezas únicas para tu hogar.</li>
                      <li>Un espacio de calma solo para ti.</li>
                      <li>Si lo deseas, convertir tu talento en ingresos.</li>
                    </ul>
                  </article>
                </div>
                <div style={{ textAlign: "center", marginTop: 30 }}>
                  <BotonCompra href={HOTMART_ESCUELA} posicion="como-funciona" />
                </div>
              </div>
            </section>

            <section id="bonos">
              <div className="wrap">
                <div className="section-head">
                  <div className="eyebrow">Bonos de regalo</div>
                  <h2>
                    6 bonos para que <em>no empieces sola</em>
                  </h2>
                  <p>
                    Herramientas que te facilitan todo el proceso, desde elegir materiales hasta ponerle precio a tus
                    piezas.
                  </p>
                </div>
                <div className="feat">
                  <article>
                    <div className="ic">📘</div>
                    <h3>E-book de materiales</h3>
                    <p>Conoce los hilos y cuerdas, y cuál usar en cada proyecto.</p>
                  </article>
                  <article>
                    <div className="ic">🧾</div>
                    <h3>Lista de materiales y proveedores</h3>
                    <p>Dónde conseguir lo que necesitas para empezar.</p>
                  </article>
                  <article>
                    <div className="ic">📏</div>
                    <h3>Masterclass de medidas</h3>
                    <p>Domina el cálculo de hilos para no quedarte corta ni desperdiciar.</p>
                  </article>
                  <article>
                    <div className="ic">🧮</div>
                    <h3>Calculadora de costos</h3>
                    <p>Ponle un precio justo a cada pieza si decides vender.</p>
                  </article>
                  <article>
                    <div className="ic">📓</div>
                    <h3>Bitácora de macramé</h3>
                    <p>Organiza tus proyectos, medidas e ideas.</p>
                  </article>
                  <article>
                    <div className="ic">🤝</div>
                    <h3>Acceso a la comunidad</h3>
                    <p>Un espacio de tejedoras para preguntar, compartir y celebrar.</p>
                  </article>
                </div>
                <div style={{ textAlign: "center", marginTop: 28 }}>
                  <BotonCompra href={HOTMART_ESCUELA} posicion="bonos" />
                </div>
              </div>
            </section>

            <section id="preguntas" className="workshops">
              <div className="wrap">
                <div className="section-head">
                  <div className="eyebrow">Preguntas frecuentes</div>
                  <h2>Antes de empezar</h2>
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

            <section id="instructora">
              <div className="wrap duo">
                <div className="duo-visual">
                  <div className="photo-card">
                    <img src={`${ASSETS}fotos/instructora.webp`} alt="Janeth Flórez, instructora de la Escuela de Macramé" loading="lazy" />
                  </div>
                </div>
                <div>
                  <div className="eyebrow">Conoce a tu instructora</div>
                  <h2>
                    Janeth <em>Flórez</em>
                  </h2>
                  <p style={{ color: "var(--text)" }}>
                    Artista textil con más de 7 años dedicada al macramé. Ha acompañado a cientos de mujeres a
                    descubrir en este arte una forma de calma, creatividad y conexión.
                  </p>
                  <p style={{ color: "var(--text)" }}>
                    En la Escuela de Macramé enseña cada nudo con paciencia y claridad, para que cada proyecto que
                    empieces llegue a su final.
                  </p>
                </div>
              </div>
            </section>

            <section id="comunidad" style={{ paddingTop: 0 }}>
              <div className="wrap">
                <div style={{ maxWidth: 760, margin: "0 auto" }}>
                  <div className="cta">
                    <div className="eyebrow">Hilos que nos unen</div>
                    <h2>Tu creatividad merece un espacio.</h2>
                    <p>Aprende, comparte y crea junto a una comunidad de tejedoras.</p>
                    <BotonCompra href={HOTMART_ESCUELA} posicion="final" />
                    <p className="fine" style={{ fontSize: ".85rem", color: "var(--taupe)", marginTop: 12 }}>
                      Pago único · Acceso de por vida · Garantía de 7 días
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section style={{ paddingTop: 0 }}>
              <div className="wrap">
                <div className="section-head">
                  <div className="eyebrow">¿Prefieres empezar por un curso?</div>
                </div>
                <div className="tiles one">
                  <article className="tile">
                    <img src={`${ASSETS}fotos/v3_2.webp`} alt="Curso de Bolsos" loading="lazy" />
                    <h3>Curso de Bolsos</h3>
                    <p>Aprende a crear bolsos artesanales con técnicas y detalles únicos.</p>
                    <a href="/elartequeconecta/bolsos">Ver el Curso de Bolsos →</a>
                  </article>
                </div>
              </div>
            </section>

            <section style={{ paddingTop: 20 }}>
              <div className="wrap">
                <p className="disclosure" style={{ textAlign: "center" }}>
                  {TEXTO_AFILIACION}
                </p>
              </div>
            </section>
          </main>

          <a
            className={`btn sticky-cta${ctaOculto ? " sc-off" : ""}`}
            href={HOTMART_ESCUELA}
            target="_blank"
            rel="noopener sponsored"
            data-pos="sticky"
          >
            Quiero mi 40% · USD 58,20
          </a>

          <footer>
            <div className="wrap">
              El Arte que Conecta · Tejemos creatividad, calma y comunidad ♥
              <br />
              <small>Afiliada de la Escuela de Macramé · Pagos procesados por Hotmart</small>
            </div>
          </footer>
        </NavegacionComun>
      </div>
    </div>
  );
}
