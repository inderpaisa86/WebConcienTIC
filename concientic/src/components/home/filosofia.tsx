import { GuardianAvatar } from "@/components/ecosistema/guardian-avatar";
import { Reveal } from "@/components/ecosistema/reveal";
import { SectionHead } from "@/components/ecosistema/section-head";
import { guardians } from "@/content/guardians";
import { homeFilosofia } from "@/content/home";

const colorDe = (slug: string) => guardians.find((g) => g.slug === slug)?.color;

export function Filosofia() {
  const { manifiesto, pilares, ciclo } = homeFilosofia;
  return (
    <section className="v14-section" id="filosofia">
      <div className="ct-container">
        <Reveal>
          <SectionHead
            pill={homeFilosofia.pill}
            titulo={homeFilosofia.titulo}
            destacado={homeFilosofia.destacado}
            lead={homeFilosofia.lead}
          />
        </Reveal>

        <Reveal className="v14-manifesto">
          <div className="v14-manifesto__inner">
            <div>
              <p>{manifiesto.frase}</p>
              <small>{manifiesto.small}</small>
            </div>
            <div className="v14-manifesto__duo" aria-hidden="true">
              {manifiesto.guardianes.map((slug) => (
                <GuardianAvatar key={slug} slug={slug} alt="" sizes="120px" />
              ))}
            </div>
          </div>
        </Reveal>

        <div className="v14-pillars">
          {pilares.map((pilar) => (
            <Reveal key={pilar.href} className="v14-pillar-wrap">
              <a
                className="v14-pillar"
                href={pilar.href}
                style={{ "--g": colorDe(pilar.guardian) } as React.CSSProperties}
              >
                <span className="v14-pillar__n">{pilar.numero}</span>
                <h3>{pilar.titulo}</h3>
                <p>{pilar.texto}</p>
                <div className="v14-pillar__who">
                  <small>Con {pilar.nombreGuardian}</small>
                  <GuardianAvatar slug={pilar.guardian} alt={pilar.nombreGuardian} sizes="90px" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="v14-cycle">
          <div aria-label={ciclo.label} role="group" className="v14-cycle__inner">
            <b>{ciclo.titulo}</b>
            {ciclo.pasos.map((paso, i) => (
              <span key={paso.texto} className="v14-cycle__paso">
                <span
                  className="v14-cycle__chip"
                  data-claro={"claro" in paso ? "true" : undefined}
                  style={{ "--c": paso.color } as React.CSSProperties}
                >
                  {paso.texto}
                </span>
                {i < ciclo.pasos.length - 1 ? <em aria-hidden="true">→</em> : null}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
