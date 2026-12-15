import { GuardianAvatar } from "@/components/ecosistema/guardian-avatar";
import { LeadDialog } from "@/components/ecosistema/lead-dialog";
import { LeadFormPreview } from "@/components/ecosistema/lead-form-preview";
import { Reveal } from "@/components/ecosistema/reveal";
import { homeContacto } from "@/content/home";

const CAMPOS = ["nombre", "correo", "organizacion", "mensaje"] as const;

export function ContactoHome() {
  return (
    <section className="v14-section" id="contacto">
      <div className="ct-container">
        <Reveal className="v14-cta">
          <div className="v14-cta__txt">
            <h2>{homeContacto.titulo}</h2>
            <p>{homeContacto.texto}</p>
            <div className="v14-actions">
              <LeadDialog
                etiqueta={homeContacto.cta}
                titulo={homeContacto.dialogoTitulo}
                botonClassName="eco-btn v14-cta__btn"
              >
                <LeadFormPreview campos={CAMPOS} />
              </LeadDialog>
              <a
                className="eco-btn v14-cta__btn v14-cta__btn--alt"
                href={homeContacto.secundario.href}
              >
                <span>{homeContacto.secundario.label}</span>
              </a>
            </div>
          </div>
          <GuardianAvatar
            slug={homeContacto.guardian}
            alt={homeContacto.alt}
            sizes="(max-width: 1000px) 160px, 210px"
          />
        </Reveal>
      </div>
    </section>
  );
}
