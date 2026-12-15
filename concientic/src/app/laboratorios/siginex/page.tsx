import type { Metadata } from "next";
import Link from "next/link";
import { HowSteps, PainGrid, ProfileGrid, SolutionSplit } from "@/components/ecosistema/bloques";
import { FinalCTA } from "@/components/ecosistema/final-cta";
import { GuardianAvatar } from "@/components/ecosistema/guardian-avatar";
import { LabLayout } from "@/components/ecosistema/lab-layout";
import { Reveal } from "@/components/ecosistema/reveal";
import { SectionHead } from "@/components/ecosistema/section-head";
import { BenchmarkCurva } from "@/components/labs/siginex/benchmark-curva";
import { NormasGrid } from "@/components/labs/siginex/normas-grid";
import { Ventas } from "@/components/labs/siginex/ventas";
import {
  sxAprende,
  sxBenchmark,
  sxCierre,
  sxComo,
  sxHero,
  sxLabBar,
  sxMadurez,
  sxMeta,
  sxNormas,
  sxPerfiles,
  sxPrecios,
  sxProducto,
  sxReto,
  sxSolucion,
  sxTablero,
} from "@/content/siginex";
import "./siginex.css";

export const metadata: Metadata = {
  title: { absolute: sxMeta.title },
  description: sxMeta.description,
  alternates: { canonical: sxMeta.ruta },
  openGraph: {
    title: sxMeta.title,
    description: sxMeta.description,
    url: sxMeta.ruta,
    images: [sxMeta.imagen],
  },
};

const estilo = (variable: string, valor: string) => ({ [variable]: valor }) as React.CSSProperties;

function Portada() {
  return (
    <div className="sx-hero">
      <div className="ct-container sx-hero__wrap">
        <div>
          <span className="eco-pill">{sxHero.pill}</span>
          <h1>
            {sxHero.titulo} <span className="eco-grad">{sxHero.destacado}</span>
          </h1>
          <p className="sx-hero__lead">{sxHero.lead}</p>
          <div className="sx-actions">
            <a className="eco-btn eco-btn--lab" href={sxHero.ctaPrincipal.href}>
              <span>{sxHero.ctaPrincipal.label}</span>
            </a>
            <a className="eco-btn eco-btn--line" href={sxHero.ctaSecundario.href}>
              <span>{sxHero.ctaSecundario.label}</span>
            </a>
          </div>
          <ul className="sx-modtags" aria-label={sxHero.modulosLabel}>
            {sxHero.modulos.map((modulo) => (
              <li key={modulo.label} data-nuevo={"nuevo" in modulo ? "true" : undefined}>
                {modulo.label}
              </li>
            ))}
          </ul>
        </div>
        <Reveal className="sx-dash">
          <section aria-label={sxTablero.label}>
            <div className="sx-dash__top">
              <b>{sxTablero.titulo}</b>
              <small>{sxTablero.etiqueta}</small>
            </div>
            <div className="sx-kpis">
              {sxTablero.kpis.map((kpi) => (
                <div className="sx-kpi" key={kpi.label}>
                  <span>{kpi.label}</span>
                  <strong>
                    {kpi.valor}
                    {"unidad" in kpi ? <small>{kpi.unidad}</small> : null}
                  </strong>
                  <em>{kpi.detalle}</em>
                </div>
              ))}
            </div>
            <ul className="sx-areas">
              {sxTablero.areas.map((area) => (
                <li key={area.label} style={estilo("--c", area.color)}>
                  <span>{area.label}</span>
                  <div className="sx-areas__track" aria-hidden="true">
                    <i style={{ width: `${area.valor}%` }} />
                  </div>
                  <b>{area.valor}%</b>
                </li>
              ))}
            </ul>
            <p className="sx-dash__note">{sxTablero.nota}</p>
            <GuardianAvatar
              className="sx-dash__locky"
              slug="locky"
              alt={sxTablero.guardianAlt}
              sizes="120px"
            />
          </section>
        </Reveal>
      </div>
    </div>
  );
}

function Producto() {
  return (
    <section className="sx-section sx-producto" id="producto">
      <div className="ct-container">
        <Reveal>
          <SectionHead
            className="sx-head--claro"
            pill={sxProducto.pill}
            titulo={sxProducto.titulo}
            destacado={sxProducto.destacado}
            lead={sxProducto.lead}
          />
        </Reveal>
        <Reveal className="sx-cards">
          {sxProducto.tarjetas.map((tarjeta) => (
            <article
              className="sx-card"
              key={tarjeta.titulo}
              data-guardian={tarjeta.guardian}
              style={estilo("--g", tarjeta.color)}
            >
              {"nuevo" in tarjeta ? (
                <span className="sx-card__nuevo">{sxProducto.etiquetaNuevo}</span>
              ) : null}
              <div className="sx-card__who">
                <GuardianAvatar slug={tarjeta.guardian} alt="" sizes="44px" />
                <small>Con {tarjeta.nombre}</small>
              </div>
              <h3>{tarjeta.titulo}</h3>
              <p>{tarjeta.texto}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Benchmark() {
  return (
    <section className="sx-section" id="benchmark">
      <div className="ct-container">
        <Reveal>
          <SectionHead
            pill={sxBenchmark.pill}
            titulo={sxBenchmark.titulo}
            destacado={sxBenchmark.destacado}
            lead={sxBenchmark.lead}
          />
        </Reveal>
        <div className="sx-bench">
          <Reveal>
            <BenchmarkCurva />
          </Reveal>
          <Reveal className="sx-rules">
            {sxBenchmark.reglas.map((regla) => (
              <div key={regla.titulo} style={estilo("--c", regla.color)}>
                <b>{regla.titulo}</b> {regla.texto}
              </div>
            ))}
          </Reveal>
        </div>
        <Reveal className="sx-maturity">
          <h3>{sxMadurez.titulo}</h3>
          <p>{sxMadurez.texto}</p>
          <ol className="sx-steps5" aria-label={sxMadurez.ariaLabel}>
            {sxMadurez.niveles.map((nivel) => (
              <li
                key={nivel.n}
                style={estilo("--c", nivel.color)}
                data-siginex={"siginex" in nivel ? "true" : undefined}
              >
                <div className="sx-steps5__bar">
                  <b>{nivel.n}</b>
                  {nivel.nombre}
                </div>
                <p>{nivel.descripcion}</p>
                <ul className="sx-steps5__chips">
                  {"siginex" in nivel ? (
                    <li className="sx-steps5__producto">{sxMadurez.producto}</li>
                  ) : null}
                  {nivel.origenes.map((origen) => (
                    <li key={origen.origen}>
                      {origen.cantidad} · {origen.origen}
                    </li>
                  ))}
                  {"nota" in nivel ? <li className="sx-steps5__nota">{nivel.nota}</li> : null}
                </ul>
              </li>
            ))}
          </ol>
          <small>{sxMadurez.fuente}</small>
        </Reveal>
      </div>
    </section>
  );
}

function Precios() {
  return (
    <section className="sx-section sx-precios" id="precios">
      <div className="ct-container">
        <Reveal>
          <SectionHead
            pill={sxPrecios.pill}
            titulo={sxPrecios.titulo}
            destacado={sxPrecios.destacado}
          />
        </Reveal>
        <Reveal className="sx-plans">
          {sxPrecios.planes.map((plan) => (
            <div
              key={plan.nombre}
              className={`sx-plan${"destacado" in plan ? " sx-plan--pop" : ""}`}
            >
              {"etiqueta" in plan ? <span className="sx-plan__tag">{plan.etiqueta}</span> : null}
              <h3>{plan.nombre}</h3>
              <div className="sx-plan__price">
                {plan.precio}
                {"precioDetalle" in plan ? <small> {plan.precioDetalle}</small> : null}
              </div>
              <p className="sx-plan__sub">{plan.sub}</p>
              <ul>
                {plan.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="sx-plan__accion">
                {plan.accion.tipo === "demo" ? (
                  <a className="eco-btn eco-btn--line" href={plan.accion.href}>
                    <span>{plan.accion.label}</span>
                  </a>
                ) : (
                  <Ventas
                    plan={plan.accion.plan}
                    botonClassName={
                      "destacado" in plan ? "eco-btn eco-btn--lab" : "eco-btn sx-btn-dark"
                    }
                  />
                )}
              </div>
            </div>
          ))}
        </Reveal>
        <p className="sx-fine">{sxPrecios.nota}</p>
      </div>
    </section>
  );
}

export default function SiginexPage() {
  return (
    <LabLayout
      slug="siginex"
      nombre={sxLabBar.nombre}
      color="#0077FF"
      anclas={sxLabBar.anclas}
      cta={sxLabBar.cta}
      className="lab-sx"
    >
      <Portada />

      <section className="sx-section sx-section--blanco" id="problema">
        <div className="ct-container">
          <Reveal>
            <SectionHead pill={sxReto.pill} titulo={sxReto.titulo} destacado={sxReto.destacado} />
          </Reveal>
          <Reveal>
            <PainGrid items={sxReto.items} />
          </Reveal>
        </div>
      </section>

      <section className="sx-section" id="solucion">
        <div className="ct-container">
          <Reveal>
            <SolutionSplit
              pill={sxSolucion.pill}
              titulo={sxSolucion.titulo}
              destacado={sxSolucion.destacado}
              lead={sxSolucion.lead}
              puntos={sxSolucion.puntos.map((punto) => ({
                color: punto.color,
                ico: punto.ico,
                contenido: <b>{punto.texto}</b>,
              }))}
              cifras={sxSolucion.cifras}
            />
          </Reveal>
        </div>
      </section>

      <section className="sx-section sx-section--blanco" id="como">
        <div className="ct-container">
          <Reveal>
            <SectionHead pill={sxComo.pill} titulo={sxComo.titulo} destacado={sxComo.destacado} />
          </Reveal>
          <Reveal>
            <HowSteps pasos={sxComo.pasos} />
          </Reveal>
        </div>
      </section>

      <Producto />
      <Benchmark />

      <section className="sx-section sx-section--blanco" id="normas">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={sxNormas.pill}
              titulo={sxNormas.titulo}
              destacado={sxNormas.destacado}
            />
          </Reveal>
          <Reveal>
            <NormasGrid />
          </Reveal>
          <p className="sx-hint">{sxNormas.pista}</p>
        </div>
      </section>

      <section className="sx-section" id="perfiles">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={sxPerfiles.pill}
              titulo={sxPerfiles.titulo}
              destacado={sxPerfiles.destacado}
            />
          </Reveal>
          <Reveal>
            <ProfileGrid perfiles={sxPerfiles.perfiles} />
          </Reveal>
        </div>
      </section>

      <Precios />

      <section className="sx-section sx-section--sin-arriba" id="aprende">
        <div className="ct-container">
          <Reveal className="sx-learn">
            <GuardianAvatar className="sx-learn__img" slug="detective-dq" alt="" sizes="80px" />
            <div>
              <h3>{sxAprende.titulo}</h3>
              <p>{sxAprende.texto}</p>
            </div>
            <Link className="eco-btn sx-btn-dark" href={sxAprende.cta.href}>
              <span>{sxAprende.cta.label}</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="sx-section sx-section--cierre">
        <div className="ct-container">
          <Reveal>
            <FinalCTA
              titulo={sxCierre.titulo}
              destacado={sxCierre.destacado}
              texto={sxCierre.texto}
              guardianes={sxCierre.guardianes}
            >
              <a className="eco-btn eco-btn--lab" href={sxCierre.demo.href}>
                <span>{sxCierre.demo.label}</span>
              </a>
              <Ventas plan={sxCierre.plan} botonClassName="eco-btn eco-btn--line" />
            </FinalCTA>
          </Reveal>
        </div>
      </section>
    </LabLayout>
  );
}
