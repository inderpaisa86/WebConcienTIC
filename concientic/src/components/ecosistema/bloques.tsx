// Bloques reutilizables de las landings de laboratorio (server components sin estado).
// Estructura tomada de entregables_v8/docs/reference-v14/{siginex,dqnexus}.html:
// .pains, .sol + .nums, .how, .profiles y .trust.

import { GuardianAvatar, type GuardianSlug } from "@/components/ecosistema/guardian-avatar";

type ConColor = { color: string };

const estiloColor = (color: string) => ({ "--c": color }) as React.CSSProperties;

/* ===== Dolores ===== */

type Dolor = { ico: string; titulo: string; texto: string };

export function PainGrid({ items }: { items: readonly Dolor[] }) {
  return (
    <div className="eco-pains">
      {items.map((item) => (
        <div key={item.titulo}>
          <span className="eco-pains__ico" aria-hidden="true">
            {item.ico}
          </span>
          <div>
            <h3>{item.titulo}</h3>
            <p>{item.texto}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ===== Solución: lista + 4 cifras ===== */

type PuntoSolucion = ConColor & {
  contenido: React.ReactNode;
  /** Ícono del recuadro de color; si falta, se muestra el número del punto. */
  ico?: string;
};
type Cifra = ConColor & { valor: string; texto: string };

type SolutionSplitProps = {
  pill?: string;
  titulo: string;
  destacado?: string;
  lead?: React.ReactNode;
  puntos: readonly PuntoSolucion[];
  cifras: readonly Cifra[];
};

export function SolutionSplit({
  pill,
  titulo,
  destacado,
  lead,
  puntos,
  cifras,
}: SolutionSplitProps) {
  return (
    <div className="eco-sol">
      <div>
        {pill ? <span className="eco-pill">{pill}</span> : null}
        <h2 className="eco-sol__title">
          {titulo}
          {destacado ? (
            <>
              {" "}
              <span className="eco-grad">{destacado}</span>
            </>
          ) : null}
        </h2>
        {lead ? <p className="eco-sol__lead">{lead}</p> : null}
        <ul>
          {puntos.map((punto, indice) => (
            <li key={indice}>
              <span className="eco-sol__k" style={estiloColor(punto.color)} aria-hidden="true">
                {punto.ico ?? indice + 1}
              </span>
              <div>{punto.contenido}</div>
            </li>
          ))}
        </ul>
      </div>
      <div className="eco-nums">
        {cifras.map((cifra) => (
          <div key={cifra.texto} style={estiloColor(cifra.color)}>
            <strong>{cifra.valor}</strong>
            <span>{cifra.texto}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ===== Cómo funciona: 4 pasos numerados ===== */

type Paso = ConColor & { titulo: string; texto: string };

export function HowSteps({ pasos }: { pasos: readonly Paso[] }) {
  return (
    <ol className="eco-how">
      {pasos.map((paso, indice) => (
        <li key={paso.titulo} style={estiloColor(paso.color)}>
          <span className="eco-how__num" aria-hidden="true">
            {indice + 1}
          </span>
          <h3>{paso.titulo}</h3>
          <p>{paso.texto}</p>
          {indice < pasos.length - 1 ? (
            <span className="eco-how__arrow" aria-hidden="true">
              →
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

/* ===== Para quién ===== */

type Perfil = ConColor & {
  titulo: string;
  texto: string;
  ico?: string;
  /** Guardián que ilustra el perfil (alternativa al ícono). */
  guardian?: { slug: GuardianSlug | "dq"; alt: string };
  /** Etiqueta secundaria, p. ej. "Próximamente". */
  nota?: string;
};

export function ProfileGrid({ perfiles }: { perfiles: readonly Perfil[] }) {
  return (
    <div className="eco-profiles">
      {perfiles.map((perfil) => (
        <div className="eco-profile" key={perfil.titulo} style={estiloColor(perfil.color)}>
          {perfil.guardian ? (
            <GuardianAvatar
              className="eco-profile__img"
              slug={perfil.guardian.slug}
              alt={perfil.guardian.alt}
              sizes="56px"
            />
          ) : perfil.ico ? (
            <span className="eco-profile__ico" aria-hidden="true">
              {perfil.ico}
            </span>
          ) : null}
          <h3>{perfil.titulo}</h3>
          <p>{perfil.texto}</p>
          {perfil.nota ? <span className="eco-profile__nota">{perfil.nota}</span> : null}
        </div>
      ))}
    </div>
  );
}

/* ===== Franja de confianza ===== */

type Garantia = { titulo: string; texto: string };

export function TrustStrip({ items }: { items: readonly Garantia[] }) {
  return (
    <div className="eco-trust">
      {items.map((item) => (
        <div key={item.titulo}>
          <b>{item.titulo}</b>
          {item.texto}
        </div>
      ))}
    </div>
  );
}
