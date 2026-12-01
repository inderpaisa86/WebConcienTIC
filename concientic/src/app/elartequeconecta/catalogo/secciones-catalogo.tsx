import { enlaceWhatsApp } from "./config";
import { IconoRayo } from "./tarjeta-pieza";

const BASE = "/elartequeconecta/assets/catalogo";
const CURSO_DESCUENTO = "Descuento por Navidad · hasta el 31 de diciembre";
const FORMULARIO_TALLER =
  "https://docs.google.com/forms/d/e/1FAIpQLSfKp_aeGPwpa4fF2RzFAuGejDIPZDTm5svUGnof1QmB237SJw/viewform?usp=header";
const ENLACE_TALLERES = "https://www.concientic.com/elartequeconecta/#talleres";

const CURSOS = [
  {
    href: "https://www.concientic.com/elartequeconecta/escuela",
    imagen: `${BASE}/curso-escuela.webp`,
    alt: "Programa principal · Escuela de Macramé",
    titulo: "Programa principal · Escuela de Macramé",
    texto:
      "Todos los proyectos que quieres aprender, en un solo lugar: rutas guiadas, comunidad de tejedoras y acompañamiento.",
    enlace: "Explora el programa →",
  },
  {
    href: "https://www.concientic.com/elartequeconecta/bolsos",
    imagen: `${BASE}/curso-bolsos.webp`,
    alt: "Curso de Bolsos",
    titulo: "Curso de Bolsos",
    texto: "Aprende a crear bolsos artesanales con técnicas y detalles únicos.",
    enlace: "Descubre el curso →",
  },
  {
    href: "https://www.concientic.com/elartequeconecta/navidad",
    imagen: `${BASE}/curso-navidad.webp`,
    alt: "Curso de Navidad Mágica",
    titulo: "Curso de Navidad Mágica",
    texto: "Teje decoraciones cálidas y especiales para la temporada.",
    enlace: "Descubre el curso →",
  },
];

const TALLERES = [
  {
    imagen: `${BASE}/bol-santorini.webp`,
    alt: "Taller Bolso Santorini",
    nivel: "Principiante",
    titulo: "Taller Bolso Santorini",
    texto: "Dos sesiones, 6 horas en total: te llevas tu bolso terminado.",
    cuando: "📅 Sábados 5 y 12 de diciembre · 9:00 a. m. – 12:00 m.",
    etiquetaPrecio: "🎁 Precio especial · regalo de Navidad",
    precio: "$180.000",
    precioAnterior: "$225.000",
  },
  {
    imagen: `${BASE}/paris-naranja-card.webp`,
    alt: "Taller Bolso París",
    nivel: "Principiante",
    titulo: "Taller Bolso París",
    texto: "Una tarde de 4 horas y te llevas tu bolso completamente terminado.",
    cuando: "📅 Viernes 22 de enero · 2:00 – 6:00 p. m.",
    etiquetaPrecio: "🎁 Conserva el precio de 2026",
    precio: "$130.000",
    precioAnterior: "$160.000",
  },
  {
    imagen: `${BASE}/bol-tula-verona.webp`,
    alt: "Taller Tula Verona",
    nivel: "Intermedio",
    titulo: "Taller Tula Verona",
    texto: "3 sesiones de 4 horas cada una, 12 horas en total, para tejerla con tus propias manos.",
    cuando: "📅 Sábados 16, 23 y 30 de enero · 2:00 – 6:00 p. m.",
    requisito: "Debes haber realizado por lo menos el Bolso Santorini o el Bolso París.",
    etiquetaPrecio: "🎁 Conserva el precio de 2026",
    precio: "$220.000",
    precioAnterior: "$345.000",
  },
];

const PASOS = [
  { titulo: "Elige", texto: "Encuentra la pieza que te enamora en el catálogo." },
  {
    titulo: "Escríbenos",
    texto: "Toca “Pedir” y te llega un mensaje listo con el nombre de la pieza.",
  },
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
    respuesta:
      "¡Claro! Casi todas estas piezas se enseñan paso a paso en la Escuela de Macramé y en los cursos de Bolsos y Navidad Mágica.",
  },
];

export function SeccionProceso() {
  return (
    <section>
      <div className="wrap">
        <div className="process">
          <div className="eyebrow">Detrás de cada pieza</div>
          <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
            Horas de trabajo, <em>nudo a nudo.</em>
          </h2>
          <p style={{ maxWidth: 620 }}>
            Nada de esto sale de una fábrica. Cada pieza pasa por las manos de quien la teje, con
            hilos elegidos para durar.
          </p>
          <div className="process-grid">
            <figure>
              <video
                src={`${BASE}/video/prana.mp4`}
                poster={`${BASE}/video/prana.jpg`}
                autoPlay
                muted
                loop
                playsInline
              />
              <figcaption>espirales de color</figcaption>
            </figure>
            <figure>
              <video
                src={`${BASE}/video/arbolito.mp4`}
                poster={`${BASE}/video/arbolito.jpg`}
                autoPlay
                muted
                loop
                playsInline
              />
              <figcaption>detalles de temporada</figcaption>
            </figure>
            <figure>
              <video
                src={`${BASE}/video/paris.mp4`}
                poster={`${BASE}/video/paris.jpg`}
                autoPlay
                muted
                loop
                playsInline
              />
              <figcaption>acabados que se notan</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SeccionPersonalizados() {
  return (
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
          <a
            className="btn"
            href={enlaceWhatsApp(
              "Hola, El Arte que Conecta 👋 Quiero una pieza personalizada en macramé. Te cuento la idea:",
            )}
            target="_blank"
            rel="noopener"
          >
            Contar mi idea por WhatsApp
          </a>
        </div>
        <img
          src="/elartequeconecta/assets/fotos/v3_1.webp"
          alt="Piezas de macramé tejidas a mano por encargo"
          loading="lazy"
        />
      </div>
    </section>
  );
}

export function SeccionCursosYTalleres() {
  return (
    <section id="aprende" style={{ paddingTop: 10 }}>
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">¿Prefieres tejerla tú?</div>
          <h2>
            Cursos y <em>talleres</em>
          </h2>
          <p>
            Aprende a hacer estas piezas desde cero: en línea a tu ritmo o en persona en Ibagué.
          </p>
        </div>

        <h3 className="ap-h">
          Cursos virtuales <span className="ap-chip bf">-30%</span>
        </h3>
        <div className="ap-grid">
          {CURSOS.map((curso) => (
            <article className="ap-card" key={curso.href}>
              <a className="ap-img" href={curso.href}>
                <img src={curso.imagen} alt={curso.alt} loading="lazy" />
                <span className="pc-off ap-bf">
                  <IconoRayo />
                  -30%
                </span>
              </a>
              <div className="ap-body">
                <span className="pc-cat">Curso virtual · Escuela de Macramé</span>
                <h3>{curso.titulo}</h3>
                <p>{curso.texto}</p>
                <div className="ap-deal">
                  <b>30% de descuento</b>
                  <span>{CURSO_DESCUENTO}</span>
                </div>
                <a className="ap-link" href={curso.href}>
                  {curso.enlace}
                </a>
              </div>
            </article>
          ))}
        </div>

        <h3 className="ap-h" id="talleres-presenciales">
          Talleres presenciales en Ibagué <span className="ap-chip">🎁 Precios de Navidad</span>
        </h3>
        <div className="ap-grid">
          {TALLERES.map((taller) => (
            <article className="ap-card" key={taller.titulo}>
              <a className="ap-img ap-fit" href={ENLACE_TALLERES}>
                <img className="ap-bg" src={taller.imagen} alt="" aria-hidden="true" />
                <img className="ap-main" src={taller.imagen} alt={taller.alt} loading="lazy" />
                <span className="ap-feria">Precio de Navidad</span>
              </a>
              <div className="ap-body">
                <span className="pc-cat">Taller presencial · Ibagué · {taller.nivel}</span>
                <h3>{taller.titulo}</h3>
                <p>{taller.texto}</p>
                <p className="ap-when">
                  {taller.cuando}
                  <br />
                  <small>Incluye kit de insumos · ficha técnica del curso · snack</small>
                </p>
                {taller.requisito && (
                  <p className="ap-req">
                    <b>Requisito:</b> {taller.requisito}
                  </p>
                )}
                <div className="ap-price">
                  <span className="ap-pl">{taller.etiquetaPrecio}</span>
                  <b>{taller.precio}</b>
                  <s className="pr-old">{taller.precioAnterior}</s>
                </div>
                <a className="pc-wa ap-wa" href={FORMULARIO_TALLER} target="_blank" rel="noopener">
                  Inscribirme
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SeccionComoPedir() {
  return (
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
  );
}

export function SeccionAprenderTejer() {
  return (
    <section>
      <div className="wrap learn">
        <img
          src="/elartequeconecta/assets/fotos/instructora.webp"
          alt="Instructora de la Escuela de Macramé"
          loading="lazy"
        />
        <div>
          <div className="eyebrow">¿Prefieres tejerla tú?</div>
          <h2 style={{ fontSize: "clamp(1.9rem,3.6vw,2.8rem)" }}>
            Aprende a hacer estas piezas <em>desde cero</em>
          </h2>
          <p style={{ color: "var(--text)" }}>
            Casi todo lo que ves aquí se enseña paso a paso en la Escuela de Macramé y en los cursos
            de Bolsos y Navidad Mágica.
          </p>
          <a className="btn" href="https://www.concientic.com/elartequeconecta/escuela">
            Conocer la Escuela
          </a>
        </div>
      </div>
    </section>
  );
}

export function SeccionPreguntas() {
  return (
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
  );
}
