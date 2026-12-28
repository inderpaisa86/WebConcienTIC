import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { guardianes } from "@/lib/tutoria/datos";
import type { GuardianId } from "@/lib/tutoria/tipos";
import { AVISO_SIN_AZURE, nombreVoz } from "@/lib/tutoria/voz";
import "./tutoria-app.css";

export type ModoVoz = "audio" | "navegador" | "apagada";

const estiloColor = (color: string) => ({ "--gc": color }) as CSSProperties;

export function AvatarGuardian({ id, tamano = 44 }: { id: GuardianId; tamano?: number }) {
  const guardian = guardianes[id];
  return (
    <span className="tv1-av" style={estiloColor(guardian.color)}>
      <Image src={guardian.imagen} alt="" width={tamano} height={tamano} sizes={`${tamano}px`} />
    </span>
  );
}

/** Mensaje de un Guardián con su avatar, nombre y competencia. */
export function Burbuja({ id, children }: { id: GuardianId; children: ReactNode }) {
  const guardian = guardianes[id];
  return (
    <div className="tv1-msg">
      <AvatarGuardian id={id} />
      <div className="tv1-msg__cuerpo" style={estiloColor(guardian.color)}>
        <b className="tv1-msg__nombre">
          {guardian.nombre} <span>· {guardian.competencia}</span>
        </b>
        {children}
      </div>
    </div>
  );
}

function textoVoz(id: GuardianId, modo: ModoVoz): string {
  const nombre = nombreVoz(guardianes[id]);
  if (modo === "audio") return `Voz: ${nombre} · Azure, audio generado`;
  if (modo === "navegador") return `Voz: ${nombre} · Azure, del navegador`;
  return `Voz: ${nombre} · Azure (sin audio todavía)`;
}

/** Quiénes conversan en la cápsula y qué voz de Azure usa cada uno. */
export function TarjetaGuardianes({
  experto,
  curioso,
  modo,
}: {
  experto: GuardianId;
  curioso: GuardianId;
  modo: ModoVoz;
}) {
  const filas: Array<[GuardianId, string]> = [
    [experto, "Explica"],
    [curioso, "Pregunta con curiosidad"],
  ];
  return (
    <div className="tv1-card tv1-guardianes">
      <b className="tv1-card__titulo">En esta conversación</b>
      {filas.map(([id, rol]) => (
        <div key={id} className="tv1-guardianes__fila">
          <AvatarGuardian id={id} tamano={52} />
          <div>
            <b>{guardianes[id].nombre}</b>
            <div className="tv1-chico">
              {rol} · {guardianes[id].competencia}
            </div>
            <div className="tv1-chico tv1-chico--voz">{textoVoz(id, modo)}</div>
          </div>
        </div>
      ))}
      {modo === "apagada" ? (
        <p className="tv1-aviso" role="status">
          Este navegador no tiene las voces de Azure, así que la narración está apagada: TutorIA no
          usa voces de otros proveedores. {AVISO_SIN_AZURE}. Mientras tanto, lee los subtítulos.
        </p>
      ) : (
        <p className="tv1-aviso tv1-aviso--ok" role="status">
          Voces de Microsoft Azure AI Speech, español de Colombia: Gonzalo para los Guardianes
          masculinos y Salome para Detective DQ y Emi.
        </p>
      )}
      <p className="tv1-chico">TutorIA es una IA: comprueba siempre lo que importa.</p>
    </div>
  );
}
