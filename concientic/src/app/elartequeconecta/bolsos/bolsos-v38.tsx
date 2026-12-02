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
const HOTMART_BOLSOS =
  "https://pay.hotmart.com/X101213757B?offDiscount=BLACKNOV50&ref=G105909650H&bid=1794569313308";
const ASSETS = "/elartequeconecta/assets/";

const ENLACES_ESCRITORIO: EnlaceEscritorio[] = [
  { href: "/elartequeconecta/escuela", texto: "Escuela" },
  { href: "/elartequeconecta/bolsos", texto: "Bolsos", activo: true },
  { href: "/elartequeconecta#talleres", texto: "Talleres" },
  { href: "/elartequeconecta/catalogo", texto: "Catálogo" },
  { href: "#preguntas", texto: "Preguntas" },
];

const PROYECTOS = [
  { imagen: "proyectos/maxibolso.webp", alt: "Proyecto Maxibolso en macramé" },
  { imagen: "proyectos/tula-verona.webp", alt: "Proyecto Tula Verona en macramé" },
  { imagen: "proyectos/maxitula.webp", alt: "Proyecto Maxitula en macramé" },
  { imagen: "proyectos/bolso-paris.webp", alt: "Proyecto Bolso París en macramé" },
  { imagen: "proyectos/bolso-bahia.webp", alt: "Proyecto Bolso Bahía en macramé" },
  { imagen: "proyectos/bolso-santorini.webp", alt: "Proyecto Bolso Santorini en macramé" },
  { imagen: "proyectos/accesorio-corazon.webp", alt: "Proyecto Accesorio Corazón en macramé" },
  { imagen: "proyectos/accesorio-infinito.webp", alt: "Proyecto Accesorio Infinito en macramé" },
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
    pregunta: "¿Necesito saber macramé?",
    respuesta:
      "Te ayuda conocer los nudos básicos. Si empiezas desde cero, la Escuela de Macramé incluye los fundamentos y también estos 8 proyectos.",
  },
  {
    pregunta: "¿Cómo uso el cupón NAVIDAD?",
    respuesta:
      "Toca el botón de pago y, en el checkout de Hotmart, escribe NAVIDAD en el campo de cupón. Obtienes 40% de descuento hasta el 31 de diciembre.",
  },
  {
    pregunta: "¿Cómo accedo a las clases?",
    respuesta:
      "Compras en Hotmart y recibes en tu correo el acceso a la plataforma. Las clases son grabadas: las ves a tu ritmo, sin horarios, desde el celular o el computador.",
  },
  { pregunta: "¿El pago es mensual?", respuesta: "No. Es un pago único." },
  {
    pregunta: "¿Incluye un kit de materiales?",
    respuesta:
      "No incluye kits ni materiales físicos. Sí encuentras la información de materiales y proveedores para conseguirlos.",
  },
  {
    pregunta: "¿Quién es El Arte que Conecta?",
    respuesta:
      "El Arte que Conecta es afiliada de la Escuela de Macramé: te asesoramos y te acompañamos a elegir tu curso, y recibimos una comisión por las compras hechas con estos enlaces, sin costo adicional para ti. El pago y el acceso a las clases se gestionan en Hotmart.",
  },
];

export function BolsosV38() {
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
    <div className="v38-bolsos">
      <div className={cuenta.finalizada ? "is-ended" : undefined}>
        <NavegacionComun paginaActiva="bolsos" enlacesEscritorio={ENLACES_ESCRITORIO} barraSuperior={cintaSuperior}>
          <main id="inicio" className="lv-wrap">
            <div className="lv-leaves" aria-hidden="true">
              <img className="lv-l" src={`${ASSETS}home/hoja-izq.webp`} alt="" />
              <img className="lv-t" src={`${ASSETS}home/hoja-sup.webp`} alt="" />
            </div>

            <div className="wrap hero">
              <div>
                <div className="eyebrow">Escuela de Macramé · Curso de Bolsos</div>
                <h1>
                  Bolsos que enamoran.
                  <br />
                  <em>Tejidos por ti.</em>
                </h1>
                <p>
                  Aprende a crear bolsos artesanales con técnicas y detalles únicos: 8 proyectos con su clase en
                  video y su ebook, para lucirlos o venderlos.
                </p>
                <BotonCompra href={HOTMART_BOLSOS} posicion="hero" />
                <a className="btn secondary" href="#proyectos">
                  Ver los 8 proyectos
                </a>
                <p className="lead-note">USD 34,80 con el cupón NAVIDAD (antes USD 58).</p>
              </div>
              <div className="photo-card">
                <img alt="Tres bolsos de macramé en maniquíes" src={`${ASSETS}fotos/v3_2.webp`} width={1000} height={750} />
              </div>
            </div>

            <section className="offer" id="precio">
              <div className="wrap">
                <div className="offer-card">
                  <div className="eyebrow promo-only">Único pago de inscripción</div>
                  <div className="eyebrow after-promo">Inscripciones abiertas</div>
                  <h2 className="promo-only">
                    40% de descuento en <em>el Curso de Bolsos</em>
                  </h2>
                  <h2 className="after-promo">
                    Inscríbete en <em>el Curso de Bolsos</em>
                  </h2>
                  <div className="when promo-only">Hasta el 31 de diciembre</div>
                  <div className="price">
                    <span className="old promo-only">USD 58</span>
                    <span className="new">
                      <span className="promo-only">USD 34,80</span>
                      <span className="after-promo">USD 58</span>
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
                  <BotonCompra href={HOTMART_BOLSOS} posicion="precio" />
                </div>
              </div>
            </section>

            <section id="proyectos">
              <div className="wrap">
                <div className="section-head">
                  <div className="eyebrow">8 proyectos</div>
                  <h2>Bolsos y accesorios que vas a tejer</h2>
                  <p>Cada proyecto con su clase en video y su ebook. La Tula Verona viene en tres partes.</p>
                </div>
                <div className="projects">
                  {PROYECTOS.map((proyecto) => (
                    <figure key={proyecto.imagen} className="project">
                      <img src={`${ASSETS}${proyecto.imagen}`} alt={proyecto.alt} loading="lazy" width={504} height={630} />
                    </figure>
                  ))}
                </div>
                <div style={{ textAlign: "center", marginTop: 28 }}>
                  <BotonCompra href={HOTMART_BOLSOS} posicion="proyectos" />
                </div>
              </div>
            </section>

            <section className="workshops">
              <div className="wrap">
                <div className="section-head">
                  <div className="eyebrow">Qué incluye</div>
                  <h2>Todo lo que necesitas para tu primer bolso</h2>
                </div>
                <div className="feat">
                  <article>
                    <div className="ic">🎥</div>
                    <h3>Clases paso a paso</h3>
                    <p>Cada bolso y accesorio explicado en video, para pausar y repetir cuando lo necesites.</p>
                  </article>
                  <article>
                    <div className="ic">📘</div>
                    <h3>Ebook de cada proyecto</h3>
                    <p>El material descargable de cada modelo para tejer con la guía a mano.</p>
                  </article>
                  <article>
                    <div className="ic">💼</div>
                    <h3>Para usar o vender</h3>
                    <p>Modelos con detalles únicos, pensados para lucirlos o convertirlos en ingresos.</p>
                  </article>
                </div>
              </div>
            </section>

            <section>
              <div className="wrap duo rev">
                <div className="duo-visual">
                  <div className="photo-card">
                    <img src={`${ASSETS}fotos/v3_4.webp`} alt="Maxibolsos tejidos en macramé" loading="lazy" />
                  </div>
                </div>
                <div>
                  <div className="eyebrow">Para quién es</div>
                  <h2>Bolsos que parecen de tienda, hechos por ti</h2>
                  <ul className="checks">
                    <li>Te encantan los bolsos artesanales y quieres tejer los tuyos.</li>
                    <li>Quieres una colección de modelos para tu emprendimiento.</li>
                    <li>Buscas proyectos con acabados profesionales: asas, flecos y detalles.</li>
                  </ul>
                  <div style={{ marginTop: 18 }}>
                    <BotonCompra href={HOTMART_BOLSOS} posicion="para-quien" />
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

            <section style={{ paddingTop: 20 }}>
              <div className="wrap">
                <div className="section-head">
                  <div className="eyebrow">¿Quieres aprender todo?</div>
                  <h2>La Escuela incluye estos 8 proyectos y muchos más</h2>
                </div>
                <div className="tiles one">
                  <article className="tile">
                    <img src={`${ASSETS}fotos/v3_1.webp`} alt="Programa principal" loading="lazy" />
                    <h3>Programa principal</h3>
                    <p>Todos los proyectos que quieres aprender, en un solo lugar.</p>
                    <a href="/elartequeconecta/escuela">Explora el programa →</a>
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
            href={HOTMART_BOLSOS}
            target="_blank"
            rel="noopener sponsored"
            data-pos="sticky"
          >
            Quiero mi 40% · USD 34,80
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
