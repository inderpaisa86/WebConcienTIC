import { GuardianAvatar } from "@/components/ecosistema/guardian-avatar";
import { Reveal } from "@/components/ecosistema/reveal";
import { SectionHead } from "@/components/ecosistema/section-head";
import { homeComoTrabajamos } from "@/content/home";

export function ComoTrabajamos() {
  const { gobernanza } = homeComoTrabajamos;
  return (
    <section className="v14-section" id="como-trabajamos">
      <div className="ct-container">
        <Reveal>
          <SectionHead
            pill={homeComoTrabajamos.pill}
            titulo={homeComoTrabajamos.titulo}
            destacado={homeComoTrabajamos.destacado}
            lead={homeComoTrabajamos.lead}
          />
        </Reveal>
        <div className="v14-steps">
          {homeComoTrabajamos.pasos.map((paso) => (
            <Reveal
              key={paso.numero}
              className="v14-step"
              style={{ "--c1": paso.c1, "--c2": paso.c2 } as React.CSSProperties}
            >
              <div className="v14-step__num">{paso.numero}</div>
              <h3>{paso.titulo}</h3>
              <p>{paso.texto}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="v14-gov">
          <GuardianAvatar slug={gobernanza.guardian} alt={gobernanza.alt} sizes="60px" />
          <p>
            <b>{gobernanza.titulo}</b> {gobernanza.texto}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
