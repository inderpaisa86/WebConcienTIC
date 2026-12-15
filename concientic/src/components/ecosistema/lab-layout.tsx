import Link from "next/link";

type Enlace = { label: string; href: string };

type CtaLab = Enlace & {
  /** Inicio del texto que se oculta en pantallas angostas (p. ej. "Ir a"). */
  prefijo?: string;
};

type LabBarProps = {
  nombre: string;
  anclas: readonly Enlace[];
  cta: CtaLab;
};

const CLASES_CTA = "eco-btn eco-btn--lab eco-btn--sm";

/** Barra secundaria sticky del laboratorio, debajo del encabezado global. */
export function LabBar({ nombre, anclas, cta }: LabBarProps) {
  const contenidoCta = (
    <span>
      {cta.prefijo ? <span className="eco-lab-bar__prefijo">{cta.prefijo} </span> : null}
      {cta.label}
    </span>
  );
  return (
    <div className="eco-lab-bar">
      <div className="ct-container eco-lab-bar__inner">
        <div className="eco-lab-bar__name">
          <b aria-hidden="true" />
          {nombre}
        </div>
        <nav aria-label="Navegación del laboratorio">
          <ul>
            {anclas.map((ancla) => (
              <li key={ancla.href} className="eco-lab-bar__ancla">
                <a href={ancla.href}>{ancla.label}</a>
              </li>
            ))}
            <li>
              {cta.href.startsWith("/") ? (
                <Link className={CLASES_CTA} href={cta.href}>
                  {contenidoCta}
                </Link>
              ) : (
                <a className={CLASES_CTA} href={cta.href}>
                  {contenidoCta}
                </a>
              )}
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}

type LabLayoutProps = LabBarProps & {
  slug: string;
  /** Color de acento del laboratorio (variable CSS --lab). */
  color: string;
  className?: string;
  children: React.ReactNode;
};

/** Envoltorio común de las landings de laboratorio: alcance .eco + LabBar + contenido. */
export function LabLayout({
  slug,
  nombre,
  color,
  anclas,
  cta,
  className,
  children,
}: LabLayoutProps) {
  return (
    <div
      className={`eco${className ? ` ${className}` : ""}`}
      data-lab={slug}
      style={{ "--lab": color } as React.CSSProperties}
    >
      <LabBar nombre={nombre} anclas={anclas} cta={cta} />
      {children}
    </div>
  );
}
