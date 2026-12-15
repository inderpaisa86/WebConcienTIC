import { GuardianAvatar, type GuardianSlug } from "@/components/ecosistema/guardian-avatar";

type GuardianFinal = { slug: GuardianSlug | "dq"; alt: string };

type FinalCTAProps = {
  titulo: string;
  /** Parte final del título con el acento claro del laboratorio. */
  destacado?: string;
  texto?: React.ReactNode;
  /** Hasta 3 Guardianes; el del centro es el protagonista. */
  guardianes?: readonly GuardianFinal[];
  className?: string;
  /** Acciones (1 o 2 botones o enlaces). */
  children: React.ReactNode;
};

const MAX_GUARDIANES = 3;

export function FinalCTA({
  titulo,
  destacado,
  texto,
  guardianes = [],
  className,
  children,
}: FinalCTAProps) {
  const visibles = guardianes.slice(0, MAX_GUARDIANES);
  return (
    <div className={`eco-final${className ? ` ${className}` : ""}`}>
      <div className="eco-final__txt">
        <h2>
          {titulo}
          {destacado ? (
            <>
              {" "}
              <span className="eco-final__destacado">{destacado}</span>
            </>
          ) : null}
        </h2>
        {texto ? <p>{texto}</p> : null}
        <div className="eco-final__actions">{children}</div>
      </div>
      {visibles.length > 0 ? (
        <div className="eco-final__squad">
          {visibles.map((guardian) => (
            <GuardianAvatar
              key={guardian.slug}
              slug={guardian.slug}
              alt={guardian.alt}
              sizes="200px"
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
