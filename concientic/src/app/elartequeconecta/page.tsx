import Image from "next/image";
import { preload } from "react-dom";

import styles from "./elartequeconecta.module.css";
import navidad from "./navidad.module.css";
import { HeroVideo } from "./hero-video";
import { VigenteNavidad } from "./navidad-vigente";
import { Reveal } from "./reveal";
import TalleresPresenciales from "@/components/elartequeconecta/TalleresPresenciales";

const HOTMART_URL = "https://elartequeconecta.hotmart.host/";

const PAGE_URL = "https://www.concientic.com/elartequeconecta";

const WHATSAPP_URL =
  "https://wa.me/573133072355?text=Hola%2C%20El%20Arte%20que%20Conecta%20%F0%9F%91%8B%20Quiero%20una%20pieza%20tejida%20por%20las%20alumnas%20de%20la%20escuela.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "El Arte que Conecta",
  description:
    "Escuela de macramé online: programa principal, cursos de bolsos y Navidad, catálogo de piezas y una comunidad artesanal.",
  url: PAGE_URL,
  image: "https://www.concientic.com/elartequeconecta/logomacrame.jpg",
  sameAs: [HOTMART_URL],
};

export default function ElArteQueConectaPage() {
  // El póster del video de portada suele ser el LCP: se pide cuanto antes y con prioridad alta.
  preload("/elartequeconecta/assets/catalogo/video/hero.jpg", {
    as: "image",
    fetchPriority: "high",
  });

  return (
    <div className={styles.page} id="inicio">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a className={styles.skip} href="#contenido">
        Saltar al contenido
      </a>

      <VigenteNavidad>
        <div className={navidad.xmBar}>
          🎄 <b>Navidad en El Arte que Conecta:</b> 30% en formación virtual · precios especiales
          en talleres presenciales · <a href="#navidad">Ver ofertas</a>
        </div>
      </VigenteNavidad>

      <header className={styles.siteHeader}>
        <div className={`${styles.wrap} ${styles.nav}`}>
          <a className={styles.brand} href="#inicio">
            <span aria-hidden="true">♥</span> El Arte que Conecta
          </a>
          <nav aria-label="Principal">
            <a href="#escuela">La escuela</a>
            <a href="#talleres">Talleres presenciales</a>
            <VigenteNavidad>
              <a className={navidad.xmNavLink} href="#navidad">
                🎄 Navidad
              </a>
            </VigenteNavidad>
            <a href="#comunidad">Comunidad</a>
            <a className={styles.navBtn} href="/elartequeconecta/catalogo">
              Ver catálogo
            </a>
          </nav>
        </div>
      </header>

      <main id="contenido">
        {/* Portada */}
        <section className={styles.hx} aria-label="Portada">
          <Image
            className={styles.hxLeafL}
            src="/elartequeconecta/hoja-izq.webp"
            width={120}
            height={24}
            alt=""
            aria-hidden="true"
          />
          <Image
            className={styles.hxLeafT}
            src="/elartequeconecta/hoja-sup.webp"
            width={165}
            height={150}
            alt=""
            aria-hidden="true"
          />
          <div className={`${styles.wrap} ${styles.hxGrid}`}>
            <div className={`${styles.hxCopy} ${styles.rise}`}>
              <VigenteNavidad>
                <a className={navidad.xmChip} href="#navidad">
                  🎄 Navidad: 30% en cursos virtuales
                </a>
              </VigenteNavidad>
              <p className={styles.eyebrow}>El Arte que Conecta</p>
              <div className={styles.hxDiv} aria-hidden="true">
                <span className={styles.hxLine} />
                <svg viewBox="0 0 24 24" width="26" height="26">
                  <path
                    d="M12 20.5s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.9c0 5.4-7.5 10-7.5 10Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                </svg>
                <span className={styles.hxLine} />
              </div>
              <h1>
                Teje momentos.
                <br />
                <em className={styles.hxHl}>Crea con el corazón.</em>
              </h1>
              <p>
                Aprende macramé, desarrolla tu creatividad y transforma hilos en piezas llenas de
                significado. A tu ritmo, desde donde estés.
              </p>
              <div className={styles.actions}>
                <a className={styles.btn} href="/elartequeconecta/escuela">
                  Conoce la escuela <span aria-hidden="true">→</span>
                </a>
                <a className={`${styles.btn} ${styles.btnOutline}`} href="#talleres">
                  Talleres presenciales
                </a>
              </div>
            </div>
            <div className={`${styles.hxMedia} ${styles.rise} ${styles.rise2}`}>
              <svg className={styles.hxSpark} viewBox="0 0 60 50" aria-hidden="true">
                <path
                  d="M8 30 4 10M24 22l2-20M38 26 50 8M44 40l14-8"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
              <HeroVideo />
            </div>
          </div>
        </section>

        {/* Navidad (solo durante la campaña, hasta el 31 de diciembre de 2026) */}
        <VigenteNavidad>
          <section id="navidad" className={navidad.xm} aria-label="Ofertas de Navidad">
            <div className={styles.wrap}>
              <div className={navidad.xmHead}>
                <span className={navidad.xmSpark}>
                  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"
                    />
                  </svg>
                  Temporada de Navidad
                  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M12 1.5l2.6 6.6 7 .5-5.4 4.5 1.7 6.9L12 16.2 6.1 20l1.7-6.9L2.4 8.6l7-.5z"
                    />
                  </svg>
                </span>
                <h2>
                  Regala y regálate <em>el arte de tejer</em>
                </h2>
                <p>
                  Hasta el 31 de diciembre: aprende en línea con descuento o ven a tejer en persona
                  con precios especiales de Navidad.
                </p>
              </div>
              <div className={navidad.xmGrid}>
                <article className={navidad.xmCard}>
                  <div className={navidad.xmTop}>
                    <span className={navidad.xmPct}>-30%</span>
                    <div>
                      <span className={navidad.xmEyebrow}>Formación virtual</span>
                      <h3>30% de descuento en la Escuela y los cursos</h3>
                    </div>
                  </div>
                  <ul className={navidad.xmList}>
                    <li>
                      <span>Programa principal</span>
                      <b>USD 67,90</b>
                      <s>USD 97</s>
                    </li>
                    <li>
                      <span>Curso de Bolsos</span>
                      <b>USD 40,60</b>
                      <s>USD 58</s>
                    </li>
                    <li>
                      <span>Navidad Mágica</span>
                      <b>USD 40,60</b>
                      <s>USD 58</s>
                    </li>
                  </ul>
                  <p className={navidad.xmNote}>
                    Video tutoriales paso a paso, acceso a la comunidad privada, ¡7 días de garantía!
                  </p>
                  <a className={`${styles.btn} ${navidad.xmBtn}`} href="#escuela">
                    Ver cursos con 30%
                  </a>
                </article>
                <article className={navidad.xmCard}>
                  <div className={navidad.xmTop}>
                    <span className={`${navidad.xmPct} ${navidad.xmGift}`}>🎁</span>
                    <div>
                      <span className={navidad.xmEyebrow}>Talleres presenciales · Ibagué</span>
                      <h3>Precios especiales de Navidad</h3>
                    </div>
                  </div>
                  <ul className={navidad.xmList}>
                    <li>
                      <span>Taller Bolso Santorini</span>
                      <b>$180.000</b>
                      <s>$225.000</s>
                    </li>
                    <li>
                      <span>Taller Bolso París</span>
                      <b>$130.000</b>
                      <s>$160.000</s>
                    </li>
                    <li>
                      <span>Taller Tula Verona</span>
                      <b>$220.000</b>
                      <s>$345.000</s>
                    </li>
                  </ul>
                  <p className={navidad.xmNote}>
                    Incluye kit de insumos · ficha técnica del curso · snack · cupos limitados.
                  </p>
                  <a className={`${styles.btn} ${styles.btnOutline} ${navidad.xmBtn}`} href="#talleres">
                    Ver agenda y fechas
                  </a>
                </article>
              </div>
            </div>
          </section>
        </VigenteNavidad>

        {/* Programas */}
        <section className={styles.section} id="escuela">
          <div className={`${styles.wrap} ${styles.escuelaWrap}`}>
            <div className={styles.sectionHead}>
              <p className={styles.eyebrow}>Aprende y crea</p>
              <h2>Un universo de hilos y posibilidades</h2>
              <p>Encuentra inspiración, formación y proyectos para acompañar tu camino creativo.</p>
            </div>
            <div className={styles.tiles}>
              <Reveal as="article" className={styles.tile}>
                <div className={`${styles.media} ${navidad.mediaRel}`}>
                  <VigenteNavidad>
                    <span className={navidad.offTag}>-30%</span>
                  </VigenteNavidad>
                  <Image
                    src="/elartequeconecta/programa.webp"
                    sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 380px"
                    width={1000}
                    height={723}
                    loading="lazy"
                    alt="Instructora sentada junto a piezas de macramé en su taller"
                  />
                </div>
                <div className={styles.tileBody}>
                  <h3>Programa principal</h3>
                  <p>Todos los proyectos que quieres aprender, en un solo lugar.</p>
                  <VigenteNavidad>
                    <span className={navidad.tilePrice}>
                      <b>USD 67,90</b> <s>USD 97</s> · hasta el 31 de diciembre
                    </span>
                  </VigenteNavidad>
                  <a className={styles.tileLink} href="/elartequeconecta/escuela">
                    Explora el programa <span aria-hidden="true">→</span>
                  </a>
                </div>
              </Reveal>
              <Reveal as="article" className={styles.tile} delay={120}>
                <div className={`${styles.media} ${navidad.mediaRel}`}>
                  <VigenteNavidad>
                    <span className={navidad.offTag}>-30%</span>
                  </VigenteNavidad>
                  <Image
                    src="/elartequeconecta/bolsos.webp"
                    sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 380px"
                    width={1000}
                    height={667}
                    loading="lazy"
                    alt="Tres bolsos de macramé exhibidos en maniquí y soportes"
                  />
                </div>
                <div className={styles.tileBody}>
                  <h3>Curso de Bolsos</h3>
                  <p>Aprende a crear bolsos artesanales con técnicas y detalles únicos.</p>
                  <VigenteNavidad>
                    <span className={navidad.tilePrice}>
                      <b>USD 40,60</b> <s>USD 58</s> · hasta el 31 de diciembre
                    </span>
                  </VigenteNavidad>
                  <a className={styles.tileLink} href="/elartequeconecta/bolsos">
                    Descubre el curso <span aria-hidden="true">→</span>
                  </a>
                </div>
              </Reveal>
              <Reveal as="article" className={styles.tile} delay={240}>
                <div className={`${styles.media} ${navidad.mediaRel}`}>
                  <VigenteNavidad>
                    <span className={navidad.offTag}>-30%</span>
                  </VigenteNavidad>
                  <Image
                    src="/elartequeconecta/navidad.webp"
                    sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 380px"
                    width={1000}
                    height={626}
                    loading="lazy"
                    alt="Instructora junto a árboles de Navidad tejidos en macramé"
                  />
                </div>
                <div className={styles.tileBody}>
                  <h3>Curso de Navidad</h3>
                  <p>Teje decoraciones cálidas y especiales para la temporada.</p>
                  <VigenteNavidad>
                    <span className={navidad.tilePrice}>
                      <b>USD 40,60</b> <s>USD 58</s> · hasta el 31 de diciembre
                    </span>
                  </VigenteNavidad>
                  <a className={styles.tileLink} href="/elartequeconecta/navidad">
                    Descubre el curso <span aria-hidden="true">→</span>
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Talleres presenciales (Ibagué) */}
        <TalleresPresenciales />

        {/* Catálogo (resumen con enlace al catálogo completo) */}
        <section id="catalogo" className={styles.cpromo}>
          <div className={`${styles.wrap} ${styles.cpGrid}`}>
            <div className={styles.cpMosaic}>
              <figure>
                <Image
                  src="/elartequeconecta/assets/catalogo/paris-naranja-card.webp"
                  alt="Bolsos París en macramé tejido a mano por alumnas de la escuela"
                  fill
                  sizes="(max-width: 820px) 90vw, 260px"
                  loading="lazy"
                />
                <figcaption>Bolsos París</figcaption>
              </figure>
              <figure>
                <Image
                  src="/elartequeconecta/assets/catalogo/bol-santorini.webp"
                  alt="Bolso Santorini en macramé tejido a mano por alumnas de la escuela"
                  fill
                  sizes="(max-width: 820px) 90vw, 200px"
                  loading="lazy"
                  className={styles.cpPosSantorini}
                />
                <figcaption>Bolso Santorini</figcaption>
              </figure>
              <figure>
                <Image
                  src="/elartequeconecta/assets/catalogo/portamacetas.webp"
                  alt="Portamacetas en macramé tejido a mano por alumnas de la escuela"
                  fill
                  sizes="(max-width: 820px) 90vw, 200px"
                  loading="lazy"
                  className={styles.cpPosPortamacetas}
                />
                <figcaption>Portamacetas</figcaption>
              </figure>
            </div>
            <div className={styles.cpText}>
              <p className={styles.eyebrow}>Catálogo · hecho a mano en Ibagué</p>
              <h2>
                Cada pieza la tejió <em>una alumna de nuestra escuela</em>
              </h2>
              <p>
                Bolsos y piezas tejidas a mano por la comunidad de la Escuela de Macramé en Ibagué.{" "}
                <b>Con tu compra apoyas el talento de tejedoras locales.</b>
              </p>
              <VigenteNavidad>
                <p className={navidad.cpPromo}>
                  🎄 <b>Descuento por Navidad:</b> precios especiales hasta el 31 de diciembre
                </p>
              </VigenteNavidad>
              <div className={styles.cpCta}>
                <a className={styles.btn} href="/elartequeconecta/catalogo">
                  Ver el catálogo
                </a>
                <a
                  className={`${styles.btn} ${styles.btnOutline}`}
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener"
                >
                  Pedir por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Comunidad */}
        <section className={styles.communitySection} id="comunidad">
          <div className={`${styles.wrap} ${styles.communityGrid}`}>
            <Reveal className={styles.communityVisual}>
              <Image
                src="/elartequeconecta/comunidad-circulo.webp"
                sizes="(max-width: 767px) 78vw, 460px"
                width={208}
                height={208}
                loading="lazy"
                alt="Ilustración de la comunidad El Arte que Conecta"
              />
            </Reveal>
            <Reveal className={styles.communityCopy} delay={120}>
              <p className={styles.eyebrow}>Hilos que nos unen</p>
              <h2>Tu creatividad merece un espacio.</h2>
              <p>Aprende, comparte y crea junto a nuestra comunidad.</p>
              <a className={styles.btn} href={HOTMART_URL} target="_blank" rel="noopener">
                Únete a El Arte que Conecta
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <p>
            El Arte que Conecta · Tejemos creatividad, calma y comunidad{" "}
            <span className={styles.heart} aria-hidden="true">
              ♥
            </span>
          </p>
          <p>© {new Date().getFullYear()} El Arte que Conecta</p>
        </div>
      </footer>
    </div>
  );
}
