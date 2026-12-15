"use client";

import { useId, useRef, useState } from "react";

import { ConsentimientoDatos } from "@/components/ecosistema/consentimiento-datos";
import { listaEsperaSchema } from "@/lib/validations/lista-espera";

export type CampoPreview = "nombre" | "correo" | "rol" | "organizacion" | "mensaje";

const AVISO = "Vista previa: este formulario todavía no envía datos.";
const MENSAJE_VALIDO =
  "Gracias por tu interés. Este formulario aún no está conectado: no enviamos ni guardamos lo que escribiste. Pronto habilitaremos el canal de inscripción.";

const ETIQUETAS: Record<CampoPreview, string> = {
  nombre: "Nombre",
  correo: "Correo electrónico",
  rol: "Rol",
  organizacion: "Organización",
  mensaje: "Mensaje",
};

const AUTOCOMPLETAR: Partial<Record<CampoPreview, string>> = {
  nombre: "name",
  correo: "email",
  organizacion: "organization",
};

type LeadFormPreviewProps = {
  campos: readonly CampoPreview[];
  /** Opciones del select de rol (obligatorio si `campos` incluye "rol"). */
  opcionesRol?: readonly string[];
  etiquetaBoton?: string;
};

/**
 * Formulario de vista previa: valida en el cliente y explica que todavía no está conectado.
 * No hace fetch, no guarda nada y nunca muestra un estado de envío exitoso.
 */
export function LeadFormPreview({
  campos,
  opcionesRol = [],
  etiquetaBoton = "Enviar",
}: LeadFormPreviewProps) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [mensaje, setMensaje] = useState("");
  const [campoInvalido, setCampoInvalido] = useState<string | null>(null);

  function alEnviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    const valor = (campo: CampoPreview) => {
      const texto = String(datos.get(campo) ?? "").trim();
      return texto === "" ? undefined : texto;
    };

    const validacion = listaEsperaSchema.safeParse({
      nombre: valor("nombre"),
      correo: valor("correo"),
      rol: valor("rol"),
      organizacion: valor("organizacion"),
      mensaje: valor("mensaje"),
      autoriza: datos.get("autoriza") === "on",
    });

    // Solo cuentan los errores de los campos que este formulario muestra (y la autorización).
    const visibles = new Set<string>([...campos, "autoriza"]);
    const primero = validacion.success
      ? undefined
      : validacion.error.issues.find((issue) => visibles.has(String(issue.path[0])));

    if (primero) {
      const campo = String(primero.path[0]);
      setCampoInvalido(campo);
      setMensaje(primero.message);
      formRef.current?.querySelector<HTMLElement>(`[name="${campo}"]`)?.focus();
      return;
    }

    setCampoInvalido(null);
    setMensaje(MENSAJE_VALIDO);
  }

  const invalido = (campo: string) => (campoInvalido === campo ? true : undefined);

  return (
    <form ref={formRef} className="eco-form" noValidate onSubmit={alEnviar}>
      <p className="eco-form__aviso">{AVISO}</p>

      {campos.map((campo) => {
        const campoId = `${id}-${campo}`;
        return (
          <div className="eco-form__field" key={campo}>
            <label htmlFor={campoId}>{ETIQUETAS[campo]}</label>
            {campo === "rol" ? (
              <select id={campoId} name="rol" defaultValue="" aria-invalid={invalido("rol")}>
                <option value="">Selecciona una opción</option>
                {opcionesRol.map((opcion) => (
                  <option key={opcion} value={opcion}>
                    {opcion}
                  </option>
                ))}
              </select>
            ) : campo === "mensaje" ? (
              <textarea
                id={campoId}
                name="mensaje"
                rows={4}
                maxLength={1000}
                aria-invalid={invalido("mensaje")}
              />
            ) : (
              <input
                id={campoId}
                name={campo}
                type={campo === "correo" ? "email" : "text"}
                autoComplete={AUTOCOMPLETAR[campo]}
                required={campo === "nombre" || campo === "correo"}
                aria-invalid={invalido(campo)}
              />
            )}
          </div>
        );
      })}

      <ConsentimientoDatos name="autoriza" invalido={invalido("autoriza")} />

      <p className="eco-form__status" role="status" aria-live="polite">
        {mensaje}
      </p>

      <div className="eco-form__row">
        <button type="submit" className="eco-btn eco-btn--lab">
          <span>{etiquetaBoton}</span>
        </button>
      </div>
    </form>
  );
}
