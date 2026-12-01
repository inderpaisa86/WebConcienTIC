/**
 * Marcado de la landing de la Escuela de Macramé, convertido desde base64.
 * PaginaCurso lo renderiza dentro de div.eac-curso.
 */
export function CuerpoEscuela() {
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
            <a
              href="https://www.concientic.com/elartequeconecta/escuela"
              className="active"
              aria-current="page"
            >
              Escuela
            </a>
            <a href="https://www.concientic.com/elartequeconecta/bolsos">Bolsos</a>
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
            <div className="eyebrow">Escuela de Macramé · Aprende y emprende</div>
            <h1>
              Aprende macramé paso a paso para
              <br />
              <em>decorar, vender o emprender.</em>
            </h1>
            <p>
              A tu ritmo, con acompañamiento y proyectos que sí se terminan. Clases grabadas,
              comunidad de tejedoras y acceso de por vida con un pago único.
            </p>
            {"\n"}
            <a
              className="btn"
              href="https://go.hotmart.com/Q105909603A?ap=c2d6"
              target="_blank"
              rel="noopener sponsored"
              data-pos="hero"
            >
              <span className="promo-only">Quiero mi 30% de descuento</span>
              <span className="after-promo">Quiero inscribirme</span>
            </a>
            <a className="btn secondary" href="#aprende">
              Ver qué vas a aprender
            </a>
            {"\n"}
            <p className="lead-note">USD 67,90 por Navidad (antes USD 97) · Garantía de 7 días.</p>
            {"\n"}
          </div>
          <div className="photo-card">
            <img
              alt="Janeth Flórez, instructora de la Escuela de Macramé, con sus piezas"
              src="assets/fotos/v3_1.webp"
              width="1000"
              height="750"
            />
          </div>
        </div>
        {"\n\n"}
        <section className="trust">
          <div className="wrap trust-row">
            {"\n"}
            <span>🛡️ Garantía de 7 días</span>
            <span>🎥 Clases grabadas para ver y repetir</span>
            <span>♾️ Acceso de por vida</span>
            <span>💳 Pago único</span>
            <span>🌎 Desde cualquier país</span>
            {"\n"}
          </div>
        </section>
        {"\n\n"}
        <section id="aprende">
          <div className="wrap">
            {"\n"}
            <div className="section-head">
              <div className="eyebrow">Todo lo que puedes aprender en la escuela</div>
              <h2>
                Tres niveles, <em>un mismo camino</em>
              </h2>
              {"\n"}
              <p>
                Proyectos paso a paso, rutas de aprendizaje y herramientas para avanzar a tu propio
                ritmo.
              </p>
            </div>
            {"\n"}
            <div className="levels">
              <article className="level">
                {"\n"}
                <div className="level-head">
                  <span className="level-num">Nivel 1</span>
                  <div>
                    <h3>
                      Principiante · <em>Aprende los nudos básicos</em>
                    </h3>
                    <p>
                      Tus primeras piezas, mientras dominas los nudos base y el cálculo de hilos.
                    </p>
                  </div>
                  {"\n"}
                  <div className="arrows">
                    <button
                      type="button"
                      className="arrow"
                      data-scroll="nivel1"
                      data-dir="-1"
                      aria-label="Anterior"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      className="arrow"
                      data-scroll="nivel1"
                      data-dir="1"
                      aria-label="Siguiente"
                    >
                      ›
                    </button>
                  </div>
                </div>
                {"\n"}
                <div
                  className="carousel"
                  id="nivel1"
                  tabIndex={0}
                  aria-label="Proyectos del nivel Principiante"
                >
                  <figure className="slide">
                    <img
                      src="assets/fotos/p-accesorio-corazon.webp"
                      alt="Proyecto Llavero en macramé"
                      loading="lazy"
                    />
                    <figcaption>Llavero</figcaption>
                  </figure>
                  <figure className="slide">
                    <img
                      src="assets/fotos/portamacetas.webp"
                      alt="Proyecto Portamacetas en macramé"
                      loading="lazy"
                    />
                    <figcaption>Portamacetas</figcaption>
                  </figure>
                  <figure className="slide">
                    <img
                      src="assets/fotos/tapiz-chakras.webp"
                      alt="Proyecto Tapiz de chakras en macramé"
                      loading="lazy"
                    />
                    <figcaption>Tapiz de chakras</figcaption>
                  </figure>
                  <figure className="slide">
                    <img
                      src="assets/fotos/strap.webp"
                      alt="Proyecto Strap en macramé"
                      loading="lazy"
                    />
                    <figcaption>Strap</figcaption>
                  </figure>
                </div>
                {"\n"}
              </article>
              <article className="level">
                {"\n"}
                <div className="level-head">
                  <span className="level-num">Nivel 2</span>
                  <div>
                    <h3>
                      Intermedio · <em>Crea proyectos más elaborados</em>
                    </h3>
                    <p>Combina técnicas y da forma a piezas para tu casa y tu día a día.</p>
                  </div>
                  {"\n"}
                  <div className="arrows">
                    <button
                      type="button"
                      className="arrow"
                      data-scroll="nivel2"
                      data-dir="-1"
                      aria-label="Anterior"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      className="arrow"
                      data-scroll="nivel2"
                      data-dir="1"
                      aria-label="Siguiente"
                    >
                      ›
                    </button>
                  </div>
                </div>
                {"\n"}
                <div
                  className="carousel"
                  id="nivel2"
                  tabIndex={0}
                  aria-label="Proyectos del nivel Intermedio"
                >
                  <figure className="slide">
                    <img
                      src="assets/fotos/p-cojin.webp"
                      alt="Proyecto Cojín en macramé"
                      loading="lazy"
                    />
                    <figcaption>Cojín</figcaption>
                  </figure>
                  <figure className="slide">
                    <img
                      src="assets/fotos/p-bolso-paris.webp"
                      alt="Proyecto Bolso París en macramé"
                      loading="lazy"
                    />
                    <figcaption>Bolso París</figcaption>
                  </figure>
                  <figure className="slide">
                    <img
                      src="assets/fotos/tapiz-hojas.webp"
                      alt="Proyecto Tapiz de hojas en macramé"
                      loading="lazy"
                    />
                    <figcaption>Tapiz de hojas</figcaption>
                  </figure>
                  <figure className="slide">
                    <img
                      src="assets/fotos/p-bolso-bahia.webp"
                      alt="Proyecto Bolso Bahía en macramé"
                      loading="lazy"
                    />
                    <figcaption>Bolso Bahía</figcaption>
                  </figure>
                </div>
                {"\n"}
              </article>
              <article className="level">
                {"\n"}
                <div className="level-head">
                  <span className="level-num">Nivel 3</span>
                  <div>
                    <h3>
                      Avanzado · <em>Decora tu hogar con estilo</em>
                    </h3>
                    <p>
                      Proyectos protagonistas, con estructura, volumen y acabados profesionales.
                    </p>
                  </div>
                  {"\n"}
                  <div className="arrows">
                    <button
                      type="button"
                      className="arrow"
                      data-scroll="nivel3"
                      data-dir="-1"
                      aria-label="Anterior"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      className="arrow"
                      data-scroll="nivel3"
                      data-dir="1"
                      aria-label="Siguiente"
                    >
                      ›
                    </button>
                  </div>
                </div>
                {"\n"}
                <div
                  className="carousel"
                  id="nivel3"
                  tabIndex={0}
                  aria-label="Proyectos del nivel Avanzado"
                >
                  <figure className="slide">
                    <img
                      src="assets/fotos/espejo.webp"
                      alt="Proyecto Espejo en macramé"
                      loading="lazy"
                    />
                    <figcaption>Espejo</figcaption>
                  </figure>
                  <figure className="slide">
                    <img
                      src="assets/fotos/embarrilado.webp"
                      alt="Proyecto Embarrilado en macramé"
                      loading="lazy"
                    />
                    <figcaption>Embarrilado</figcaption>
                  </figure>
                  <figure className="slide">
                    <img
                      src="assets/fotos/v3_6.webp"
                      alt="Proyecto Tapiz Prana en macramé"
                      loading="lazy"
                    />
                    <figcaption>Tapiz Prana</figcaption>
                  </figure>
                  <figure className="slide">
                    <img
                      src="assets/fotos/p-tula-verona.webp"
                      alt="Proyecto Tula Verona en macramé"
                      loading="lazy"
                    />
                    <figcaption>Tula Verona</figcaption>
                  </figure>
                  <figure className="slide">
                    <img
                      src="assets/fotos/p-maxibolso.webp"
                      alt="Proyecto Maxibolso en macramé"
                      loading="lazy"
                    />
                    <figcaption>Maxibolso</figcaption>
                  </figure>
                  <figure className="slide">
                    <img
                      src="assets/fotos/hombreras.webp"
                      alt="Proyecto Hombreras en macramé"
                      loading="lazy"
                    />
                    <figcaption>Hombreras</figcaption>
                  </figure>
                </div>
                {"\n"}
              </article>
            </div>
            {"\n"}
            <details className="fundamentos">
              <summary>Ver el temario de fundamentos: hilos, nudos, medidas y costos</summary>
              <div className="syllabus">
                <details open>
                  <summary>Bienvenida</summary>
                  <ul>
                    <li>Bienvenida a la Escuela de Macramé</li>
                  </ul>
                </details>
                {"\n"}
                <details>
                  <summary>Tipos de hilos y cuerdas</summary>
                  <ul>
                    <li>Clase: ¿Con qué se teje? Descubre los hilos</li>
                    <li>Ebook de materiales de macramé</li>
                    <li>Ebook con lista de proveedores</li>
                  </ul>
                </details>
                {"\n"}
                <details>
                  <summary>Nudos básicos</summary>
                  <ul>
                    <li>Nudo alondra y sus variaciones (invertido, horizontal y vertical)</li>
                    <li>Nudo festón: básico, en diagonal y con guía externa</li>
                    <li>Nudo plano o cuadrado, y plano deslizado</li>
                    <li>Nudo espiral o tornillo</li>
                    <li>Nudos decorativos 1 y 2</li>
                  </ul>
                </details>
                {"\n"}
                <details>
                  <summary>Cálculo de hilos</summary>
                  <ul>
                    <li>Clase: domina el cálculo de hilos en macramé</li>
                    <li>Planilla de medidas</li>
                    <li>Bitácora de macramé</li>
                  </ul>
                </details>
                {"\n"}
                <details>
                  <summary>Costos y finanzas</summary>
                  <ul>
                    <li>Clase de costos para macramé</li>
                    <li>Calculadora de costos para macramé</li>
                  </ul>
                </details>
                {"\n"}
                <details>
                  <summary>Clases prácticas</summary>
                  <ul>
                    <li>
                      Cada proyecto incluye su clase en video y su ebook o ficha técnica descargable
                    </li>
                  </ul>
                </details>
              </div>
            </details>
            {"\n"}
          </div>
        </section>
        {"\n\n"}
        <section className="offer" id="precio">
          <div className="wrap">
            {"\n"}
            <div className="offer-card">
              {"\n"}
              <div className="eyebrow promo-only">
                Único pago de inscripción · Descuento por Navidad
              </div>
              <div className="eyebrow after-promo">Inscripciones abiertas</div>
              {"\n"}
              <h2 className="promo-only">
                30% de descuento en <em>la Escuela de Macramé</em>
              </h2>
              {"\n"}
              <h2 className="after-promo">
                Inscríbete en <em>la Escuela de Macramé</em>
              </h2>
              {"\n"}
              <div className="when promo-only">Hasta el 31 de diciembre</div>
              {"\n"}
              <div className="price">
                <span className="old promo-only">USD 97</span>
                <span className="new">
                  <span className="promo-only">USD 67,90</span>
                  <span className="after-promo">USD 97</span>
                </span>
                <span className="tag promo-only">-30%</span>
              </div>
              {"\n"}
              <p className="price-cop promo-only">
                Aprox. <strong>$219.200 COP</strong> · antes $313.100
              </p>
              {"\n"}
              <p className="price-cop after-promo">
                Aprox. <strong>$313.100 COP</strong>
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
                  <b data-cd="d">--</b>
                  días
                </span>
                <span className="u">
                  <b data-cd="h">--</b>h
                </span>
                <span className="u">
                  <b data-cd="m">--</b>
                  min
                </span>
                <span className="u">
                  <b data-cd="s">--</b>s
                </span>
              </div>
              {"\n"}
              <a
                className="btn"
                href="https://go.hotmart.com/Q105909603A?ap=c2d6"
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
        {"\n\n"}
        <section id="incluye" className="offer" style={{ paddingTop: "0" }}>
          <div className="wrap">
            <div className="include-card">
              {"\n"}
              <div>
                <div className="eyebrow">Tu inscripción incluye</div>
                <h2>Acceso de por vida al contenido completo</h2>
                {"\n"}
                <ul className="checks two-col">
                  <li>Video tutoriales paso a paso</li>
                  <li>Acceso a la comunidad privada</li>
                  <li>6 bonos exclusivos</li>
                  <li>Un proyecto nuevo cada mes</li>
                  <li>Certificados de participación</li>
                  <li>Acceso desde cualquier país</li>
                </ul>
              </div>
              {"\n"}
              <div className="guarantee">
                <b>7</b>
                <div>
                  <strong>Días de garantía</strong>
                  <p>
                    Si sientes que la escuela no es para ti, solicitas la devolución de tu dinero
                    dentro de los primeros 7 días.
                  </p>
                </div>
              </div>
              {"\n"}
            </div>
          </div>
        </section>
        {"\n\n"}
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
        {"\n\n"}
        <section id="como-funciona" className="workshops">
          <div className="wrap">
            {"\n"}
            <div className="section-head">
              <div className="eyebrow">¿Cómo funciona?</div>
              <h2>
                Del “no sé por dónde empezar” a <em>tu primera pieza</em>
              </h2>
            </div>
            {"\n"}
            <div className="journey">
              {"\n"}
              <article>
                <span className="step">Antes de entrar</span>
                <h3>Quieres crear, pero no sabes por dónde empezar</h3>
                {"\n"}
                <ul className="checks">
                  <li>Ves piezas en redes y sientes que son difíciles.</li>
                  <li>No tienes un espacio creativo propio.</li>
                  <li>No sabes qué materiales comprar.</li>
                </ul>
              </article>
              {"\n"}
              <article>
                <span className="step">Dentro de la escuela</span>
                <h3>Aprendes a tu ritmo y acompañada</h3>
                {"\n"}
                <ul className="checks">
                  <li>Paso a paso, sin presión ni horarios.</li>
                  <li>Un proyecto nuevo cada mes.</li>
                  <li>Una comunidad de más de 300 mujeres que tejen contigo.</li>
                </ul>
              </article>
              {"\n"}
              <article>
                <span className="step">Lo que lograrás</span>
                <h3>Piezas hermosas, calma real, ingresos posibles</h3>
                {"\n"}
                <ul className="checks">
                  <li>Crear piezas únicas para tu hogar.</li>
                  <li>Un espacio de calma solo para ti.</li>
                  <li>Si lo deseas, convertir tu talento en ingresos.</li>
                </ul>
              </article>
              {"\n"}
            </div>
            {"\n"}
            <div style={{ textAlign: "center", marginTop: "30px" }}>
              <a
                className="btn"
                href="https://go.hotmart.com/Q105909603A?ap=c2d6"
                target="_blank"
                rel="noopener sponsored"
                data-pos="como-funciona"
              >
                Quiero empezar ahora
              </a>
            </div>
            {"\n"}
          </div>
        </section>
        {"\n\n"}
        <section id="bonos">
          <div className="wrap">
            {"\n"}
            <div className="section-head">
              <div className="eyebrow">Bonos de regalo</div>
              <h2>
                6 bonos para que <em>no empieces sola</em>
              </h2>
              {"\n"}
              <p>
                Herramientas que te facilitan todo el proceso, desde elegir materiales hasta ponerle
                precio a tus piezas.
              </p>
            </div>
            {"\n"}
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
            {"\n"}
            <div style={{ textAlign: "center", marginTop: "28px" }}>
              <a
                className="btn"
                href="https://go.hotmart.com/Q105909603A?ap=c2d6"
                target="_blank"
                rel="noopener sponsored"
                data-pos="bonos"
              >
                Quiero mi 30% de descuento
              </a>
            </div>
            {"\n"}
          </div>
        </section>
        {"\n\n"}
        <section id="preguntas" className="workshops">
          <div className="wrap">
            {"\n"}
            <div className="section-head">
              <div className="eyebrow">Preguntas frecuentes</div>
              <h2>Antes de empezar</h2>
            </div>
            <div className="faq">
              <details>
                <summary>¿Necesito experiencia previa?</summary>
                <p>
                  No. Todo está pensado para empezar desde cero: el nivel principiante parte de los
                  nudos básicos, los materiales y el cálculo de hilos.
                </p>
              </details>
              {"\n"}
              <details>
                <summary>¿Las clases tienen horarios?</summary>
                <p>
                  No. Las clases están grabadas y disponibles 24/7, para que las veas y repitas
                  cuando quieras.
                </p>
              </details>
              {"\n"}
              <details>
                <summary>¿Desde qué país puedo acceder?</summary>
                <p>
                  Desde cualquier país, con conexión a internet y un celular, tableta o computador.
                </p>
              </details>
              {"\n"}
              <details>
                <summary>¿Qué pasa si tengo dudas?</summary>
                <p>
                  Puedes escribir tus preguntas en la plataforma o en la comunidad privada de
                  tejedoras.
                </p>
              </details>
              {"\n"}
              <details>
                <summary>¿Los materiales están incluidos?</summary>
                <p>
                  No. La escuela te comparte la lista de materiales y enlaces para comprarlos. En
                  Colombia existe un kit de materiales con costo adicional.
                </p>
              </details>
              {"\n"}
              <details>
                <summary>¿Cómo accedo después de pagar?</summary>
                <p>
                  Recibes el acceso por correo electrónico y entras a la escuela en Hotmart Club. El
                  acceso es de por vida.
                </p>
              </details>
              {"\n"}
              <details>
                <summary>¿Y si no es para mí?</summary>
                <p>
                  Tienes 7 días de garantía: si la escuela no es lo que esperabas, solicitas la
                  devolución de tu dinero en Hotmart.
                </p>
              </details>
              {"\n"}
              <details>
                <summary>¿El Árbol de Navidad 3D está en la Escuela?</summary>
                <p>
                  No. El Árbol de Navidad 3D es un taller individual y hace parte del curso Navidad
                  Mágica. Si ya eres alumna de la Escuela, puedes adquirirlo con 50% de descuento.
                </p>
              </details>
              {"\n"}
              <details>
                <summary>¿Quién es El Arte que Conecta?</summary>
                <p>
                  El Arte que Conecta es afiliada de la Escuela de Macramé: te asesoramos y te
                  acompañamos a elegir tu curso, y recibimos una comisión por las compras hechas con
                  estos enlaces, sin costo adicional para ti.
                </p>
              </details>
            </div>
            {"\n"}
          </div>
        </section>
        {"\n\n"}
        <section id="instructora">
          <div className="wrap duo">
            {"\n"}
            <div className="duo-visual">
              <div className="photo-card">
                <img
                  src="assets/fotos/instructora.webp"
                  alt="Janeth Flórez, instructora de la Escuela de Macramé"
                  loading="lazy"
                />
              </div>
            </div>
            {"\n"}
            <div>
              <div className="eyebrow">Conoce a tu instructora</div>
              <h2>
                Janeth <em>Flórez</em>
              </h2>
              {"\n"}
              <p style={{ color: "var(--text)" }}>
                Artista textil con más de 7 años dedicada al macramé. Ha acompañado a cientos de
                mujeres a descubrir en este arte una forma de calma, creatividad y conexión.
              </p>
              {"\n"}
              <p style={{ color: "var(--text)" }}>
                En la Escuela de Macramé enseña cada nudo con paciencia y claridad, para que cada
                proyecto que empieces llegue a su final.
              </p>
              {"\n"}
              <div style={{ marginTop: "18px" }}>
                <a
                  className="btn"
                  href="https://go.hotmart.com/Q105909603A?ap=c2d6"
                  target="_blank"
                  rel="noopener sponsored"
                  data-pos="instructora"
                >
                  Quiero aprender con Janeth
                </a>
              </div>
            </div>
            {"\n"}
          </div>
        </section>
        {"\n\n"}
        <section id="comunidad" style={{ paddingTop: "0" }}>
          <div className="wrap">
            <div style={{ maxWidth: "760px", margin: "0 auto" }}>
              <div className="cta">
                {"\n"}
                <div className="eyebrow">Hilos que nos unen</div>
                <h2>Tu creatividad merece un espacio.</h2>
                <p>Aprende, comparte y crea junto a una comunidad de tejedoras.</p>
                {"\n"}
                <a
                  className="btn"
                  href="https://go.hotmart.com/Q105909603A?ap=c2d6"
                  target="_blank"
                  rel="noopener sponsored"
                  data-pos="final"
                >
                  Quiero empezar ahora
                </a>
                <p
                  className="fine"
                  style={{ fontSize: ".85rem", color: "var(--taupe)", marginTop: "12px" }}
                >
                  Pago único · Acceso de por vida · Garantía de 7 días
                </p>
                {"\n"}
              </div>
            </div>
          </div>
        </section>
        {"\n\n"}
        <section style={{ paddingTop: "0" }}>
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">¿Prefieres empezar por un curso?</div>
            </div>
            {"\n"}
            <div className="tiles two">
              {"\n"}
              <article className="tile">
                <img src="assets/fotos/v3_2.webp" alt="Curso de Bolsos" loading="lazy" />
                <h3>Curso de Bolsos</h3>
                <p>Aprende a crear bolsos artesanales con técnicas y detalles únicos.</p>
                <a href="https://www.concientic.com/elartequeconecta/bolsos">Descubre el curso →</a>
              </article>
              {"\n"}
              <article className="tile">
                <img src="assets/fotos/v3_3.webp" alt="Navidad Mágica" loading="lazy" />
                <h3>Navidad Mágica</h3>
                <p>Teje decoraciones cálidas y especiales para la temporada.</p>
                <a href="https://www.concientic.com/elartequeconecta/navidad">
                  Descubre el curso →
                </a>
              </article>
              {"\n"}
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
        href="https://go.hotmart.com/Q105909603A?ap=c2d6"
        target="_blank"
        rel="noopener sponsored"
        data-pos="sticky"
      >
        Quiero mi 30% · USD 67,90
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
