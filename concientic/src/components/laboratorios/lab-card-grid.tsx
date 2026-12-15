import Link from "next/link";
import { GuardianAvatar } from "@/components/ecosistema/guardian-avatar";
import { StatusPill, type EstadoPill } from "@/components/ecosistema/status-pill";
import { guardians } from "@/content/guardians";
import { laboratorios, ordenHome } from "@/content/laboratorios";
import { laboratoriosPagina } from "@/content/laboratorios-pagina";

type Laboratorio = (typeof laboratorios)[number];

const { tarjetas } = laboratoriosPagina.labs;

const porSlug = (slug: string) => laboratorios.find((lab) => lab.slug === slug) as Laboratorio;

function nombreTarjeta(lab: Laboratorio): string {
  return lab.slug in tarjetas.nombres
    ? tarjetas.nombres[lab.slug as keyof typeof tarjetas.nombres]
    : lab.nombre;
}

function estadoTarjeta(lab: Laboratorio): EstadoPill {
  return lab.slug in tarjetas.estados
    ? tarjetas.estados[lab.slug as keyof typeof tarjetas.estados]
    : lab.estado;
}

function nombreGuardian(slug: string): string {
  return guardians.find((guardian) => guardian.slug === slug)?.name ?? slug;
}

/** Tarjetas de los cinco laboratorios (spec §23), en el orden de la home. */
export function LabCardGrid() {
  return (
    <div className="lab-grid">
      {ordenHome.map(porSlug).map((lab) => (
        <article
          className="lab-card"
          key={lab.slug}
          style={{ "--accent": lab.color, "--g": lab.color } as React.CSSProperties}
        >
          <div className="card-top">
            <div className="lab-guide">
              <GuardianAvatar
                slug={lab.guardian}
                alt={`${tarjetas.guiaAlt} ${nombreGuardian(lab.guardian)}`}
                sizes="70px"
              />
            </div>
            <StatusPill estado={estadoTarjeta(lab)} />
          </div>
          <div className="tag">
            {String(lab.numero).padStart(2, "0")} · {lab.area}
          </div>
          <h3>{nombreTarjeta(lab)}</h3>
          <p>{lab.descripcion}</p>
          <div className="card-bottom">
            <span className="card-number">
              {tarjetas.numeroLabel} {String(lab.numero).padStart(2, "0")}
            </span>
            <Link className="card-link" href={lab.ruta}>
              {tarjetas.enlaces[lab.slug]} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
