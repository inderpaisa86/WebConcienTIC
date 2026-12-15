import { Reveal } from "@/components/ecosistema/reveal";
import { SectionHead } from "@/components/ecosistema/section-head";
import { GuardianCard } from "@/components/ui/guardian-card";
import { guardians } from "@/content/guardians";
import { homeGuardianes } from "@/content/home";

export function GuardianesHome() {
  return (
    <section className="v14-section" id="guardianes">
      <div className="ct-container">
        <Reveal>
          <SectionHead
            pill={homeGuardianes.pill}
            titulo={homeGuardianes.titulo}
            destacado={homeGuardianes.destacado}
            lead={homeGuardianes.lead}
          />
        </Reveal>
        <div className="v14-gdeck">
          {guardians.map((guardian) => (
            <Reveal key={guardian.slug}>
              <GuardianCard guardian={guardian} id={`g-${guardian.slug}`} />
            </Reveal>
          ))}
          <Reveal className="v14-gintro">
            <h3>{homeGuardianes.intro.titulo}</h3>
            <p>{homeGuardianes.intro.texto}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
