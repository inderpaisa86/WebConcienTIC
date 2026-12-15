type SectionHeadProps = {
  pill?: string;
  titulo: string;
  /** Parte final del título que se muestra con el degradado de marca. */
  destacado?: string;
  lead?: React.ReactNode;
  centrado?: boolean;
  className?: string;
};

export function SectionHead({
  pill,
  titulo,
  destacado,
  lead,
  centrado = false,
  className,
}: SectionHeadProps) {
  const clases = ["eco-head", centrado ? "eco-head--center" : "", className ?? ""]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={clases}>
      {pill ? <span className="eco-pill">{pill}</span> : null}
      <h2>
        {titulo}
        {destacado ? (
          <>
            {" "}
            <span className="eco-grad">{destacado}</span>
          </>
        ) : null}
      </h2>
      {lead ? <p>{lead}</p> : null}
    </div>
  );
}
