"use client";

import { useEffect, useId, useRef, useState } from "react";

import { ConsentimientoDatos } from "@/components/ecosistema/consentimiento-datos";
import { trackLeadSubmitted } from "@/lib/analytics";
import { leadSchema, type LEAD_PLANES } from "@/lib/validations/lead";

type Plan = (typeof LEAD_PLANES)[number];
type Estado = "idle" | "enviando" | "exito" | "error";
type Campo = "empresa" | "email" | "celular" | "autoriza_datos";

const POLITICA_VERSION = "2026-11";
const ORIGEN = "landing-siginex";

const MENSAJES = {
  exito: "¡Gracias! Un asesor te contactará pronto.",
  invalido: "Revisa los datos e inténtalo de nuevo.",
  limite: "Recibimos varios intentos seguidos. Espera un momento y vuelve a intentarlo.",
  servidor: "No pudimos enviar tu solicitud en este momento. Inténtalo de nuevo más tarde.",
  red: "No pudimos conectarnos. Revisa tu conexión e inténtalo de nuevo.",
} as const;

/** Mensaje de error de /api/leads según el código HTTP (solo 201 es éxito). */
async function mensajeDeRespuesta(respuesta: Response): Promise<string> {
  if (respuesta.status === 400) {
    const cuerpo = (await respuesta.json().catch(() => null)) as { mensaje?: string } | null;
    return cuerpo?.mensaje || MENSAJES.invalido;
  }
  if (respuesta.status === 429) return MENSAJES.limite;
  return MENSAJES.servidor;
}

type LeadFormSiginexProps = {
  plan: Plan;
};

/** Formulario "Hablar con ventas" de Siginex: POST a /api/leads, éxito solo con 201. */
export function LeadFormSiginex({ plan }: LeadFormSiginexProps) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const inicioRef = useRef(0);
  const [estado, setEstado] = useState<Estado>("idle");
  const [mensaje, setMensaje] = useState("");
  const [campoInvalido, setCampoInvalido] = useState<Campo | null>(null);

  useEffect(() => {
    inicioRef.current = Date.now();
  }, []);

  async function alEnviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (estado === "enviando" || estado === "exito") return;

    const datos = new FormData(evento.currentTarget);
    const payload = {
      plan,
      empresa: String(datos.get("empresa") ?? ""),
      email: String(datos.get("email") ?? ""),
      celular: String(datos.get("celular") ?? ""),
      autoriza_datos: datos.get("autoriza_datos") === "on",
      politica_version: POLITICA_VERSION,
      origen: ORIGEN,
      sitio_web: String(datos.get("sitio_web") ?? ""),
      ms_en_formulario: inicioRef.current ? Date.now() - inicioRef.current : 0,
    };

    // El orden del esquema (empresa → correo → celular → autorización) define el primer error.
    const validacion = leadSchema.safeParse(payload);
    if (!validacion.success) {
      const primero = validacion.error.issues[0];
      const campo = primero?.path[0] as Campo | undefined;
      setEstado("error");
      setMensaje(primero?.message ?? MENSAJES.invalido);
      setCampoInvalido(campo ?? null);
      if (campo) formRef.current?.querySelector<HTMLElement>(`[name="${campo}"]`)?.focus();
      return;
    }

    setCampoInvalido(null);
    setEstado("enviando");
    setMensaje("");
    try {
      const respuesta = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, autoriza_datos: true }),
      });
      if (respuesta.status === 201) {
        setEstado("exito");
        setMensaje(MENSAJES.exito);
        trackLeadSubmitted();
        return;
      }
      setEstado("error");
      setMensaje(await mensajeDeRespuesta(respuesta));
    } catch {
      setEstado("error");
      setMensaje(MENSAJES.red);
    }
  }

  const invalido = (campo: Campo) => (campoInvalido === campo ? true : undefined);
  const etiquetaBoton =
    estado === "exito" ? "Enviado" : estado === "enviando" ? "Enviando…" : "Enviar";

  return (
    <form ref={formRef} className="eco-form" noValidate onSubmit={alEnviar}>
      <div className="eco-form__honeypot" aria-hidden="true">
        <label htmlFor={`${id}-web`}>Sitio web</label>
        <input id={`${id}-web`} type="text" name="sitio_web" tabIndex={-1} autoComplete="off" />
      </div>

      <label htmlFor={`${id}-empresa`}>Nombre de la empresa</label>
      <input
        id={`${id}-empresa`}
        type="text"
        name="empresa"
        autoComplete="organization"
        required
        maxLength={120}
        aria-invalid={invalido("empresa")}
      />

      <label htmlFor={`${id}-email`}>Correo electrónico</label>
      <input
        id={`${id}-email`}
        type="email"
        name="email"
        autoComplete="email"
        required
        maxLength={160}
        aria-invalid={invalido("email")}
      />

      <label htmlFor={`${id}-celular`}>Celular</label>
      <input
        id={`${id}-celular`}
        type="tel"
        name="celular"
        autoComplete="tel"
        inputMode="tel"
        placeholder="300 123 4567"
        required
        aria-invalid={invalido("celular")}
      />

      <ConsentimientoDatos name="autoriza_datos" invalido={invalido("autoriza_datos")} />

      <p className="eco-form__status" role="status" aria-live="polite" data-estado={estado}>
        {mensaje}
      </p>

      <div className="eco-form__row">
        <button
          type="button"
          className="eco-form__cancelar"
          onClick={() => formRef.current?.closest("dialog")?.close()}
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="eco-btn eco-btn--lab"
          disabled={estado === "enviando" || estado === "exito"}
        >
          <span>{etiquetaBoton}</span>
        </button>
      </div>
    </form>
  );
}
