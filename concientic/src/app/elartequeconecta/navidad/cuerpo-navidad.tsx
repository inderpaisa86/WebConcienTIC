/**
 * Marcado de la landing de Navidad Mágica, convertido desde base64.
 * PaginaCurso lo renderiza dentro de div.eac-curso.
 *
 * Los {"\n"} y {" "} conservan los espacios en blanco del HTML original para
 * que el DOM resultante sea equivalente al anterior.
 */
const HOTMART_URL = "https://go.hotmart.com/S108269802C?ap=b347";

export function CuerpoNavidad() {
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
            <a href="https://www.concientic.com/elartequeconecta/bolsos">Bolsos</a>
            <a
              href="https://www.concientic.com/elartequeconecta/navidad"
              className="active"
              aria-current="page"
            >
              Navidad Mágica
            </a>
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
            <div className="eyebrow">Escuela de Macramé · Navidad Mágica</div>
            <h1>
              Teje decoraciones cálidas
              <br />
              <em>para esta Navidad.</em>
            </h1>
            <p>
              7 proyectos navideños en macramé, incluido el Árbol de Navidad 3D, para decorar tu
              casa, regalar con sentido o vender en temporada.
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
              Ver los 7 proyectos
            </a>
            {"\n"}
            <p className="lead-note">
              USD 40,60 por Navidad (antes USD 58). Descuento ya aplicado.
            </p>
            {"\n"}
          </div>
          <div className="photo-card">
            <img
              alt="Maestra con árboles navideños de macramé"
              src="assets/fotos/v3_3.webp"
              width="1000"
              height="750"
            />
          </div>
        </div>
        {"\n"}
        <section className="offer" id="precio">
          <div className="wrap">
            {"\n"}
            <div className="offer-card">
              {"\n"}
              <div className="eyebrow promo-only">Descuento por Navidad</div>
              <div className="eyebrow after-promo">Inscripciones abiertas</div>
              {"\n"}
              <h2 className="promo-only">
                30% de descuento en <em>Navidad Mágica</em>
              </h2>
              {"\n"}
              <h2 className="after-promo">
                Inscríbete en <em>Navidad Mágica</em>
              </h2>
              {"\n"}
              <div className="when promo-only">Hasta el 31 de diciembre</div>
              {"\n"}
              <div className="price">
                <span className="old promo-only">USD 58</span>
                <span className="new">
                  <span className="promo-only">USD 40,60</span>
                  <span className="after-promo">USD 58</span>
                </span>
                <span className="tag promo-only">-30%</span>
              </div>
              {"\n"}
              <p className="price-cop promo-only">
                Aprox. <strong>$131.100 COP</strong> · antes $187.200
              </p>
              {"\n"}
              <p className="price-cop after-promo">
                Aprox. <strong>$187.200 COP</strong>
              </p>
              {"\n"}
              <p className="price-note">
                Valor de referencia en pesos colombianos (TRM del 6 de nov. de 2026: $3.228).
                Hotmart muestra el valor final según tu país y medio de pago.
              </p>
              {"\n"}
              <div className="applied promo-only">
                <b>✓</b>
                <span>El 30% ya está aplicado en el botón de pago. No necesitas cupón.</span>
              </div>
              {"\n"}
              <div className="countdown promo-only" aria-label="Tiempo restante de la oferta">
                Termina en{" "}
                <span className="u">
                  <b data-cd="d">--</b>días
                </span>
                <span className="u">
                  <b data-cd="h">--</b>h
                </span>
                <span className="u">
                  <b data-cd="m">--</b>min
                </span>
                <span className="u">
                  <b data-cd="s">--</b>s
                </span>
              </div>
              {"\n"}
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
              {"\n"}
              <p className="fine promo-only">
                Pago único · Descuento por Navidad válido hasta el 31 de diciembre.
              </p>
              {"\n"}
            </div>
          </div>
        </section>
        {"\n"}
        <section id="proyectos">
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">7 proyectos</div>
              <h2>Lo que vas a tejer esta temporada</h2>
              {"\n"}
              <p>
                Piezas navideñas en macramé explicadas paso a paso, para decorar tu casa, regalar o
                vender en diciembre.
              </p>
            </div>
            {"\n"}
            <div className="projects center">
              <figure className="project">
                <img
                  src="assets/proyectos/arbolito-de-mesa.webp"
                  alt="Proyecto Arbolito de mesa en macramé"
                  loading="lazy"
                  width="504"
                  height="630"
                />
                <figcaption>Arbolito de mesa</figcaption>
              </figure>
              <figure className="project">
                <img
                  src="assets/proyectos/adorno-navideno.webp"
                  alt="Proyecto Adorno navideño en macramé"
                  loading="lazy"
                  width="504"
                  height="630"
                />
                <figcaption>Adorno navideño</figcaption>
              </figure>
              <figure className="project">
                <img
                  src="assets/proyectos/corona-navidena.webp"
                  alt="Proyecto Corona navideña en macramé"
                  loading="lazy"
                  width="504"
                  height="630"
                />
                <figcaption>Corona navideña</figcaption>
              </figure>
              <figure className="project">
                <img
                  src="assets/proyectos/arbol-de-pared.webp"
                  alt="Proyecto Árbol de pared en macramé"
                  loading="lazy"
                  width="504"
                  height="630"
                />
                <figcaption>Árbol de pared</figcaption>
              </figure>
              <figure className="project">
                <img
                  src="assets/proyectos/arbol-3d.webp"
                  alt="Proyecto Árbol 3D en macramé"
                  loading="lazy"
                  width="504"
                  height="630"
                />
                <figcaption>Árbol 3D</figcaption>
              </figure>
              <figure className="project">
                <img
                  src="assets/proyectos/angelito.webp"
                  alt="Proyecto Angelito en macramé"
                  loading="lazy"
                  width="504"
                  height="630"
                />
                <figcaption>Angelito</figcaption>
              </figure>
              <figure className="project">
                <img
                  src="assets/proyectos/cojin.webp"
                  alt="Proyecto Cojín en macramé"
                  loading="lazy"
                  width="504"
                  height="630"
                />
                <figcaption>Cojín</figcaption>
              </figure>
            </div>
          </div>
        </section>
        {"\n"}
        <section id="video" className="workshops">
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">Incluido en Navidad Mágica</div>
              <h2>Mira el Árbol de Navidad 3D</h2>
              {"\n"}
              <p>La pieza protagonista de la temporada, tejida en macramé.</p>
            </div>
            {"\n"}
            <div className="video">
              <iframe
                src="https://drive.google.com/file/d/15ejaKDYYR-dFUSaNKNe0Zhk18zYfhytU/preview"
                title="Video del Árbol de Navidad 3D en macramé"
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
            {"\n"}
            <p className="video-fallback">
              ¿No se reproduce?{" "}
              <a
                href="https://drive.google.com/file/d/15ejaKDYYR-dFUSaNKNe0Zhk18zYfhytU/view"
                target="_blank"
                rel="noopener"
              >
                Ábrelo aquí
              </a>
              .
            </p>
            {"\n"}
            <div style={{ textAlign: "center", marginTop: "20px" }}>
              <a
                className="btn"
                href={HOTMART_URL}
                target="_blank"
                rel="noopener sponsored"
                data-pos="video"
              >
                Quiero tejer mi Árbol 3D
              </a>
            </div>
          </div>
        </section>
        {"\n"}
        <section>
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">Una ruta, tres formas de vivir la Navidad</div>
              <h2>Decora, regala o vende</h2>
            </div>
            {"\n"}
            <div className="feat">
              {"\n"}
              <article>
                <div className="ic">🏡</div>
                <h3>Decora tu casa</h3>
                <p>
                  Árboles, corona, angelitos y cojín para llenar tus espacios de calidez tejida.
                </p>
              </article>
              {"\n"}
              <article>
                <div className="ic">🎁</div>
                <h3>Regala algo hecho a mano</h3>
                <p>Detalles únicos para tu familia y amigas, con el valor de tu tiempo.</p>
              </article>
              {"\n"}
              <article>
                <div className="ic">💸</div>
                <h3>Vende en temporada</h3>
                <p>
                  Diciembre es la temporada de los regalos hechos a mano: llega con tus piezas
                  listas.
                </p>
              </article>
              {"\n"}
            </div>
            <div style={{ textAlign: "center", marginTop: "26px" }}>
              <a
                className="btn"
                href={HOTMART_URL}
                target="_blank"
                rel="noopener sponsored"
                data-pos="usos"
              >
                Quiero mi 30% de descuento
              </a>
            </div>
          </div>
        </section>
        {"\n"}
        <section id="testimonios">
          <div className="wrap">
            {"\n"}
            <div className="section-head">
              <div className="eyebrow">Testimonios</div>
              <h2>Lo que dicen las alumnas</h2>
              <p>Capturas reales del chat de la Comunidad de Tejedoras de la Escuela de Macramé.</p>
            </div>
            {"\n"}
            <div className="testi chat">
              <figure>
                <img
                  src="assets/testimonios/chat-velisa-maestra.webp"
                  alt="Captura del chat de la comunidad: Velisa comparte su tapiz terminado"
                  loading="lazy"
                />
                <figcaption>Velisa comparte su tapiz terminado</figcaption>
              </figure>
              {"\n"}
              <figure>
                <img
                  src="assets/testimonios/chat-paris-vendido.webp"
                  alt="Captura del chat de la comunidad: Terminó su Bolso París y lo vendió"
                  loading="lazy"
                />
                <figcaption>Terminó su Bolso París y lo vendió</figcaption>
              </figure>
              {"\n"}
              <figure>
                <img
                  src="assets/testimonios/chat-velisa-calculadora.webp"
                  alt="Captura del chat de la comunidad: Sobre la calculadora de costos"
                  loading="lazy"
                />
                <figcaption>Sobre la calculadora de costos</figcaption>
              </figure>
              {"\n"}
              <figure>
                <img
                  src="assets/testimonios/chat-angelica-termine.webp"
                  alt="Captura del chat de la comunidad: Angélica terminó su bolso"
                  loading="lazy"
                />
                <figcaption>Angélica terminó su bolso</figcaption>
              </figure>
              {"\n"}
              <figure>
                <img
                  src="assets/testimonios/chat-adaly-straps.webp"
                  alt="Captura del chat de la comunidad: Adaly ya vende sus straps"
                  loading="lazy"
                />
                <figcaption>Adaly ya vende sus straps</figcaption>
              </figure>
              {"\n"}
              <figure>
                <img
                  src="assets/testimonios/chat-mocaronico-enamoro.webp"
                  alt="Captura del chat de la comunidad: “Cada día me enamoro más de los proyectos”"
                  loading="lazy"
                />
                <figcaption>“Cada día me enamoro más de los proyectos”</figcaption>
              </figure>
              {"\n"}
              <figure>
                <img
                  src="assets/testimonios/chat-alexa-proceso.webp"
                  alt="Captura del chat de la comunidad: “Me encanta el proceso”"
                  loading="lazy"
                />
                <figcaption>“Me encanta el proceso”</figcaption>
              </figure>
              {"\n"}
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
        {"\n"}
        <section id="preguntas" className="workshops">
          <div className="wrap">
            {"\n"}
            <div className="section-head">
              <div className="eyebrow">Preguntas frecuentes</div>
              <h2>Antes de empezar</h2>
            </div>
            <div className="faq">
              <details>
                <summary>¿Alcanzo a tejer para esta Navidad?</summary>
                <p>
                  Sí: las clases están grabadas y empiezas apenas compras, así que puedes avanzar a
                  tu ritmo y tener tus piezas listas para decorar, regalar o vender en diciembre.
                </p>
              </details>
              {"\n"}
              <details>
                <summary>¿Necesito experiencia previa?</summary>
                <p>
                  Te ayuda conocer los nudos básicos. Si empiezas desde cero, la Escuela de Macramé
                  incluye los fundamentos.
                </p>
              </details>
              {"\n"}
              <details>
                <summary>¿El Árbol de Navidad 3D está incluido?</summary>
                <p>Sí, el Árbol de Navidad 3D es uno de los 7 proyectos de Navidad Mágica.</p>
              </details>
              {"\n"}
              <details>
                <summary>¿Cómo accedo a las clases?</summary>
                <p>
                  Compras en Hotmart y recibes en tu correo el acceso a la plataforma. Las clases
                  son grabadas: las ves a tu ritmo, sin horarios, desde el celular o el computador.
                </p>
              </details>
              {"\n"}
              <details>
                <summary>¿El pago es mensual?</summary>
                <p>No. Es un pago único.</p>
              </details>
              {"\n"}
              <details>
                <summary>¿Incluye un kit de materiales?</summary>
                <p>
                  No incluye kits ni materiales físicos. Sí encuentras la información de materiales
                  y proveedores para conseguirlos.
                </p>
              </details>
              {"\n"}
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
            {"\n"}
          </div>
        </section>
        {"\n"}
        <section style={{ paddingTop: "20px" }}>
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">Sigue tejiendo</div>
            </div>
            {"\n"}
            <div className="tiles two">
              <article className="tile">
                <img src="assets/fotos/v3_1.webp" alt="Programa principal" loading="lazy" />
                <h3>Programa principal</h3>
                <p>Todos los proyectos que quieres aprender, en un solo lugar.</p>
                <a href="https://www.concientic.com/elartequeconecta/escuela">
                  Explora el programa →
                </a>
              </article>
              <article className="tile">
                <img src="assets/fotos/v3_2.webp" alt="Curso de Bolsos" loading="lazy" />
                <h3>Curso de Bolsos</h3>
                <p>Aprende a crear bolsos artesanales con técnicas y detalles únicos.</p>
                <a href="https://www.concientic.com/elartequeconecta/bolsos">Descubre el curso →</a>
              </article>
            </div>
          </div>
        </section>
        {"\n"}
        <section style={{ paddingTop: "20px" }}>
          <div className="wrap">
            <p className="disclosure" style={{ textAlign: "center" }}>
              El Arte que Conecta es afiliada de la Escuela de Macramé: te asesoramos y te
              acompañamos a elegir tu curso, y recibimos una comisión por las compras hechas con
              estos enlaces, sin costo adicional para ti. El pago y el acceso a las clases se
              gestionan en Hotmart.
            </p>
          </div>
        </section>
        {"\n"}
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
          El Arte que Conecta · Tejemos creatividad, calma y comunidad ♥
          <br />
          <small>Afiliada de la Escuela de Macramé · Pagos procesados por Hotmart</small>
        </div>
      </footer>
    </>
  );
}
