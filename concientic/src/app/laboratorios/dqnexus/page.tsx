import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  HowSteps,
  PainGrid,
  ProfileGrid,
  SolutionSplit,
  TrustStrip,
} from "@/components/ecosistema/bloques";
import { FinalCTA } from "@/components/ecosistema/final-cta";
import { GuardianAvatar } from "@/components/ecosistema/guardian-avatar";
import { LabLayout } from "@/components/ecosistema/lab-layout";
import { LeadDialog } from "@/components/ecosistema/lead-dialog";
import { LeadFormPreview } from "@/components/ecosistema/lead-form-preview";
import { NetworkCanvas } from "@/components/ecosistema/network-canvas";
import { Reveal } from "@/components/ecosistema/reveal";
import { SectionHead } from "@/components/ecosistema/section-head";
import { TextoConEnfasis } from "@/components/ecosistema/texto-enfasis";
import { PruebaRapidaDQ } from "@/components/labs/prueba-rapida-dq";
import {
  bibliotecaAbierta,
  dqCierre,
  dqComo,
  dqDimensiones,
  dqFases,
  dqHero,
  dqLabBar,
  dqMeta,
  dqParaQuien,
  dqPrueba,
  dqRespaldo,
  dqResultado,
  dqReto,
  dqRuta,
  dqSolucion,
} from "@/content/dqnexus";
import "./dqnexus.css";

export const metadata: Metadata = {
  title: { absolute: dqMeta.title },
  description: dqMeta.description,
  alternates: { canonical: dqMeta.ruta },
  openGraph: {
    title: dqMeta.title,
    description: dqMeta.description,
    url: dqMeta.ruta,
    images: [dqMeta.imagen],
  },
};

const CAMPOS_LISTA = ["nombre", "correo"] as const;
const estilo = (variable: string, valor: string | number) =>
  ({ [variable]: valor }) as React.CSSProperties;

function Portada() {
  return (
    <div className="dq-hero">
      <NetworkCanvas />
      <div className="ct-container dq-hero__wrap">
        <div>
          <span className="eco-pill dq-hero__pill">{dqHero.pill}</span>
          <h1>
            {dqHero.titulo} <span className="dq-light">{dqHero.destacado}</span>
          </h1>
          <p className="dq-hero__lead">{dqHero.lead}</p>
          <div className="dq-actions">
            <a className="eco-btn eco-btn--lab" href={dqHero.ctaPrincipal.href}>
              <span>{dqHero.ctaPrincipal.label}</span>
            </a>
            <a className="eco-btn eco-btn--line" href={dqHero.ctaSecundario.href}>
              <span>{dqHero.ctaSecundario.label}</span>
            </a>
          </div>
          <ul className="dq-badges">
            {dqHero.insignias.map((insignia) => (
              <li key={insignia}>{insignia}</li>
            ))}
          </ul>
        </div>

        <Reveal className="dq-result">
          <section aria-label={dqResultado.label}>
            <div className="dq-result__top">
              <Image
                src="/brand/logo-dqnexus.png"
                alt={dqResultado.logoAlt}
                width={600}
                height={424}
                sizes="80px"
              />
              <small>{dqResultado.etiqueta}</small>
            </div>
            <div className="dq-result__idx">
              <div className="dq-ring" style={estilo("--p", dqResultado.indice)}>
                <div>{dqResultado.indice}</div>
              </div>
              <p>
                <b>{dqResultado.fase}</b>
                {dqResultado.texto}
              </p>
            </div>
            <ul className="dq-dims">
              {dqResultado.barras.map((barra) => (
                <li key={barra.slug} style={estilo("--g", barra.color)}>
                  <GuardianAvatar slug={barra.slug} alt="" sizes="28px" />
                  <span>{barra.label}</span>
                  <div className="dq-dims__bar" aria-hidden="true">
                    <i style={{ width: `${barra.valor}%` }} />
                  </div>
                  <b>{barra.valor}</b>
                </li>
              ))}
            </ul>
            <p className="dq-result__note">{dqResultado.nota}</p>
            <GuardianAvatar
              className="dq-result__det"
              slug="detective-dq"
              alt={dqResultado.guardianAlt}
              sizes="160px"
            />
          </section>
        </Reveal>
      </div>
    </div>
  );
}

export default function DQNexusPage() {
  return (
    <LabLayout
      slug="dqnexus"
      nombre={dqLabBar.nombre}
      color="var(--ct-dq)"
      anclas={dqLabBar.anclas}
      cta={dqLabBar.cta}
      className="lab-dq"
    >
      <Portada />

      <section className="dq-section" id="reto">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={dqReto.pill}
              titulo={dqReto.titulo}
              destacado={dqReto.destacado}
              lead={dqReto.lead}
            />
          </Reveal>
          <Reveal>
            <PainGrid items={dqReto.items} />
          </Reveal>
        </div>
      </section>

      <section className="dq-section dq-section--blanco" id="solucion">
        <div className="ct-container">
          <Reveal>
            <SolutionSplit
              pill={dqSolucion.pill}
              titulo={dqSolucion.titulo}
              destacado={dqSolucion.destacado}
              puntos={dqSolucion.puntos.map((punto) => ({
                color: punto.color,
                contenido:
                  "enlace" in punto ? (
                    <>
                      <TextoConEnfasis texto={punto.texto} />
                      <Link href={bibliotecaAbierta}>{punto.enlace}</Link>
                      {punto.resto}
                    </>
                  ) : (
                    <TextoConEnfasis texto={punto.texto} />
                  ),
              }))}
              cifras={dqSolucion.cifras}
            />
          </Reveal>
        </div>
      </section>

      <section className="dq-section" id="como">
        <div className="ct-container">
          <Reveal>
            <SectionHead pill={dqComo.pill} titulo={dqComo.titulo} destacado={dqComo.destacado} />
          </Reveal>
          <Reveal>
            <HowSteps pasos={dqComo.pasos} />
          </Reveal>
        </div>
      </section>

      <section className="dq-section dq-dimensiones" id="dimensiones">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              className="lab-head--marca"
              pill={dqDimensiones.pill}
              titulo={dqDimensiones.titulo}
              destacado={dqDimensiones.destacado}
              lead={dqDimensiones.lead}
            />
          </Reveal>
          <Reveal className="dq-deck">
            {dqDimensiones.tarjetas.map((tarjeta) => (
              <article className="dq-gcard" key={tarjeta.slug} style={estilo("--g", tarjeta.color)}>
                <div className="dq-gcard__art">
                  <GuardianAvatar slug={tarjeta.slug} alt={tarjeta.nombre} sizes="140px" />
                </div>
                <div className="dq-gcard__body">
                  <div className="dq-gcard__who">Con {tarjeta.nombre}</div>
                  <h3>{tarjeta.titulo}</h3>
                  <p>{tarjeta.texto}</p>
                  <q>{tarjeta.frase}</q>
                </div>
              </article>
            ))}
            <article className="dq-gcard dq-gcard--intro">
              <h3>{dqDimensiones.intro.titulo}</h3>
              <p>{dqDimensiones.intro.texto}</p>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="dq-section dq-prueba" id="prueba">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={dqPrueba.pill}
              titulo={dqPrueba.titulo}
              destacado={dqPrueba.destacado}
              lead={dqPrueba.lead}
            />
          </Reveal>
          <PruebaRapidaDQ />
        </div>
      </section>

      <section className="dq-section dq-section--fases" id="fases">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={dqFases.pill}
              titulo={dqFases.titulo}
              destacado={dqFases.destacado}
              lead={dqFases.lead}
            />
          </Reveal>
          <Reveal className="dq-phases">
            {dqFases.fases.map((fase) => (
              <div className="dq-phase" key={fase.titulo} style={estilo("--c", fase.color)}>
                <div className="dq-phase__range">{fase.rango}</div>
                <h3>{fase.titulo}</h3>
                <p>{fase.texto}</p>
              </div>
            ))}
          </Reveal>
          <Reveal className="dq-block">
            <b>{dqFases.alerta.titulo}</b> {dqFases.alerta.texto}
          </Reveal>
        </div>
      </section>

      <section className="dq-section dq-section--blanco" id="ruta">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={dqRuta.pill}
              titulo={dqRuta.titulo}
              destacado={dqRuta.destacado}
              lead={dqRuta.lead}
            />
          </Reveal>
          <Reveal className="dq-route">
            {dqRuta.paradas.map((parada) => (
              <div className="dq-stop" key={parada.titulo} style={estilo("--c", parada.color)}>
                <div className="dq-stop__dot">
                  <GuardianAvatar slug={parada.guardian} alt="" sizes="112px" />
                </div>
                <div className="dq-stop__tag">{parada.etiqueta}</div>
                <h3>{parada.titulo}</h3>
                <p>{parada.texto}</p>
                {"enlace" in parada ? (
                  <Link className="dq-stop__go" href={parada.enlace.href}>
                    {parada.enlace.label}
                  </Link>
                ) : null}
              </div>
            ))}
          </Reveal>
          <Reveal className="dq-labs-link">
            <span>{dqRuta.practicar.texto}</span>
            {dqRuta.practicar.enlaces.map((enlace) => (
              <Link key={enlace.href} href={enlace.href}>
                {enlace.label}
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="dq-section" id="para-quien">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={dqParaQuien.pill}
              titulo={dqParaQuien.titulo}
              destacado={dqParaQuien.destacado}
            />
          </Reveal>
          <Reveal>
            <ProfileGrid perfiles={dqParaQuien.perfiles} />
          </Reveal>
        </div>
      </section>

      <section className="dq-section dq-section--sin-arriba" id="respaldo">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={dqRespaldo.pill}
              titulo={dqRespaldo.titulo}
              destacado={dqRespaldo.destacado}
            />
          </Reveal>
          <Reveal className="dq-refs">
            {dqRespaldo.referencias.map((ref) => (
              <div className="dq-ref" key={ref.fuente}>
                <div className="dq-ref__src">{ref.fuente}</div>
                <h3>{ref.titulo}</h3>
                <p>{ref.texto}</p>
              </div>
            ))}
          </Reveal>
          <Reveal>
            <TrustStrip items={dqRespaldo.avisos} />
          </Reveal>
        </div>
      </section>

      <section className="dq-section dq-section--cierre" id="lista">
        <div className="ct-container">
          <Reveal>
            <FinalCTA
              titulo={dqCierre.titulo}
              destacado={dqCierre.destacado}
              texto={dqCierre.texto}
              guardianes={dqCierre.guardianes}
            >
              <LeadDialog
                etiqueta={dqCierre.cta}
                titulo={dqCierre.dialogoTitulo}
                descripcion={dqCierre.texto}
                botonClassName="eco-btn eco-btn--lab"
              >
                <LeadFormPreview campos={CAMPOS_LISTA} />
              </LeadDialog>
              <a className="eco-btn eco-btn--line" href={dqCierre.secundario.href}>
                <span>{dqCierre.secundario.label}</span>
              </a>
            </FinalCTA>
          </Reveal>
        </div>
      </section>
    </LabLayout>
  );
}
