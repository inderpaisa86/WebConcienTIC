import Link from "next/link";
import { GuardianAvatar } from "@/components/ecosistema/guardian-avatar";
import { Reveal } from "@/components/ecosistema/reveal";
import { SectionHead } from "@/components/ecosistema/section-head";
import { StatusPill } from "@/components/ecosistema/status-pill";
import { TextoConEnfasis } from "@/components/ecosistema/texto-enfasis";
import { homeLaboratorios } from "@/content/home";
import { laboratorios, ordenHome } from "@/content/laboratorios";

type Laboratorio = (typeof laboratorios)[number];

const porSlug = (slug: string) => laboratorios.find((lab) => lab.slug === slug) as Laboratorio;

function Esencia({ texto }: { texto: string }) {
  return (
    <div className="v14-lab__esencia">
      <b>{homeLaboratorios.esenciaLabel}</b> {texto}
    </div>
  );
}

function LabDestacado({ lab }: { lab: Laboratorio }) {
  return (
    <Reveal className="v14-lab-cell v14-lab-cell--hero">
      <article
        className="v14-lab v14-lab--hero"
        style={{ "--g": lab.color } as React.CSSProperties}
      >
        <div>
          <StatusPill estado={lab.estado} label={homeLaboratorios.estadoDestacado} />
          <div className="v14-lab__area">{lab.area}</div>
          <h3>{lab.nombre}</h3>
          <p>{lab.descripcion}</p>
          <Esencia texto={lab.esencia} />
          <Link className="v14-lab__go" href={lab.ruta}>
            {homeLaboratorios.enlaces[lab.slug]}
          </Link>
        </div>
        <div className="v14-lab__art">
          <GuardianAvatar
            slug={lab.guardian}
            alt={homeLaboratorios.altDestacado}
            sizes="(max-width: 1000px) 170px, 220px"
          />
        </div>
      </article>
    </Reveal>
  );
}

function LabTarjeta({ lab }: { lab: Laboratorio }) {
  const guia =
    lab.slug in homeLaboratorios.guias
      ? homeLaboratorios.guias[lab.slug as keyof typeof homeLaboratorios.guias]
      : null;
  return (
    <Reveal className="v14-lab-cell">
      <article className="v14-lab" style={{ "--g": lab.color } as React.CSSProperties}>
        <StatusPill estado={lab.estado} />
        <div className="v14-lab__area">{lab.area}</div>
        <h3>{lab.nombre}</h3>
        <p>{lab.descripcion}</p>
        <Esencia texto={lab.esencia} />
        {guia ? (
          <div className="v14-lab__guide">
            <GuardianAvatar slug={lab.guardian} alt="" sizes="42px" />
            <span>
              <TextoConEnfasis texto={guia} />
            </span>
          </div>
        ) : null}
        <Link className="v14-lab__go" href={lab.ruta}>
          {homeLaboratorios.enlaces[lab.slug]}
        </Link>
      </article>
    </Reveal>
  );
}

export function LaboratoriosHome() {
  const labs = ordenHome.map(porSlug);
  return (
    <section className="v14-section" id="laboratorios">
      <div className="ct-container">
        <Reveal>
          <SectionHead
            pill={homeLaboratorios.pill}
            titulo={homeLaboratorios.titulo}
            destacado={homeLaboratorios.destacado}
            lead={homeLaboratorios.lead}
          />
        </Reveal>
        <div className="v14-labs">
          {labs.map((lab) =>
            lab.slug === homeLaboratorios.destacadoSlug ? (
              <LabDestacado key={lab.slug} lab={lab} />
            ) : (
              <LabTarjeta key={lab.slug} lab={lab} />
            ),
          )}
        </div>
      </div>
    </section>
  );
}
