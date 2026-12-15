import type { Metadata } from "next";
import Link from "next/link";
import { PainGrid, ProfileGrid, TrustStrip } from "@/components/ecosistema/bloques";
import { FinalCTA } from "@/components/ecosistema/final-cta";
import { GuardianAvatar } from "@/components/ecosistema/guardian-avatar";
import { LabLayout } from "@/components/ecosistema/lab-layout";
import { LeadDialog } from "@/components/ecosistema/lead-dialog";
import { LeadFormPreview } from "@/components/ecosistema/lead-form-preview";
import { Reveal } from "@/components/ecosistema/reveal";
import { SectionHead } from "@/components/ecosistema/section-head";
import { ProgramasTabs } from "@/components/labs/programas-tabs";
import {
  acCierre,
  acComo,
  acFicha,
  acFormatos,
  acHero,
  acLabBar,
  acMeta,
  acMetodo,
  acParaQuien,
  acProgramas,
  acReto,
  acRuta,
} from "@/content/academia";
import "./academia.css";

export const metadata: Metadata = {
  title: { absolute: acMeta.title },
  description: acMeta.description,
  alternates: { canonical: acMeta.ruta },
  openGraph: {
    title: acMeta.title,
    description: acMeta.description,
    url: acMeta.ruta,
    images: [acMeta.imagen],
  },
};

const CAMPOS_AVISO = ["nombre", "correo"] as const;
const estiloColor = (color: string) => ({ "--c": color }) as React.CSSProperties;

function FichaEvidencia() {
  return (
    <Reveal className="ac-ficha">
      <section aria-label={acFicha.label}>
        <div className="ac-ficha__top">
          <b>{acFicha.titulo}</b>
          <small>{acFicha.etiqueta}</small>
        </div>
        <p className="ac-ficha__task">
          {acFicha.procesoLabel} <strong>{acFicha.proceso}</strong>
        </p>
        <div className="ac-ficha__grid">
          {acFicha.campos.map((campo) => (
            <div key={campo.titulo} style={estiloColor(campo.color)}>
              <span>{campo.titulo}</span>
              <p>{campo.texto}</p>
            </div>
          ))}
        </div>
        <div className="ac-ficha__arrow">
          <i>{acFicha.leccion.chip}</i>
          {acFicha.leccion.texto}
        </div>
        <p className="ac-ficha__note">{acFicha.nota}</p>
        <GuardianAvatar
          className="ac-ficha__nexo"
          slug="nexo"
          alt={acFicha.guardianAlt}
          sizes="140px"
        />
      </section>
    </Reveal>
  );
}

export default function AcademiaPage() {
  return (
    <LabLayout
      slug="academia"
      nombre={acLabBar.nombre}
      color="var(--ct-nexo)"
      anclas={acLabBar.anclas}
      cta={acLabBar.cta}
      className="lab-ac"
    >
      <div className="ac-hero">
        <div className="ct-container ac-hero__wrap">
          <div>
            <span className="eco-pill">{acHero.pill}</span>
            <h1>
              {acHero.titulo} <span className="eco-grad">{acHero.destacado}</span>
            </h1>
            <p className="ac-hero__lead">{acHero.lead}</p>
            <div className="ac-actions">
              <a className="eco-btn ac-btn-dark" href={acHero.ctaPrincipal.href}>
                <span>{acHero.ctaPrincipal.label}</span>
              </a>
              <a className="eco-btn eco-btn--line" href={acHero.ctaSecundario.href}>
                <span>{acHero.ctaSecundario.label}</span>
              </a>
            </div>
            <ul className="ac-formats" aria-label={acHero.formatosLabel}>
              {acHero.formatos.map((formato) => (
                <li key={formato.label} style={estiloColor(formato.color)}>
                  {formato.label}
                </li>
              ))}
            </ul>
          </div>
          <FichaEvidencia />
        </div>
      </div>

      <section className="ac-section ac-section--blanco" id="reto">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={acReto.pill}
              titulo={acReto.titulo}
              destacado={acReto.destacado}
              lead={acReto.lead}
            />
          </Reveal>
          <Reveal>
            <PainGrid items={acReto.items} />
          </Reveal>
        </div>
      </section>

      <section className="ac-section" id="metodo">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={acMetodo.pill}
              titulo={acMetodo.titulo}
              destacado={acMetodo.destacado}
              lead={acMetodo.lead}
            />
          </Reveal>
          <Reveal>
            <ol className="ac-flow">
              {acMetodo.pasos.map((paso, indice) => (
                <li key={paso.titulo} style={estiloColor(paso.color)}>
                  <span className="ac-flow__n" aria-hidden="true">
                    0{indice + 1}
                  </span>
                  <h3>{paso.titulo}</h3>
                  <p>{paso.texto}</p>
                  {indice < acMetodo.pasos.length - 1 ? (
                    <span className="ac-flow__arrow" aria-hidden="true">
                      →
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal className="ac-quote">
            <GuardianAvatar slug="lex" alt={acMetodo.cita.guardianAlt} sizes="60px" />
            <p>
              {acMetodo.cita.texto}
              <small>{acMetodo.cita.detalle}</small>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="ac-section ac-programas" id="programas">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              className="ac-head--claro"
              pill={acProgramas.pill}
              titulo={acProgramas.titulo}
              destacado={acProgramas.destacado}
              lead={acProgramas.lead}
            />
          </Reveal>
          <ProgramasTabs />
        </div>
      </section>

      <section className="ac-section" id="formatos">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={acFormatos.pill}
              titulo={acFormatos.titulo}
              destacado={acFormatos.destacado}
            />
          </Reveal>
          <Reveal className="ac-fmts">
            {acFormatos.formatos.map((formato) => (
              <div className="ac-fmt" key={formato.titulo} style={estiloColor(formato.color)}>
                <span className="ac-fmt__ico" aria-hidden="true">
                  {formato.ico}
                </span>
                <h3>{formato.titulo}</h3>
                <p>{formato.texto}</p>
                <small>{formato.nota}</small>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="ac-section ac-section--blanco" id="como">
        <div className="ct-container">
          <Reveal>
            <SectionHead pill={acComo.pill} titulo={acComo.titulo} destacado={acComo.destacado} />
          </Reveal>
          <Reveal className="ac-learn">
            {acComo.items.map((item) => (
              <div key={item.titulo} style={estiloColor(item.color)}>
                <div className="ac-learn__who">
                  <GuardianAvatar slug={item.guardian} alt="" sizes="48px" />
                  <h3>{item.titulo}</h3>
                </div>
                <p>{item.texto}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="ac-section ac-section--ruta" id="ruta">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={acRuta.pill}
              titulo={acRuta.titulo}
              destacado={acRuta.destacado}
              lead={acRuta.lead}
            />
          </Reveal>
          <Reveal className="ac-eco">
            {acRuta.paradas.map((parada) => {
              const actual = "actual" in parada && parada.actual;
              const contenido = (
                <>
                  <div className="ac-eco__n">{parada.etiqueta}</div>
                  <h3>{parada.titulo}</h3>
                  <p>{parada.texto}</p>
                </>
              );
              return parada.href.startsWith("/") ? (
                <Link key={parada.titulo} href={parada.href} style={estiloColor(parada.color)}>
                  {contenido}
                </Link>
              ) : (
                <a
                  key={parada.titulo}
                  href={parada.href}
                  className={actual ? "ac-eco--here" : undefined}
                  aria-current={actual ? "page" : undefined}
                  style={estiloColor(parada.color)}
                >
                  {contenido}
                </a>
              );
            })}
          </Reveal>
        </div>
      </section>

      <section className="ac-section ac-section--sin-arriba" id="para-quien">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={acParaQuien.pill}
              titulo={acParaQuien.titulo}
              destacado={acParaQuien.destacado}
            />
          </Reveal>
          <Reveal>
            <ProfileGrid perfiles={acParaQuien.perfiles} />
          </Reveal>
          <Reveal>
            <TrustStrip items={acParaQuien.garantias} />
          </Reveal>
        </div>
      </section>

      <section className="ac-section ac-section--cierre" id="inscripcion">
        <div className="ct-container">
          <Reveal>
            <FinalCTA
              titulo={acCierre.titulo}
              destacado={acCierre.destacado}
              texto={acCierre.texto}
              guardianes={acCierre.guardianes}
            >
              {/* Pregunta 8: sin botón a Hotmart hasta tener la URL real. */}
              <LeadDialog
                etiqueta={acCierre.cta}
                titulo={acCierre.dialogoTitulo}
                descripcion={acCierre.texto}
                botonClassName="eco-btn eco-btn--lab"
              >
                <LeadFormPreview campos={CAMPOS_AVISO} />
              </LeadDialog>
              <a className="eco-btn eco-btn--line" href={acCierre.secundario.href}>
                <span>{acCierre.secundario.label}</span>
              </a>
            </FinalCTA>
          </Reveal>
        </div>
      </section>
    </LabLayout>
  );
}
