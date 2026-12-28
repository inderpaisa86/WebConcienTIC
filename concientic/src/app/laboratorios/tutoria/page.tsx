import type { Metadata } from "next";
import Link from "next/link";
import { FinalCTA } from "@/components/ecosistema/final-cta";
import { GuardianAvatar } from "@/components/ecosistema/guardian-avatar";
import { LabLayout } from "@/components/ecosistema/lab-layout";
import { LeadDialog } from "@/components/ecosistema/lead-dialog";
import { LeadFormPreview } from "@/components/ecosistema/lead-form-preview";
import { Reveal } from "@/components/ecosistema/reveal";
import { SectionHead } from "@/components/ecosistema/section-head";
import { LineaTiempoIA } from "@/components/labs/linea-tiempo-ia";
import { Diagnostico } from "@/components/tutoria/diagnostico";
import {
  rutaApp,
  tuCierre,
  tuEjes,
  tuEvolucion,
  tuFamilias,
  tuFunciona,
  tuHero,
  tuHistoria,
  tuLabBar,
  tuMeta,
  tuResponsable,
} from "@/content/tutoria";
import { capsulas, ejes, familias, ordenEjes, retosPorFamilia } from "@/lib/tutoria/datos";
import type { FamiliaId } from "@/lib/tutoria/tipos";
import "./tutoria.css";

export const metadata: Metadata = {
  title: { absolute: tuMeta.title },
  description: tuMeta.description,
  alternates: { canonical: tuMeta.ruta },
  openGraph: {
    title: tuMeta.title,
    description: tuMeta.description,
    url: tuMeta.ruta,
    images: [tuMeta.imagen],
  },
};

const CAMPOS_PILOTO = ["nombre", "correo", "organizacion"] as const;
const COLORES_EJE = {
  E: "var(--ct-byte)",
  I: "var(--ct-nexo)",
  H: "var(--ct-lex)",
} as const;
const estiloColor = (color: string) => ({ "--c": color }) as React.CSSProperties;

export default function TutoriaPage() {
  return (
    <LabLayout
      slug="tutoria"
      nombre={tuLabBar.nombre}
      color="var(--ct-byte)"
      anclas={tuLabBar.anclas}
      cta={tuLabBar.cta}
      className="lab-tu"
    >
      <div className="tu-hero">
        <div className="ct-container tu-hero__wrap">
          <div>
            <span className="eco-pill tu-hero__pill">{tuHero.pill}</span>
            <h1>
              {tuHero.titulo} <span className="tu-light">{tuHero.destacado}</span>
            </h1>
            <p className="tu-hero__lead">{tuHero.lead}</p>
            <p className="tu-hero__nota">{tuHero.nota}</p>
            <div className="tu-actions">
              <a className="eco-btn eco-btn--lab" href={tuHero.ctaPrincipal.href}>
                <span>{tuHero.ctaPrincipal.label}</span>
              </a>
              <a className="eco-btn eco-btn--line" href={tuHero.ctaSecundario.href}>
                <span>{tuHero.ctaSecundario.label}</span>
              </a>
            </div>
          </div>
          <div id="diagnostico" className="tu-diag">
            <Diagnostico enlaceRuta={rutaApp} />
          </div>
        </div>
      </div>

      <section className="tu-section tu-section--blanco" id="ejes">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={tuEjes.pill}
              titulo={tuEjes.titulo}
              destacado={tuEjes.destacado}
              lead={tuEjes.lead}
            />
          </Reveal>
          <Reveal className="tu-ejes">
            {ordenEjes.map((eje) => {
              const delEje = capsulas.filter((c) => c.eje === eje);
              return (
                <div key={eje} className="tu-eje" style={estiloColor(COLORES_EJE[eje])}>
                  <GuardianAvatar slug={ejes[eje].gu} alt="" sizes="64px" />
                  <h3>{ejes[eje].n}</h3>
                  <p className="tu-eje__n">
                    {delEje.length} {tuEjes.cierre}
                  </p>
                  <ul>
                    {delEje.map((capsula) => (
                      <li key={capsula.id}>{capsula.titulo}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      <section className="tu-section" id="oficio">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={tuFamilias.pill}
              titulo={tuFamilias.titulo}
              destacado={tuFamilias.destacado}
              lead={tuFamilias.lead}
            />
          </Reveal>
          <Reveal>
            <ul className="tu-familias">
              {(Object.keys(familias) as FamiliaId[]).map((id) => (
                <li key={id}>
                  <b>{familias[id]}</b>
                  <span>{retosPorFamilia[id].length} retos guiados</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="tu-section tu-section--blanco" id="funciona">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={tuFunciona.pill}
              titulo={tuFunciona.titulo}
              destacado={tuFunciona.destacado}
            />
          </Reveal>
          <Reveal>
            <ol className="tu-loop tu-loop--tres">
              {tuFunciona.pasos.map((paso, indice) => (
                <li key={paso.titulo} style={estiloColor(paso.color)}>
                  <span className="tu-loop__n" aria-hidden="true">
                    {indice + 1}
                  </span>
                  <h3>{paso.titulo}</h3>
                  <p>{paso.texto}</p>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal>
            <p className="tu-loop__note">{tuFunciona.nota}</p>
          </Reveal>
        </div>
      </section>

      <section className="tu-section" id="evolucion">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={tuEvolucion.pill}
              titulo={tuEvolucion.titulo}
              destacado={tuEvolucion.destacado}
              lead={tuEvolucion.lead}
            />
          </Reveal>
          <Reveal className="tu-ladder">
            {tuEvolucion.peldanos.map((peldano, indice) => (
              <div
                key={peldano.titulo}
                className={`tu-rung tu-rung--${indice + 1}`}
                style={estiloColor(peldano.color)}
              >
                {"nuevo" in peldano ? <span className="tu-rung__tag">{peldano.nuevo}</span> : null}
                <div className="tu-rung__n">{peldano.etiqueta}</div>
                <h3>{peldano.titulo}</h3>
                <p>{peldano.texto}</p>
                {"enlace" in peldano ? (
                  <Link href={peldano.enlace.href}>{peldano.enlace.label}</Link>
                ) : null}
                {"guardianAlt" in peldano ? (
                  <GuardianAvatar slug="byte" alt={peldano.guardianAlt} sizes="80px" />
                ) : null}
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="tu-section tu-historia" id="historia">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              className="tu-head--claro"
              pill={tuHistoria.pill}
              titulo={tuHistoria.titulo}
              destacado={tuHistoria.destacado}
              lead={tuHistoria.lead}
            />
          </Reveal>
          <LineaTiempoIA />
        </div>
      </section>

      <section className="tu-section tu-section--sin-arriba" id="responsable">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={tuResponsable.pill}
              titulo={tuResponsable.titulo}
              destacado={tuResponsable.destacado}
            />
          </Reveal>
          <Reveal className="tu-care">
            {tuResponsable.items.map((item) => (
              <div key={item.titulo} style={estiloColor(item.color)}>
                <GuardianAvatar slug={item.guardian} alt="" sizes="52px" />
                <h3>{item.titulo}</h3>
                <p>{item.texto}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="tu-section tu-section--cierre" id="lista">
        <div className="ct-container">
          <Reveal>
            <FinalCTA
              titulo={tuCierre.titulo}
              destacado={tuCierre.destacado}
              texto={tuCierre.texto}
              guardianes={tuCierre.guardianes}
            >
              <Link className="eco-btn eco-btn--lab" href={tuCierre.tutor.href}>
                <span>{tuCierre.tutor.cta}</span>
              </Link>
              <LeadDialog
                etiqueta={tuCierre.piloto.cta}
                titulo={tuCierre.piloto.dialogoTitulo}
                botonClassName="eco-btn eco-btn--line"
              >
                <LeadFormPreview campos={CAMPOS_PILOTO} />
              </LeadDialog>
            </FinalCTA>
          </Reveal>
        </div>
      </section>
    </LabLayout>
  );
}
