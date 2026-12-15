import type { Metadata } from "next";
import Link from "next/link";
import { HowSteps, PainGrid, ProfileGrid, SolutionSplit } from "@/components/ecosistema/bloques";
import { FinalCTA } from "@/components/ecosistema/final-cta";
import { GuardianAvatar } from "@/components/ecosistema/guardian-avatar";
import { LabLayout } from "@/components/ecosistema/lab-layout";
import { Reveal } from "@/components/ecosistema/reveal";
import { SectionHead } from "@/components/ecosistema/section-head";
import { TextoConEnfasis } from "@/components/ecosistema/texto-enfasis";
import { ComparativaTiempos } from "@/components/labs/comparativa-tiempos";
import { RutaPasoAPaso } from "@/components/labs/ruta-paso-a-paso";
import {
  ecCaso,
  ecCierre,
  ecComo,
  ecDiagnostico,
  ecHero,
  ecLabBar,
  ecMeta,
  ecParaQuien,
  ecProblema,
  ecResponsable,
  ecRuta,
  ecSistema,
  ecSolucion,
  ecTiempo,
  type EstadoSemaforo,
} from "@/content/emprendimiento-creativo";
import "./emprendimiento-creativo.css";

export const metadata: Metadata = {
  title: { absolute: ecMeta.title },
  description: ecMeta.description,
  alternates: { canonical: ecMeta.ruta },
  openGraph: {
    title: ecMeta.title,
    description: ecMeta.description,
    url: ecMeta.ruta,
    images: [ecMeta.imagen],
  },
};

const SEMAFORO: Record<EstadoSemaforo, { simbolo: string; estado: string }> = {
  ok: { simbolo: "✓", estado: "Completo" },
  mid: { simbolo: "◐", estado: "Incompleto" },
  no: { simbolo: "✗", estado: "Por empezar" },
};

const estiloColor = (color: string) => ({ "--c": color }) as React.CSSProperties;

function Portada() {
  return (
    <div className="ec-hero">
      <div className="ct-container ec-hero__wrap">
        <div>
          <span className="eco-pill">{ecHero.pill}</span>
          <h1>
            {ecHero.titulo} <span className="eco-grad">{ecHero.destacado}</span>
          </h1>
          <p className="ec-hero__lead">
            <TextoConEnfasis texto={ecHero.lead} />
          </p>
          <div className="ec-actions">
            <a className="eco-btn ec-btn-dark" href={ecHero.ctaRuta.href}>
              <span>{ecHero.ctaRuta.label}</span>
            </a>
            <Link className="eco-btn eco-btn--lab" href={ecHero.ctaArte.href}>
              <span>{ecHero.ctaArte.label}</span>
            </Link>
          </div>
          <ul className="ec-stages" aria-label={ecHero.fasesLabel}>
            {ecHero.fases.map((fase) => (
              <li key={fase.label} style={estiloColor(fase.color)}>
                <i aria-hidden="true">●</i>
                {fase.label}
              </li>
            ))}
          </ul>
        </div>

        <Reveal className="ec-board">
          <section aria-label={ecDiagnostico.label}>
            <h3>
              {ecDiagnostico.titulo} <small>{ecDiagnostico.etiqueta}</small>
            </h3>
            <div className="ec-score">
              <div
                className="ec-ring"
                style={{ "--p": ecDiagnostico.porcentaje } as React.CSSProperties}
              >
                <div>{ecDiagnostico.porcentaje}%</div>
              </div>
              <p>
                <b>{ecDiagnostico.resumenTitulo}</b>
                {ecDiagnostico.resumen}
              </p>
            </div>
            <ul className="ec-semaforo">
              {ecDiagnostico.semaforo.map((item) => (
                <li key={item.texto}>
                  <b className={`ec-semaforo--${item.estado}`} aria-hidden="true">
                    {SEMAFORO[item.estado].simbolo}
                  </b>
                  <span className="sr-only">{SEMAFORO[item.estado].estado}: </span>
                  {item.texto}
                </li>
              ))}
            </ul>
            <p className="ec-board__note">{ecDiagnostico.nota}</p>
            <div className="ec-board__bubble" aria-hidden="true">
              {ecDiagnostico.burbuja}
            </div>
            <GuardianAvatar
              className="ec-board__nova"
              slug="nova"
              alt={ecDiagnostico.guardianAlt}
              sizes="160px"
            />
          </section>
        </Reveal>
      </div>
    </div>
  );
}

export default function EmprendimientoCreativoPage() {
  return (
    <LabLayout
      slug="emprendimiento-creativo"
      nombre={ecLabBar.nombre}
      color="var(--ct-nova)"
      anclas={ecLabBar.anclas}
      cta={ecLabBar.cta}
      className="lab-ec"
    >
      <Portada />

      <section className="ec-section ec-section--blanco" id="problema">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={ecProblema.pill}
              titulo={ecProblema.titulo}
              destacado={ecProblema.destacado}
              lead={ecProblema.lead}
            />
          </Reveal>
          <Reveal>
            <PainGrid items={ecProblema.items} />
          </Reveal>
        </div>
      </section>

      <section className="ec-section" id="solucion">
        <div className="ct-container">
          <Reveal>
            <SolutionSplit
              pill={ecSolucion.pill}
              titulo={ecSolucion.titulo}
              destacado={ecSolucion.destacado}
              puntos={ecSolucion.puntos.map((punto) => ({
                color: punto.color,
                contenido: <TextoConEnfasis texto={punto.texto} />,
              }))}
              cifras={ecSolucion.cifras}
            />
          </Reveal>
        </div>
      </section>

      <section className="ec-section ec-section--como" id="como">
        <div className="ct-container">
          <Reveal>
            <SectionHead pill={ecComo.pill} titulo={ecComo.titulo} destacado={ecComo.destacado} />
          </Reveal>
          <Reveal>
            <HowSteps pasos={ecComo.pasos} />
          </Reveal>
        </div>
      </section>

      <section className="ec-section ec-ruta" id="ruta">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              className="lab-head--marca"
              pill={ecRuta.pill}
              titulo={ecRuta.titulo}
              destacado={ecRuta.destacado}
              lead={ecRuta.lead}
            />
          </Reveal>
          <RutaPasoAPaso />
          <Reveal className="ec-system">
            <div className="ec-system__n eco-grad">{ecRuta.sistema.n}</div>
            <p>
              <b>{ecRuta.sistema.titulo}</b> {ecRuta.sistema.texto}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="ec-section" id="tiempo">
        <div className="ct-container ec-time">
          <Reveal>
            <span className="eco-pill">{ecTiempo.pill}</span>
            <h2 className="ec-title">
              {ecTiempo.titulo} <span className="eco-grad">{ecTiempo.destacado}</span>
            </h2>
            <p className="ec-time__text">{ecTiempo.texto}</p>
            <div className="ec-time__free">
              <GuardianAvatar slug="emi" alt={ecTiempo.libre.guardianAlt} sizes="60px" />
              <p>
                <b>{ecTiempo.libre.titulo}</b> {ecTiempo.libre.texto}
              </p>
            </div>
          </Reveal>
          <Reveal>
            <ComparativaTiempos {...ecTiempo.comparativa} />
          </Reveal>
        </div>
      </section>

      <section className="ec-section ec-section--blanco" id="sistema">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={ecSistema.pill}
              titulo={ecSistema.titulo}
              destacado={ecSistema.destacado}
            />
          </Reveal>
          <Reveal className="ec-kits">
            {ecSistema.kits.map((kit) => (
              <div className="ec-kit" key={kit.titulo} style={estiloColor(kit.color)}>
                <div className="ec-kit__who">
                  <GuardianAvatar slug={kit.guardian} alt="" sizes="46px" />
                  <h3>{kit.titulo}</h3>
                </div>
                <ul>
                  {kit.items.map((item) => (
                    <li key={item}>
                      <TextoConEnfasis texto={item} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="ec-section" id="para-quien">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              pill={ecParaQuien.pill}
              titulo={ecParaQuien.titulo}
              destacado={ecParaQuien.destacado}
            />
          </Reveal>
          <Reveal>
            <ProfileGrid perfiles={ecParaQuien.perfiles} />
          </Reveal>
        </div>
      </section>

      <section className="ec-section ec-section--sin-arriba" id="caso">
        <div className="ct-container">
          <Reveal className="ec-case">
            <div className="ec-case__txt">
              <span className="eco-pill">{ecCaso.pill}</span>
              <h2>{ecCaso.titulo}</h2>
              <p>{ecCaso.texto}</p>
              <div className="ec-case__learn">
                {ecCaso.aprendizajes.map((item) => (
                  <div key={item.titulo}>
                    <b>{item.titulo}</b> {item.texto}
                  </div>
                ))}
              </div>
            </div>
            <div className="ec-case__art">
              <p className="ec-hand">
                {ecCaso.lema[0]}
                <br />
                {ecCaso.lema[1]}
              </p>
              <GuardianAvatar slug="nova" alt={ecCaso.guardianAlt} sizes="200px" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="ec-section ec-section--sin-arriba" id="responsable">
        <div className="ct-container">
          <Reveal>
            <SectionHead
              className="ec-head--compacto"
              pill={ecResponsable.pill}
              titulo={ecResponsable.titulo}
              destacado={ecResponsable.destacado}
            />
          </Reveal>
          <Reveal className="ec-resp">
            {ecResponsable.items.map((item) => (
              <div key={item.titulo}>
                <b>{item.titulo}</b>
                {item.texto}
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="ec-section ec-section--cierre">
        <div className="ct-container">
          <Reveal>
            <FinalCTA
              titulo={ecCierre.titulo}
              destacado={ecCierre.destacado}
              texto={ecCierre.texto}
              guardianes={ecCierre.guardianes}
            >
              <Link className="eco-btn eco-btn--lab" href={ecCierre.cta.href}>
                <span>{ecCierre.cta.label}</span>
              </Link>
              <a className="eco-btn eco-btn--line" href={ecCierre.secundario.href}>
                <span>{ecCierre.secundario.label}</span>
              </a>
            </FinalCTA>
          </Reveal>
        </div>
      </section>
    </LabLayout>
  );
}
