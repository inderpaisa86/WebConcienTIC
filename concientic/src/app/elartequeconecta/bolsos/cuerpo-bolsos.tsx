/**
 * Marcado de la landing del Curso de Bolsos, convertido desde base64.
 * PaginaCurso lo renderiza dentro de div.eac-curso.
 */
const HOTMART_URL = "https://go.hotmart.com/G105909650H?ap=3bd1";

export function CuerpoBolsos() {
  return (
    <>
      {"\n"}
      <div className="ribbon promo-only">
        <span className="heart">♥</span> Descuento por Navidad: 30% hasta el 31 de diciembre{" "}
        <span className="heart">♥</span>
      </div>
      {"\n"}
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
            <a href="https://www.concientic.com/elartequeconecta/escuela">Escuela</a>
            <a
              href="https://www.concientic.com/elartequeconecta/bolsos"
              className="active"
              aria-current="page"
            >
              Bolsos
            </a>
            <a href="https://www.concientic.com/elartequeconecta/navidad">Navidad Mágica</a>
            <a href="https://www.concientic.com/elartequeconecta#talleres">Talleres</a>
            <a href="#preguntas">Preguntas</a>
          </nav>
        </div>
      </header>
      {"\n"}
      <main id="inicio">
        <div className="wrap hero">
          <div>
            {"\n"}
            <div className="chip promo-only">♥ Descuento por Navidad · 30%</div>
            {"\n"}
            <div className="eyebrow">Escuela de Macramé · Curso de Bolsos</div>
            <h1>
              Bolsos que enamoran.
              <br />
              <em>Tejidos por ti.</em>
            </h1>
            <p>
              Aprende a crear bolsos artesanales con técnicas y detalles únicos: 8 proyectos con su
              clase en video y su ebook, para lucirlos o venderlos.
            </p>
            {"\n"}
            <a
              className="btn"
              href={HOTMART_URL}
              target="_blank"
              rel="noopener sponsored"
              data-pos="hero"
            >
              <span className="promo-only">Quiero mi 30% de descuento</span>
              <span className="after-promo">Quiero inscribirme</span>
            </a>
            <a className="btn secondary" href="#proyectos">
              Ver los 8 proyectos
            </a>
            {"\n"}
            <p className="lead-note">USD 40,60 por Navidad (antes USD 58). Descuento ya aplicado.</p>
            {"\n"}
          </div>
          <div className="photo-card">
            <img
              alt="Tres bolsos de macramé en maniquíes"
              src="assets/fotos/v3_2.webp"
              width="1000"
              height="750"
            />
          </div>
        </div>
        <section className="offer" id="precio">
          <div className="wrap">
            <div className="offer-card">
              <div className="eyebrow promo-only">Descuento por Navidad</div>
              <div className="eyebrow after-promo">Inscripciones abiertas</div>
              <h2 className="promo-only">
                30% de descuento en <em>el Curso de Bolsos</em>
              </h2>
              <h2 className="after-promo">
                Inscríbete en <em>el Curso de Bolsos</em>
              </h2>
              <div className="when promo-only">Hasta el 31 de diciembre</div>
              <div className="price">
                <span className="old promo-only">USD 58</span>
                <span className="new">
                  <span className="promo-only">USD 40,60</span>
                  <span className="after-promo">USD 58</span>
                </span>
                <span className="tag promo-only">-30%</span>
              </div>
              <p className="price-cop promo-only">
                Aprox. <strong>$131.100 COP</strong> · antes $187.200
              </p>
              <p className="price-cop after-promo">
                Aprox. <strong>$187.200 COP</strong>
              </p>
              <p className="price-note">
                Valor de referencia en pesos colombianos (TRM del 6 de nov. de 2026: $3.228).
                Hotmart muestra el valor final según tu país y medio de pago.
              </p>
              <div className="applied promo-only">
                <b>✓</b>
                <span>El 30% ya está aplicado en el botón de pago. No necesitas cupón.</span>
              </div>
              <div className="countdown promo-only" aria-label="Tiempo restante de la oferta">
                Termina en <span className="u"><b data-cd="d">--</b>días</span>
                <span className="u"><b data-cd="h">--</b>h</span>
                <span className="u"><b data-cd="m">--</b>min</span>
                <span className="u"><b data-cd="s">--</b>s</span>
              </div>
              <a
                className="btn"
                href={HOTMART_URL}
                target="_blank"
                rel="noopener sponsored"
                data-pos="precio"
              >
                <span className="promo-only">Quiero mi 30% de descuento</span>
                <span className="after-promo">Quiero inscribirme</span>
              </a>
              <p className="fine promo-only">
                Pago único · Descuento por Navidad válido hasta el 31 de diciembre.
              </p>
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
              <figure className="project">
                <img
                  src="assets/proyectos/maxibolso.webp"
                  alt="Proyecto Maxibolso en macramé"
                  loading="lazy"
                  width="504"
                  height="630"
                />
                <figcaption>Maxibolso</figcaption>
              </figure>
              <figure className="project">
                <img
                  src="assets/proyectos/tula-verona.webp"
                  alt="Proyecto Tula Verona en macramé"
                  loading="lazy"
                  width="504"
                  height="630"
                />
                <figcaption>Tula Verona</figcaption>
              </figure>
              <figure className="project">
                <img
                  src="assets/proyectos/maxitula.webp"
                  alt="Proyecto Maxitula en macramé"
                  loading="lazy"
                  width="504"
                  height="630"
                />
                <figcaption>Maxitula</figcaption>
              </figure>
              <figure className="project">
                <img
                  src="assets/proyectos/bolso-paris.webp"
                  alt="Proyecto Bolso París en macramé"
                  loading="lazy"
                  width="504"
                  height="630"
                />
                <figcaption>Bolso París</figcaption>
              </figure>
              <figure className="project">
                <img
                  src="assets/proyectos/bolso-bahia.webp"
                  alt="Proyecto Bolso Bahía en macramé"
                  loading="lazy"
                  width="504"
                  height="630"
                />
                <figcaption>Bolso Bahía</figcaption>
              </figure>
              <figure className="project">
                <img
                  src="assets/proyectos/bolso-santorini.webp"
                  alt="Proyecto Bolso Santorini en macramé"
                  loading="lazy"
                  width="504"
                  height="630"
                />
                <figcaption>Bolso Santorini</figcaption>
              </figure>
              <figure className="project">
                <img
                  src="assets/proyectos/accesorio-corazon.webp"
                  alt="Proyecto Accesorio Corazón en macramé"
                  loading="lazy"
                  width="504"
                  height="630"
                />
                <figcaption>Accesorio Corazón</figcaption>
              </figure>
              <figure className="project">
                <img
                  src="assets/proyectos/accesorio-infinito.webp"
                  alt="Proyecto Accesorio Infinito en macramé"
                  loading="lazy"
                  width="504"
                  height="630"
                />
                <figcaption>Accesorio Infinito</figcaption>
              </figure>
            </div>
            <div style={{ textAlign: "center", marginTop: 28 }}>
              <a
                className="btn"
                href={HOTMART_URL}
                target="_blank"
                rel="noopener sponsored"
                data-pos="proyectos"
              >
                Quiero tejer estos bolsos
              </a>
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
                <img src="assets/fotos/v3_4.webp" alt="Maxibolsos tejidos en macramé" loading="lazy" />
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
                <a
                  className="btn"
                  href={HOTMART_URL}
                  target="_blank"
                  rel="noopener sponsored"
                  data-pos="para-quien"
                >
                  Quiero mi 30% de descuento
                </a>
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
              <figure>
                <img
                  src="assets/testimonios/chat-velisa-maestra.webp"
                  alt="Captura del chat de la comunidad: Velisa comparte su tapiz terminado"
                  loading="lazy"
                />
                <figcaption>Velisa comparte su tapiz terminado</figcaption>
              </figure>
              <figure>
                <img
                  src="assets/testimonios/chat-paris-vendido.webp"
                  alt="Captura del chat de la comunidad: Terminó su Bolso París y lo vendió"
                  loading="lazy"
                />
                <figcaption>Terminó su Bolso París y lo vendió</figcaption>
              </figure>
              <figure>
                <img
                  src="assets/testimonios/chat-velisa-calculadora.webp"
                  alt="Captura del chat de la comunidad: Sobre la calculadora de costos"
                  loading="lazy"
                />
                <figcaption>Sobre la calculadora de costos</figcaption>
              </figure>
              <figure>
                <img
                  src="assets/testimonios/chat-angelica-termine.webp"
                  alt="Captura del chat de la comunidad: Angélica terminó su bolso"
                  loading="lazy"
                />
                <figcaption>Angélica terminó su bolso</figcaption>
              </figure>
              <figure>
                <img
                  src="assets/testimonios/chat-adaly-straps.webp"
                  alt="Captura del chat de la comunidad: Adaly ya vende sus straps"
                  loading="lazy"
                />
                <figcaption>Adaly ya vende sus straps</figcaption>
              </figure>
              <figure>
                <img
                  src="assets/testimonios/chat-mocaronico-enamoro.webp"
                  alt={'Captura del chat de la comunidad: "Cada día me enamoro más de los proyectos"'}
                  loading="lazy"
                />
                <figcaption>&quot;Cada día me enamoro más de los proyectos&quot;</figcaption>
              </figure>
              <figure>
                <img
                  src="assets/testimonios/chat-alexa-proceso.webp"
                  alt={'Captura del chat de la comunidad: "Me encanta el proceso"'}
                  loading="lazy"
                />
                <figcaption>&quot;Me encanta el proceso&quot;</figcaption>
              </figure>
              <figure>
                <img
                  src="assets/testimonios/chat-luz-tapiz.webp"
                  alt="Captura del chat de la comunidad: Luz Ángela avanza en su tapiz"
                  loading="lazy"
                />
                <figcaption>Luz Ángela avanza en su tapiz</figcaption>
              </figure>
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
              <details>
                <summary>¿Necesito saber macramé?</summary>
                <p>
                  Te ayuda conocer los nudos básicos. Si empiezas desde cero, la Escuela de Macramé
                  incluye los fundamentos y también estos 8 proyectos.
                </p>
              </details>
              <details>
                <summary>¿Necesito un cupón?</summary>
                <p>No. El 30% de descuento ya está aplicado en el botón de pago hasta el 31 de diciembre.</p>
              </details>
              <details>
                <summary>¿Cómo accedo a las clases?</summary>
                <p>
                  Compras en Hotmart y recibes en tu correo el acceso a la plataforma. Las clases son
                  grabadas: las ves a tu ritmo, sin horarios, desde el celular o el computador.
                </p>
              </details>
              <details>
                <summary>¿El pago es mensual?</summary>
                <p>No. Es un pago único.</p>
              </details>
              <details>
                <summary>¿Incluye un kit de materiales?</summary>
                <p>
                  No incluye kits ni materiales físicos. Sí encuentras la información de materiales y
                  proveedores para conseguirlos.
                </p>
              </details>
              <details>
                <summary>¿Quién es El Arte que Conecta?</summary>
                <p>
                  El Arte que Conecta es afiliada de la Escuela de Macramé: te asesoramos y te
                  acompañamos a elegir tu curso, y recibimos una comisión por las compras hechas con
                  estos enlaces, sin costo adicional para ti. El pago y el acceso a las clases se
                  gestionan en Hotmart.
                </p>
              </details>
            </div>
          </div>
        </section>
        <section style={{ paddingTop: 20 }}>
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">¿Quieres aprender todo?</div>
              <h2>La Escuela incluye estos 8 proyectos y muchos más</h2>
            </div>
            <div className="tiles two">
              <article className="tile">
                <img src="assets/fotos/v3_1.webp" alt="Programa principal" loading="lazy" />
                <h3>Programa principal</h3>
                <p>Todos los proyectos que quieres aprender, en un solo lugar.</p>
                <a href="https://www.concientic.com/elartequeconecta/escuela">Explora el programa →</a>
              </article>
              <article className="tile">
                <img src="assets/fotos/v3_3.webp" alt="Navidad Mágica" loading="lazy" />
                <h3>Navidad Mágica</h3>
                <p>Teje decoraciones cálidas y especiales para la temporada.</p>
                <a href="https://www.concientic.com/elartequeconecta/navidad">Descubre el curso →</a>
              </article>
            </div>
          </div>
        </section>
        <section style={{ paddingTop: 20 }}>
          <div className="wrap">
            <p className="disclosure" style={{ textAlign: "center" }}>
              El Arte que Conecta es afiliada de la Escuela de Macramé: te asesoramos y te
              acompañamos a elegir tu curso, y recibimos una comisión por las compras hechas con
              estos enlaces, sin costo adicional para ti. El pago y el acceso a las clases se
              gestionan en Hotmart.
            </p>
          </div>
        </section>
      </main>
      {"\n"}
      <a
        className="btn sticky-cta"
        href={HOTMART_URL}
        target="_blank"
        rel="noopener sponsored"
        data-pos="sticky"
      >
        Quiero mi 30% · USD 40,60
      </a>
      {"\n"}
      <footer>
        <div className="wrap">
          El Arte que Conecta · Tejemos creatividad, calma y comunidad ♥<br />
          <small>Afiliada de la Escuela de Macramé · Pagos procesados por Hotmart</small>
        </div>
      </footer>
    </>
  );
}
