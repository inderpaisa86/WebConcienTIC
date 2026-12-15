import { GuardianAvatar } from "@/components/ecosistema/guardian-avatar";
import { NetworkCanvas } from "@/components/ecosistema/network-canvas";
import { guardians } from "@/content/guardians";
import { homeHero } from "@/content/home";

const colorDe = (slug: string) => guardians.find((g) => g.slug === slug)?.color;

export function HeroV14() {
  return (
    <div className="v14-hero" id="inicio">
      <NetworkCanvas />
      <div className="ct-container v14-hero__wrap">
        <span className="eco-pill v14-hero__pill">{homeHero.pill}</span>
        <h1>
          {homeHero.titulo} <span className="eco-grad">{homeHero.destacado}</span>
        </h1>
        <p className="v14-hero__lead">{homeHero.lead}</p>
        <div className="v14-actions">
          <a className="eco-btn eco-btn--grad" href={homeHero.ctaPrincipal.href}>
            <span>{homeHero.ctaPrincipal.label}</span>
          </a>
          <a className="eco-btn eco-btn--line v14-btn-line" href={homeHero.ctaSecundario.href}>
            <span>{homeHero.ctaSecundario.label}</span>
          </a>
        </div>
      </div>
      <div className="v14-squad" aria-label={homeHero.squadLabel}>
        {homeHero.squad.map((g) => (
          <a
            key={g.slug}
            href={`#g-${g.slug}`}
            style={{ "--g": colorDe(g.slug) } as React.CSSProperties}
          >
            <span>{g.etiqueta}</span>
            <GuardianAvatar slug={g.slug} alt="" sizes="(max-width: 760px) 120px, 200px" />
          </a>
        ))}
      </div>
      <div className="v14-hero__floor" />
    </div>
  );
}
