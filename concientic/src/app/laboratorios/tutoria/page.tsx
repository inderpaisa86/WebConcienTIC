import type { Metadata } from "next";
import Link from "next/link";
import { FinalCTA } from "@/components/ecosistema/final-cta";
import { GuardianAvatar } from "@/components/ecosistema/guardian-avatar";
import { LabLayout } from "@/components/ecosistema/lab-layout";
import { LeadDialog } from "@/components/ecosistema/lead-dialog";
import { LeadFormPreview } from "@/components/ecosistema/lead-form-preview";
import { NetworkCanvas } from "@/components/ecosistema/network-canvas";
import { Reveal } from "@/components/ecosistema/reveal";
import { SectionHead } from "@/components/ecosistema/section-head";
import { ChatDemo } from "@/components/labs/chat-demo";
import { LineaTiempoIA } from "@/components/labs/linea-tiempo-ia";
import { OrquestadorGuardianes } from "@/components/labs/orquestador-guardianes";
import { SelectorRoles } from "@/components/labs/selector-roles";
import { roles } from "@/content/tutoria-roles";
import {
  tuChat,
  tuCierre,
  tuEntrenamiento,
  tuEvolucion,
  tuHero,
  tuHistoria,
  tuLabBar,
  tuMeta,
  tuResponsable,
  tuRoles,
  tuSesion,
} from "@/content/tutoria";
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

const CAMPOS_TUTOR = ["nombre", "correo", "rol"] as const;
const CAMPOS_PILOTO = ["nombre", "correo", "organizacion"] as const;
const OPCIONES_ROL = roles.map((rol) => rol.n);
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
        <NetworkCanvas />
        <div className="ct-container tu-hero__wrap">
          <div>
            <span className="eco-pill tu-hero__pill">{tuHero.pill}</span>
            <h1>
              {tuHero.titulo} <span className="tu-light">{tuHero.destacado}</span>
            </h1>
            <p className="tu-hero__lead">{tuHero.lead}</p>
            <div className="tu-actions">
              <a className="eco-btn eco-btn--lab" href={tuHero.ctaPrincipal.href}>
                <span>{tuHero.ctaPrincipal.label}</span>
              </a>
              <a className="eco-btn eco-btn--line" href={tuHero.ctaSecundario.href}>
                <span>{tuHero.ctaSecundario.label}</span>
              </a>
            </div>
            <ul className="tu-roles-mini" aria-label={tuHero.rolesLabel}>
              {tuHero.roles.map((rol) => (
                <li key={rol}>{rol}</li>
              ))}
            </ul>
          </div>
          <ChatDemo
            label={tuChat.label}
            nombre={tuChat.nombre}
            rotulo={tuChat.rotulo}
            mensajes={tuChat.mensajes}
          />
        </div>
      </div>

      <section className="tu-section tu-section--blanco" id="evolucion">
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

      <section className="tu-section" id="roles">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={tuRoles.pill}
              titulo={tuRoles.titulo}
              destacado={tuRoles.destacado}
              lead={tuRoles.lead}
            />
          </Reveal>
          <SelectorRoles />
        </div>
      </section>

      <section className="tu-section tu-section--blanco" id="entrenamiento">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={tuEntrenamiento.pill}
              titulo={tuEntrenamiento.titulo}
              destacado={tuEntrenamiento.destacado}
              lead={tuEntrenamiento.lead}
            />
          </Reveal>
          <Reveal>
            <OrquestadorGuardianes
              fuentes={tuEntrenamiento.fuentes}
              nucleo={tuEntrenamiento.nucleo}
              salidas={tuEntrenamiento.salidas}
            />
          </Reveal>
        </div>
      </section>

      <section className="tu-section" id="sesion">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={tuSesion.pill}
              titulo={tuSesion.titulo}
              destacado={tuSesion.destacado}
            />
          </Reveal>
          <Reveal>
            <ol className="tu-loop">
              {tuSesion.pasos.map((paso, indice) => (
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
            <p className="tu-loop__note">{tuSesion.nota}</p>
          </Reveal>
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
              <LeadDialog
                etiqueta={tuCierre.tutor.cta}
                titulo={tuCierre.tutor.dialogoTitulo}
                botonClassName="eco-btn eco-btn--lab"
              >
                <LeadFormPreview campos={CAMPOS_TUTOR} opcionesRol={OPCIONES_ROL} />
              </LeadDialog>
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
